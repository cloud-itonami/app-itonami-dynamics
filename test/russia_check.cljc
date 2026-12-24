;; AWAI-3362 Russia check (babashka or JVM Clojure, stdlib only).
;;   bb test/russia_check.cljc
;; Re-derives every parameter in examples/russia-population-aging-scenarios.edn
;; from the raw person counts kept in that file, and re-runs the published
;; oracle results through the Tier B engine (oracle/tier_b_population.cljc).
;; Exit 0 = every check passed, 1 = one did not, 2 = could not run.
(require '[clojure.edn :as edn] '[clojure.java.io :as io] '[clojure.string :as str])

(def root (-> *file* io/file .getCanonicalFile .getParentFile .getParentFile))
(load-file (str (io/file root "oracle/tier_b_population.cljc")))
(alias 'tb 'tier-b-population)

(def results (atom []))
(defn check! [id ok detail]
  (swap! results conj {:id id :ok (boolean ok)})
  (println (str (if ok "PASS" "FAIL") "\t" (name id) "\t" detail)))
(defn uncomputable! [what] (println (str "UNCOMPUTABLE\t" what)) (System/exit 2))
(defn read-edn [rel]
  (let [f (io/file root rel)]
    (if (.exists f) (edn/read-string (slurp f)) (uncomputable! (str "missing " rel)))))
(defn near? [a b tol] (<= (Math/abs (- (double a) (double b))) tol))

(def scenarios (read-edn "examples/russia-population-aging-scenarios.edn"))
(def published (read-edn "examples/generated/russia-population-aging-results.edn"))
(def c (:common scenarios))
(def ev (:model/observed-evidence scenarios))
(def raw (:model/raw-persons scenarios))
(def later (get raw :2023))
(def earlier (get raw :2013))

;; ---- 1. exactly the three required scenarios ------------------------------
(check! :three-scenarios
        (= #{:baseline-2023-rates :no-migration :lower-fertility} (set (keys (:scenarios scenarios))))
        (str (count (:scenarios scenarios)) " scenarios: baseline, zero net migration, changed birth rate"))
(check! :no-migration-changes-only-migration
        (and (= {:net-migration 0.0} (dissoc (get-in scenarios [:scenarios :no-migration]) :label))
             (not (zero? (:net-migration c))))
        "no-migration sets only net migration to 0.0")
(check! :lower-fertility-is-birth-x09
        (let [s (dissoc (get-in scenarios [:scenarios :lower-fertility]) :label)]
          (and (= [:birth-rate] (keys s)) (near? (:birth-rate s) (* 0.9 (:birth-rate c)) 1e-8)))
        "lower-fertility sets only the birth rate, to 0.9 of the baseline")
(check! :not-a-forecast (= :scenario-not-forecast (:model/classification scenarios) (:model/classification published))
        "both files are classified :scenario-not-forecast")

;; ---- 2. raw persons -------------------------------------------------------
(def elder-keys [:65-69 :70-74 :75-79 :80-84 :85-89 :90-94 :95-99 :100+])
(doseq [[label y] [[:2023 later] [:2013 earlier]]]
  (let [s (reduce + (vals (dissoc y :total)))]
    (check! (keyword (str "groups-sum-" (name label))) (= s (:total y))
            (str (name label) " age groups " s " vs total " (:total y)))))
(defn elders [y] (reduce + (map y elder-keys)))
(check! :p0-from-raw (near? (:p0 c) (/ (:total later) 1e6) 1e-9) (str "p0 " (:p0 c) " = " (:total later) " / 1e6"))
(check! :e0-from-raw (near? (:e0 c) (/ (elders later) 1e6) 1e-9) (str "e0 " (:e0 c) " = " (elders later) " / 1e6"))
(def tier-b (get-in (read-edn "examples/tier-b/wpp2024-tier-b-inputs.edn") [:countries "RUS"]))
(check! :same-as-tier-b-inputs
        (and (near? (:p0 c) (:p2023 tier-b) 1e-9) (near? (:e0 c) (:e2023 tier-b) 1e-9) (near? (:net-migration c) (:netm2023 tier-b) 1e-9))
        (str "P, 65+ and net migration equal the WPP 2024 values already in the repository: " (:p2023 tier-b) " " (:e2023 tier-b) " " (:netm2023 tier-b)))

;; ---- 3. rates and the derived coefficient ---------------------------------
(doseq [[k e pub] [[:birth-rate :births-2023 8.919] [:death-rate :deaths-2023 12.341]]]
  (check! k (and (near? (k c) (/ (* 1e6 (:value (get ev e))) (:total later)) 1e-8) (near? (* 1000 (k c)) pub 0.001))
          (str (name k) " " (k c) " = " (:value (get ev e)) " million / " (:total later) ", WPP publishes " pub " per 1000")))
(def m (:elder-death-multiple c))
(defn derive-a [p1 e1 p0 e0 years d]
  (/ (+ (/ (- e1 e0) years) (* m d (/ (+ e1 e0) 2.0)))
     (- (/ (+ p1 p0) 2.0) (/ (+ e1 e0) 2.0))))
(def a (derive-a (:total later) (elders later) (:total earlier) (elders earlier) 10.0 (:death-rate c)))
(check! :aging-coef-derived (near? a (:aging-coef c) 1e-8) (str "stored " (:aging-coef c) " derived " a))
(check! :net-migration-from-evidence (== (:net-migration c) (:value (get ev :net-migration-2023)))
        (str "net migration " (:net-migration c) " million a year"))
(check! :unmeasured-listed (and (seq (:unmeasured ev)) (every? #(= :unmeasured (:value (val %))) (:unmeasured ev)))
        (str (count (:unmeasured ev)) " items kept as :unmeasured: " (str/join ", " (map name (sort (keys (:unmeasured ev)))))))
(check! :pins-complete
        (every? #(and (re-matches #"[0-9a-f]{64}" (str (:sha256 %))) (str/starts-with? (str (:url %)) "https://")
                      (:fetched %) (:used-for %))
                (:model/source-pins scenarios))
        (str (count (:model/source-pins scenarios)) " sources with URL, read time and SHA-256"))

;; ---- 4. published results reproduced by the Tier B engine -----------------
(defn run [common]
  (into {} (for [[sid sc] (:scenarios scenarios)]
             [sid (tb/simulate (merge {:dt (:dt c) :years (double (:sim-years c)) :checkpoints (:checkpoints-years c)}
                                      (select-keys common [:p0 :e0 :birth-rate :death-rate :net-migration :aging-coef :elder-death-multiple])
                                      (dissoc sc :label))
                               3)])))
(def engine (run c))
(def want (into {} (for [[k v] (:model/scenarios published)] [k (:checkpoints v)])))
(check! :results-reproduced (= engine want) (str (count engine) " scenarios x " (count (:checkpoints-years c)) " checkpoints"))
(doseq [[sid traj] engine] (println (str (name sid) "\t" (pr-str (into (sorted-map) traj)))))

;; ---- 5. negative controls -------------------------------------------------
(check! :neg-changed-input-detected
        (every? #(not= want (run (update c % (fn [v] (* v 1.01))))) [:p0 :e0 :birth-rate :death-rate :aging-coef :net-migration])
        "a 1% change of any input no longer reproduces the published results")
(check! :neg-changed-raw-detected
        (not (near? (derive-a (:total later) (* 1.01 (elders later)) (:total earlier) (elders earlier) 10.0 (:death-rate c))
                    (:aging-coef c) 1e-8))
        "a 1% change of the raw 65+ count no longer gives the stored coefficient")
(check! :no-ranking-or-score
        (let [bad #{"rank" "ranking" "score"}
              walk (fn walk [x] (cond (map? x) (concat (filter #(bad (if (keyword? %) (name %) (str %))) (keys x)) (mapcat walk (vals x)))
                                      (sequential? x) (mapcat walk x)
                                      :else nil))]
          (and (empty? (walk published)) (empty? (walk scenarios))))
        "no rank/score keys in either file")

(def fails (remove :ok @results))
(println (str "TOTAL\t" (count @results) " checks, " (count fails) " failures"))
(when (seq fails) (System/exit 1))
