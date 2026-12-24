;; One-time measurement oracle for AWAI-3363 (2026-12-25).
;;
;; Run from the repo root:
;;   basilisp run oracle/mexico_population_oracle_run.cljc > examples/generated/mexico-population-aging-results.edn
;; Also runnable on JVM Clojure or Babashka (top-level forms execute on load).
;; Pure clojure.core only: no host interop, no reader conditionals, no IO
;; inside (stdout carries the EDN; the shell redirects it).
;; Avoid same-name shadowing between loop vars and coefficient bindings
;; (Basilisp misbehaves: see AWAI-2811 notes).
;;
;; NOT part of CI/gate/build/workflow; nothing invokes this file.
;;
;; Parameters mirror examples/mexico-population-aging-scenarios.edn (single
;; source of truth). Before running, confirm the mirror holds:
;;   grep -c -e ':birth-rate 0.01660303' -e ':death-rate 0.00593413' \
;;        -e ':aging-coef 0.00452615' -e ':p0 126.014024' -e ':e0 10.321914' \
;;        -e ':net-migration -0.169627' \
;;        examples/mexico-population-aging-scenarios.edn
;;
;; Base (persons, exact integer asserts below): INEGI Censo 2020, reference time
;; 2020-03-15 00:00. P 126,014,024 = 31,755,284 (0-14) + 83,663,440 (15-64)
;; + 10,321,914 (65+) + 273,386 (age not stated). Births and deaths are the
;; 2019 registrations, the last full year before the pandemic.

(ns mexico-population-oracle-run)

(def later-total 126014024)      ; Censo 2020, tabulado 02
(def later-0-14 31755284)
(def later-15-64 83663440)
(def later-65plus 10321914)
(def later-not-stated 273386)
(def earlier-total 112336538)    ; Censo 2010, tabulado 02
(def earlier-65plus 6938913)
(def births-2019 2092214)        ; INEGI ENR, registered in 2019
(def deaths-2019 747784)         ; INEGI EDR, registered in 2019
(def years-between (/ 3564 365.25)) ; 2010-06-12 -> 2020-03-15, 3564 days

(def common
  {:p0 126.014024 :e0 10.321914 :dt 0.05 :years 10.0
   :checkpoints [0 1 5 10]
   :birth-rate 0.01660303 :death-rate 0.00593413 :net-migration -0.169627
   :aging-coef 0.00452615 :elder-death-multiple 3.0})

(def scenario-order ["baseline-2019-rates" "no-migration" "lower-fertility"])

(def scenarios
  {"baseline-2019-rates" {}
   "no-migration" {:net-migration 0.0}
   "lower-fertility" {:birth-rate 0.01494273}})

(defn- abs [x] (if (neg? x) (- x) x))

(defn- round3 [x]
  (/ (double (long (+ (* x 1000.0) 0.5))) 1000.0))

;; --- base asserts: sums and published values (computed here) ---------------
(when-not (= later-total (+ later-0-14 later-15-64 later-65plus later-not-stated))
  (throw (ex-info "age classes do not sum to total" {})))

;; INEGI publishes the dependency ratio 50.293411 (tabulado 04)
(let [dep (* 100.0 (/ (+ later-0-14 later-65plus) later-15-64))]
  (when-not (< (abs (- dep 50.293411)) 0.000001)
    (throw (ex-info "published dependency ratio mismatch" {:dep dep}))))

(let [{:keys [birth-rate death-rate]} common]
  (when-not (and (< (abs (- birth-rate (/ births-2019 (* 1.0 later-total)))) 0.00000001)
                 (< (abs (- death-rate (/ deaths-2019 (* 1.0 later-total)))) 0.00000001))
    (throw (ex-info "rate mismatch" {}))))

;; aging coefficient, midpoint method (same form as Brazil and Bangladesh):
;; a = (dE/yr + m*d*Emid) / (Pmid - Emid)
(let [{:keys [death-rate aging-coef elder-death-multiple]} common
      p-mid (/ (+ later-total earlier-total) 2000000.0)
      e-mid (/ (+ later-65plus earlier-65plus) 2000000.0)
      a-derived (/ (+ (/ (- later-65plus earlier-65plus) (* years-between 1000000.0))
                      (* elder-death-multiple death-rate e-mid))
                   (- p-mid e-mid))]
  (when-not (< (abs (- a-derived aging-coef)) 0.00000001)
    (throw (ex-info "aging-coef mismatch" {:derived a-derived :stated aging-coef}))))

