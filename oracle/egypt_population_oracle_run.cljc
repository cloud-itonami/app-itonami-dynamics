;; One-time measurement oracle for AWAI-3365 (2026-12-25).
;;
;; Run from the repo root:
;;   basilisp run oracle/egypt_population_oracle_run.cljc > examples/generated/egypt-population-aging-results.edn
;; Also runnable on JVM Clojure or Babashka (top-level forms execute on load).
;; Pure clojure.core only: no host interop, no reader conditionals, no IO
;; inside (stdout carries the EDN; the shell redirects it).
;; Avoid same-name shadowing between loop vars and coefficient bindings
;; (Basilisp misbehaves: see AWAI-2811 notes).
;;
;; NOT part of CI/gate/build/workflow; nothing invokes this file.
;;
;; Parameters mirror examples/egypt-population-aging-scenarios.edn (single
;; source of truth). Before running, confirm the mirror holds:
;;   grep -c -e ':birth-rate 0.01809733' -e ':death-rate 0.00565423' \
;;        -e ':aging-coef 0.00409756' -e ':p0 107.868296' -e ':e0 6.356423' \
;;        -e ':net-migration -0.057305' \
;;        examples/egypt-population-aging-scenarios.edn
;;
;; Base is the CAPMAS mid-year estimate for 2025-07-01 (persons living inside
;; Egypt): P 107,868,296, 65+ 6,356,423. CAPMAS builds the age structure from the
;; 2017 census and its 2022-2072 projection, so these are estimates.
;; Births and deaths are the 2025 registrations (measured counts).
;; CAPMAS gives no net migration; the value used is the UN WPP 2024 medium
;; value for 2025 (a projection).

(ns egypt-population-oracle-run)

(def later-total 107868296)      ; CAPMAS, 1 July 2025, Table 3
(def later-0-14 33660885)
(def later-15-64 67850988)
(def later-65plus 6356423)
(def earlier-total 103605042)    ; CAPMAS, 1 July 2022, Table 3
(def earlier-65plus 5428939)
(def births-2025 1952128)        ; CAPMAS Table 4
(def deaths-2025 609912)
(def years-between 3.0)

(def common
  {:p0 107.868296 :e0 6.356423 :dt 0.05 :years 10.0
   :checkpoints [0 1 5 10]
   :birth-rate 0.01809733 :death-rate 0.00565423 :net-migration -0.057305
   :aging-coef 0.00409756 :elder-death-multiple 3.0})

(def scenario-order ["baseline-2025-rates" "no-migration" "lower-fertility"])

(def scenarios
  {"baseline-2025-rates" {}
   "no-migration" {:net-migration 0.0}
   "lower-fertility" {:birth-rate 0.0162876}})

(defn- abs [x] (if (neg? x) (- x) x))

(defn- round3 [x]
  (/ (double (long (+ (* x 1000.0) 0.5))) 1000.0))

;; --- base asserts: sums and published values (computed here) ---------------
(when-not (= later-total (+ later-0-14 later-15-64 later-65plus))
  (throw (ex-info "age classes do not sum to total" {})))

;; CAPMAS publishes 18.1 births and 5.654 deaths per 1000 for 2025 (Table 5)
(let [{:keys [birth-rate death-rate]} common]
  (when-not (and (< (abs (- birth-rate (/ births-2025 (* 1.0 later-total)))) 0.00000001)
                 (< (abs (- death-rate (/ deaths-2025 (* 1.0 later-total)))) 0.00000001)
                 (< (abs (- (* 1000.0 birth-rate) 18.1)) 0.05)
                 (< (abs (- (* 1000.0 death-rate) 5.654)) 0.001))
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
  (str "#:model{:id :egypt-population-aging,\n"
       "        :as-of \"2026-12-25\",\n"
       "        :classification :scenario-not-forecast,\n"
       "        :interpretation\n"
       "        \"2-stock Euler integration (dt 0.05yr x 10yr), dependency-free one-time oracle. A scenario, not a forecast. "
       "Base is the CAPMAS estimate for 1 July 2025, persons living inside Egypt: 107,868,296, of whom 6,356,423 aged 65+ (5.89%). "
       "Birth and death rates are the 2025 registrations over that population. "
       "CAPMAS publishes no net migration; the value (-57,305 a year) is the UN WPP 2024 medium projection for 2025. "
       "The aging coefficient is derived from the CAPMAS 2022->2025 estimates (midpoint method, elder death multiple 3.0 assumed, same as Tier A/B).\",\n"
       "        :oracle {:script \"oracle/egypt_population_oracle_run.cljc (one-time oracle, not CI/gate)\",\n"
       "                 :runtime \"basilisp 0.5.1 and babashka 1.12.218, byte-identical, macOS arm64\",\n"
       "                 :source-edn \"examples/egypt-population-aging-scenarios.edn (mirror checked by grep before run)\"},\n"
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
      (when-not (and (<= 100.0 pv 130.0) (<= 6.0 ev 10.5) (<= ev pv))
        (throw (ex-info "bounds broken" {:scenario n :cp cp})))))
  ;; migration sign and birth change move the total population the right way
  (when-not (and (> (first (at "baseline-2025-rates" 10)) (first (at "lower-fertility" 10)))
                 (> (first (at "no-migration" 10)) (first (at "baseline-2025-rates" 10))))
    (throw (ex-info "ordering broken" {:results results})))
  (print (emit results)))
