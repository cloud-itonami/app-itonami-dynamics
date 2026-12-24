;; One-time measurement oracle for AWAI-3362 (2026-12-25).
;;
;; Run from the repo root:
;;   basilisp run oracle/russia_population_oracle_run.cljc > examples/generated/russia-population-aging-results.edn
;; Also runnable on JVM Clojure or Babashka (top-level forms execute on load).
;; Pure clojure.core only: no host interop, no reader conditionals, no IO
;; inside (stdout carries the EDN; the shell redirects it).
;; Avoid same-name shadowing between loop vars and coefficient bindings
;; (Basilisp misbehaves: see AWAI-2811 notes).
;;
;; NOT part of CI/gate/build/workflow; nothing invokes this file.
;;
;; Parameters mirror examples/russia-population-aging-scenarios.edn (single
;; source of truth). Before running, confirm the mirror holds:
;;   grep -c -e ':birth-rate 0.00891916' -e ':death-rate 0.01234083' \
;;        -e ':aging-coef 0.01086981' -e ':p0 145.4405' -e ':e0 24.149875' \
;;        -e ':net-migration 0.027807' \
;;        examples/russia-population-aging-scenarios.edn
;;
;; Every number here is a United Nations estimate (WPP 2024), not a count made
;; here and not a Rosstat table. Rosstat could not be read on 2026-12-25; the
;; scenarios file lists which address answered what. Territory: WPP counts
;; Crimea in Ukraine, so it is not in these numbers.
;; Mid-2023: P 145,440,500, 65+ 24,149,875. Mid-2013: P 144,604,098, 65+ 18,630,480.

(ns russia-population-oracle-run)

(def later-total 145440500)      ; WPP 2024, 1 July 2023
(def later-65plus 24149875)
(def earlier-total 144604098)    ; WPP 2024, 1 July 2013
(def earlier-65plus 18630480)
(def later-0-14 25473877)
(def later-15-64 95816748)
(def births-2023 1297207)
(def deaths-2023 1794857)
(def years-between 10.0)

(def common
  {:p0 145.4405 :e0 24.149875 :dt 0.05 :years 10.0
   :checkpoints [0 1 5 10]
   :birth-rate 0.00891916 :death-rate 0.01234083 :net-migration 0.027807
   :aging-coef 0.01086981 :elder-death-multiple 3.0})

(def scenario-order ["baseline-2023-rates" "no-migration" "lower-fertility"])

(def scenarios
  {"baseline-2023-rates" {}
   "no-migration" {:net-migration 0.0}
   "lower-fertility" {:birth-rate 0.00802724}})

(defn- abs [x] (if (neg? x) (- x) x))

(defn- round3 [x]
  (/ (double (long (+ (* x 1000.0) 0.5))) 1000.0))

;; --- base asserts: sums and published values (computed here) ---------------
(when-not (= later-total (+ later-0-14 later-15-64 later-65plus))
  (throw (ex-info "age classes do not sum to total" {})))

;; WPP publishes CBR 8.919 and CDR 12.341 per 1000 for 2023
(let [{:keys [birth-rate death-rate]} common]
  (when-not (and (< (abs (- birth-rate (/ births-2023 (* 1.0 later-total)))) 0.00000001)
                 (< (abs (- death-rate (/ deaths-2023 (* 1.0 later-total)))) 0.00000001)
                 (< (abs (- (* 1000.0 birth-rate) 8.919)) 0.001)
                 (< (abs (- (* 1000.0 death-rate) 12.341)) 0.001))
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
  (str "#:model{:id :russia-population-aging,\n"
       "        :as-of \"2026-12-25\",\n"
       "        :classification :scenario-not-forecast,\n"
       "        :interpretation\n"
       "        \"2-stock Euler integration (dt 0.05yr x 10yr), dependency-free one-time oracle. A scenario, not a forecast. "
       "All inputs are United Nations estimates (WPP 2024), not measurements: Rosstat could not be read. "
       "Base is 1 July 2023: 145,440,500 persons, 24,149,875 aged 65+. Crimea is counted in Ukraine by WPP and is not included. "
       "Birth and death rates and net migration (+27,807) are the WPP values for 2023, the last estimated year. "
       "The aging coefficient is derived from the WPP 2013->2023 change (midpoint method, elder death multiple 3.0 assumed, same as Tier A/B).\",\n"
       "        :oracle {:script \"oracle/russia_population_oracle_run.cljc (one-time oracle, not CI/gate)\",\n"
       "                 :runtime \"basilisp 0.5.1 and babashka 1.12.218, byte-identical, macOS arm64\",\n"
       "                 :source-edn \"examples/russia-population-aging-scenarios.edn (mirror checked by grep before run)\"},\n"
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
      (when-not (and (<= 130.0 pv 150.0) (<= 20.0 ev 35.0) (<= ev pv))
        (throw (ex-info "bounds broken" {:scenario n :cp cp})))))
  ;; migration sign and birth change move the total population the right way
  (when-not (and (> (first (at "baseline-2023-rates" 10)) (first (at "lower-fertility" 10)))
                 (< (first (at "no-migration" 10)) (first (at "baseline-2023-rates" 10))))
    (throw (ex-info "ordering broken" {:results results})))
  (print (emit results)))