(defn simulate [pcfg]
  (let [{:keys [p0 e0 dt years checkpoints birth-rate death-rate net-migration aging-coef elder-death-multiple]} common
        br (get pcfg :birth-rate birth-rate)
        mg (get pcfg :net-migration net-migration)
        de (* elder-death-multiple death-rate)
        n (long (+ (/ years dt) 0.5))
        tol (+ (/ dt 2) 1e-12)]
    (loop [i 0 pop p0 eld e0 traj {0 [(round3 p0) (round3 e0)]}]
      (if (>= i n)
        traj
        (let [dp (+ (* (- br death-rate) pop) mg)
              de-flow (- (* aging-coef (- pop eld)) (* de eld))
              pop2 (max 0.0 (+ pop (* dp dt)))
              eld2 (max 0.0 (min pop2 (+ eld (* de-flow dt))))
              t (* (inc i) dt)
              hit (first (filter #(and (not (contains? traj %))
                                       (< (abs (- t %)) tol))
                                 checkpoints))]
          (recur (inc i) pop2 eld2
                 (if hit (assoc traj hit [(round3 pop2) (round3 eld2)]) traj)))))))

(defn- fmt-point [[a b]] (str "[" a " " b "]"))

(defn- emit [results]
  (str "#:model{:id :mexico-population-aging,\n"
       "        :as-of \"2026-12-25\",\n"
       "        :classification :scenario-not-forecast,\n"
       "        :interpretation\n"
       "        \"2-stock Euler integration (dt 0.05yr x 10yr), dependency-free one-time oracle. A scenario, not a forecast. "
       "Base is the INEGI Censo 2020 (2020-03-15): 126,014,024 persons, 10,321,914 aged 65+ (8.19%; 273,386 persons have no stated age). "
       "Birth and death rates are INEGI 2019 registrations over the census population; 2020 and 2021 are not used because of the pandemic. "
       "Net migration is the CONAPO demographic reconciliation for 2019 (-169,627 a year), an estimate and not a count of crossings. "
       "The aging coefficient is derived from the 2010->2020 census change (midpoint method, elder death multiple 3.0 assumed, same as Tier A/B). "
       "Not linked to the United States model.\",\n"
       "        :oracle {:script \"oracle/mexico_population_oracle_run.cljc (one-time oracle, not CI/gate)\",\n"
       "                 :runtime \"basilisp 0.5.1 and babashka 1.12.218, byte-identical, macOS arm64\",\n"
       "                 :source-edn \"examples/mexico-population-aging-scenarios.edn (mirror checked by grep before run)\"},\n"
       "        :checkpoints-years [0 1 5 10],\n"
       "        :scenarios\n"
       "        {\n"
       (apply str
              (map (fn [n]
                     (str "         :" n " {:checkpoints {"
                          (apply str
                                 (map (fn [cp]
                                        (str cp " " (fmt-point (get-in results [n cp])) " "))
                                      (:checkpoints common)))
                          "}}\n"))
                   scenario-order))
       "         }}\n"))

(let [results (into {} (map (fn [n] [n (simulate (get scenarios n))]) scenario-order))
      cps (:checkpoints common)
      at (fn [n cp] (get-in results [n cp]))]
  (doseq [[n traj] results]
    (when-not (= (set (keys traj)) (set cps))
      (throw (ex-info "checkpoint mismatch" {:scenario n :keys (keys traj)})))
    (doseq [[cp [pv ev]] traj]
      (when-not (and (<= 120.0 pv 145.0) (<= 10.0 ev 16.0) (<= ev pv))
        (throw (ex-info "bounds broken" {:scenario n :cp cp})))))
  ;; migration sign and birth change move the total population the right way
  (when-not (and (> (first (at "baseline-2019-rates" 10)) (first (at "lower-fertility" 10)))
                 (> (first (at "no-migration" 10)) (first (at "baseline-2019-rates" 10))))
    (throw (ex-info "ordering broken" {:results results})))
  (print (emit results)))
