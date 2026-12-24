;; AWAI-3366 parameter status and stock unit check (babashka or JVM Clojure,
;; stdlib only).
;;
;;   bb test/parameter_status_check.cljc            check every scenarios file
;;   bb test/parameter_status_check.cljc --table    print docs/parameter-status.md
;;
;; For every examples/*-scenarios.edn:
;;   - each parameter in :common and in every scenario has one status, and no
;;     status exists for a parameter that is not there;
;;   - each stock has a unit, which agrees with the unit of the evidence entry
;;     its initial value came from;
;;   - each status other than :unknown quotes the text it rests on, and the
;;     quoted text really is at the place it names;
;;   - a :measured value equals the evidence value it cites, and a :formula
;;     reproduces the value it is attached to.
;; Exit 0 = every check passed, 1 = one did not.
(ns parameter-status-check
  (:require [clojure.edn :as edn]
            [clojure.java.io :as io]
            [clojure.string :as str]))

(def root (-> *file* io/file .getCanonicalFile .getParentFile .getParentFile))
(def doc-path "docs/parameter-status.md")

;; Integration settings: they describe the run, not the world.
(def run-settings #{:dt :sim-years :checkpoints-years})
(def statuses #{:measured :derived :assumed :unknown})

(def files
  (->> (.listFiles (io/file root "examples"))
       (filter #(str/ends-with? (.getName %) "-scenarios.edn"))
       (sort-by #(.getName %))))

(defn params [m] (into {} (filter (fn [[k v]] (and (number? v) (not (run-settings k)))) m)))
(defn squash [s] (str/replace s #"\s+" ""))
(defn close? [a b tolerance]
  (<= (Math/abs (- (double a) (double b)))
      (* tolerance (max (Math/abs (double a)) (Math/abs (double b))))))

(defn evidence [m k]
  (get-in m (into [:model/observed-evidence] (if (vector? k) k [k]))))

(defn text-at [m [k & more :as path]]
  (if (= :file k)
    (let [f (io/file root (first more))] (when (.exists f) (slurp f)))
    (get-in m path)))

(defn evaluate
  "Formula operands: a number, {:evidence key}, {:param key} or a nested vector."
  [m scope x]
  (cond (number? x) (double x)
        (vector? x) (apply ({:+ + :- - :* * :/ /} (first x)) (map #(evaluate m scope %) (rest x)))
        (:evidence x) (double (:value (evidence m (:evidence x))))
        (:param x) (double (get scope (:param x)))))

(defn scaled-values
  "The evidence value in the units a parameter may use: per-thousand rates and
   percentages are stored as fractions."
  [{:keys [value unit]}]
  (when (number? value)
    (case unit
      (:per-thousand :per-1000) [(/ value 1000.0)]
      (:percent :percent-per-year) [value (/ value 100.0)]
      [value])))

(defn basis-texts [m e] (map #(get-in m [:model/status-basis % :text]) (:basis e)))

(defn reproduction
  "How the value was checked against the file: :formula, :equal or :none."
  [m scope v e]
  (cond (:formula e) (if (close? v (evaluate m scope (:formula e)) 0.005) :formula :mismatch)
        (or (some #(close? v % 0.001) (mapcat #(scaled-values (evidence m %)) (:sources e)))
            (some #(and % (str/includes? % (format "+%.1f%%" (* 100.0 v)))) (basis-texts m e)))
        :equal
        :else :none))

(defn check-entry [m scope where v {:keys [status sources basis secondary?] :as e}]
  (let [bad (fn [& xs] (str where " " (apply str xs)))]
    (remove nil?
            (concat
             [(when-not (statuses status) (bad "status " (pr-str status)))
              (when (and (not= :unknown status) (empty? basis)) (bad "has no basis"))
              (when (and (= :unknown status) (or (seq basis) (seq sources))) (bad "is unknown but has a basis"))
              (when (and (= :measured status) (empty? sources)) (bad "is measured but names no evidence"))]
             (for [s sources :when (nil? (evidence m s))] (bad "evidence " s " does not exist"))
             (for [b basis :when (nil? (get-in m [:model/status-basis b]))] (bad "basis " b " does not exist"))
             (when (and (= :measured status) (every? #(evidence m %) sources))
               [(when-not (= :equal (reproduction m scope v e)) (bad v " is not the cited value"))
                (when (and (not secondary?)
                           (some #(re-find #"二次|引用" (str (:note %) (:source %)))
                                 (map #(evidence m %) sources)))
                  (bad "rests on second-hand evidence but lacks :secondary?"))])
             (when (and (:formula e) (= :mismatch (reproduction m scope v e)))
               [(bad v " is not " (evaluate m scope (:formula e)))])))))

(defn scopes
  "[[path values-in-scope own-parameters status-entries] ...]"
  [m]
  (cons [[:common] (:common m) (params (:common m)) (get-in m [:model/parameter-status :common])]
        (for [[sid s] (:scenarios m)]
          [[:scenarios sid] (merge (:common m) s) (params s)
           (get-in m [:model/parameter-status :scenarios sid])])))

(def evidence-units
  {:million-persons :million :thousand-persons :thousand
   :usd-billion :usd-billion :percent :percent})

(defn check-model [m]
  (concat
   (for [[path _ ps es] (scopes m) k (keys ps) :when (nil? (get es k))]
     (str (conj path k) " has no status"))
   (for [[path _ ps es] (scopes m) k (keys es) :when (nil? (get ps k))]
     (str (conj path k) " has a status but no value"))
   (for [sid (keys (get-in m [:model/parameter-status :scenarios])) :when (nil? (get-in m [:scenarios sid]))]
     (str sid " has statuses but is not a scenario"))
   (for [[path scope ps es] (scopes m) [k v] ps :let [e (get es k)] :when e
         problem (check-entry m scope (conj path k) v e)]
     problem)
   (for [[k {:keys [in text]}] (:model/status-basis m)
         :let [t (text-at m in)]
         :when (not (and (string? t) (seq text) (str/includes? (squash t) (squash text))))]
     (str "basis " k ": the quoted text is not at " in))
   (when (empty? (:model/stocks m)) ["no stocks"])
   (for [[k {:keys [unit name initial basis]}] (:model/stocks m)
         :let [e (get-in m [:model/parameter-status :common initial])
               units (set (keep #(:unit (evidence m %)) (:sources e)))]
         problem [(when-not (and (keyword? unit) (seq name)) (str "stock " k " has no unit or name"))
                  (when (and initial (nil? (get-in m [:common initial]))) (str "stock " k " starts from a missing parameter"))
                  (when (and (evidence-units unit) (seq units) (not-any? #(or (= % (evidence-units unit)) (= % :percent)) units))
                    (str "stock " k " unit " unit " but evidence says " units))
                  (when (some #(nil? (get-in m [:model/status-basis %])) basis) (str "stock " k " basis missing"))]
         :when problem]
     problem)))

(def models (vec (for [f files] [(str/replace (.getName f) "-scenarios.edn" "") (edn/read-string (slurp f))])))

(defn table []
  (let [rows (for [[n m] models [path scope ps es] (scopes m) [k v] (sort-by key ps)
                   :let [e (get es k)]]
               {:model n :scope (if (= [:common] path) "common" (name (last path))) :param (name k) :value v
                :status (:status e) :secondary (:secondary? e) :check (reproduction m scope v e)
                :basis (for [b (:basis e) :let [{:keys [in text]} (get-in m [:model/status-basis b])]]
                         (str "「" text "」 `" (if (= :file (first in)) (second in) (str/join " " in)) "`"))})
        n (fn [f] (count (filter f rows)))]
    (str
     "# パラメータの状態と stock の単位 (AWAI-3366)\n\n"
     "このファイルは `bb test/parameter_status_check.cljc --table` の出力。手で編集しない。\n"
     "`examples/*-scenarios.edn` " (count models) " 件のすべてのパラメータについて、状態と、その根拠にした文を並べる。\n\n"
     "## 形式\n\n"
     "- `:model/stocks`: stock ごとの `:name`、`:unit`、初期値のパラメータ `:initial`。\n"
     "- `:model/parameter-status`: `:common` と各シナリオの、パラメータごとの `:status`。\n"
     "  出典があれば `:sources` に `:model/observed-evidence` のキーを書く。\n"
     "- `:model/status-basis`: 根拠にした文 (`:text`) と、その文がある場所 (`:in`)。\n"
     "- `:dt`、`:sim-years`、`:checkpoints-years` は計算の設定で、状態を付けない。\n\n"
     "## 状態の決め方\n\n"
     "上から順に当てはめ、先に当てはまったものを使う。根拠にするのは、各 EDN の説明文・observed-evidence・シナリオの label と、\n"
     "同じ名前の `examples/*.md` (`kotoba-network-effect` は README.md) に書かれた文だけ。\n\n"
     "1. `:assumed`: 仮定、感度、定義と書かれている。\n"
     "2. `:derived`: 残差、逆算、推計、見通し、換算と書かれている。または、値が observed-evidence の数の計算で出る (`:formula`)。\n"
     "3. `:measured`: 値が、出典のある observed-evidence の値と同じ (‰ と % は割合に直す)。\n"
     "4. `:unknown`: 上のどれも書かれていない。\n\n"
     "説明文が「実測率」と呼んでいても、ファイルにあるのが件数だけで、率がこのリポジトリの割り算で出ているものは `:derived` とした。\n"
     "`:secondary? true` は、二次資料や引用を経た値とファイルに書かれている印。\n"
     "状態は「何に基づく値か」だけを示す。国や地域の比較、順位、評価には使わない。\n\n"
     "照合の列: 「式」は `:formula` で 0.5% 以内に再現、「一致」は observed-evidence の値と 0.1% 以内で一致、「なし」はこの検査では数値を照合していない。\n\n"
     "## 件数\n\n| 状態 | 件数 |\n|---|---|\n"
     (apply str (for [s [:measured :derived :assumed :unknown]] (str "| " (name s) " | " (n #(= s (:status %))) " |\n")))
     "| 計 | " (count rows) " |\n\n"
     "## stock の単位\n\n| モデル | stock | 名前 | 単位 | 根拠 |\n|---|---|---|---|---|\n"
     (apply str (for [[nm m] models [k {:keys [unit basis initial] :as s}] (:model/stocks m)]
                  (str "| " nm " | " (name k) " | " (:name s) " | " (name unit) " | "
                       (if (seq basis)
                         (str/join "、" (map #(str "「" (get-in m [:model/status-basis % :text]) "」") basis))
                         (str "初期値 `" initial "` の出典 "
                              (str/join "、" (for [x (get-in m [:model/parameter-status :common initial :sources])]
                                              (str "`" x "` の単位 " (some-> (:unit (evidence m x)) name))))
                              (when (empty? (get-in m [:model/parameter-status :common initial :sources]))
                                (str "なし。ファイル内の人口の単位 " (name (evidence-units unit))))))
                       " |\n")))
     "\n## パラメータ\n"
     (apply str
            (for [[nm rs] (sort-by key (group-by :model rows))]
              (str "\n### " nm "\n\n| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |\n|---|---|---|---|---|---|\n"
                   (apply str (for [r rs]
                                (str "| " (:scope r) " | " (:param r) " | " (:value r) " | " (some-> (:status r) name)
                                     (when (:secondary r) " (二次)") " | " ({:formula "式" :equal "一致"} (:check r) "なし") " | "
                                     (if (seq (:basis r)) (str/join "<br>" (:basis r)) "記載なし") " |\n")))))))))

(defn negative-controls
  "Each edit of a good file must be reported."
  []
  (let [m (into {} models) j (get m "japan-population-aging")
        cases {:missing-status (update-in j [:model/parameter-status :common] dissoc :aging-coef)
               :missing-scenario-status (update-in j [:model/parameter-status :scenarios] dissoc :no-migration)
               :missing-unit (update-in j [:model/stocks :P] dissoc :unit)
               :wrong-unit (assoc-in j [:model/stocks :P :unit] :thousand-persons)
               :invented-quote (assoc-in j [:model/status-basis :coefficients :text] "高齢化係数は実測")
               :changed-value (assoc-in j [:common :p0] 124.8)
               :wrong-formula (assoc-in j [:common :birth-rate] 0.0065)
               :assumption-as-measured (assoc-in j [:model/parameter-status :common :aging-coef]
                                                 {:status :measured :basis [:coefficients]})
               :unknown-status (assoc-in j [:model/parameter-status :common :aging-coef :status] :guess)}]
    (for [[k c] cases :when (empty? (check-model c))] (str "negative control " k " was not detected"))))

(if (= "--table" (first *command-line-args*))
  (print (table))
  (let [doc (io/file root doc-path)
        problems (concat (for [[n m] models p (check-model m)] (str n ": " p))
                         (negative-controls)
                         (when-not (and (.exists doc) (= (table) (slurp doc)))
                           [(str doc-path " is out of date; regenerate it with --table")]))]
    (doseq [p problems] (println "FAIL" p))
    (println (str "parameter status: " (count models) " files, "
                  (reduce + (for [[_ m] models [_ _ ps _] (scopes m)] (count ps))) " parameters, "
                  (reduce + (for [[_ m] models] (count (:model/stocks m)))) " stocks, 9 negative controls, "
                  (count problems) " failures"))
    (when (seq problems) (System/exit 1))))
