(ns run-tests
  "Portable test entrypoint for dynamics (.cljc).

   Runs all 4 test suites (`dynamics.core-test`, `dynamics.xmile-test`,
   `dynamics.sysml-test`, `dynamics.provenance-test`) across both:
   - Node / nbb (CI entrypoint:
       `./tools/prepare_kotoba_deps.sh && nbb --classpath src:test:.kotoba-deps/cljc-src test/run_tests.cljc`)
   - Babashka / JVM Clojure (
       `./tools/prepare_kotoba_deps.sh && bb --classpath src:test:.kotoba-deps/cljc-src test/run_tests.cljc`)"
  (:require [#?(:clj clojure.test :cljs cljs.test) :as t]
            [dynamics.core-test]
            [dynamics.xmile-test]
            [dynamics.sysml-test]
            [dynamics.provenance-test]))

#?(:cljs
   (do
     (defmethod t/report [:cljs.test/default :end-run-tests] [m]
       (when-not (t/successful? m)
         (js/process.exit 1)))
     (t/run-tests 'dynamics.core-test
                  'dynamics.xmile-test
                  'dynamics.sysml-test
                  'dynamics.provenance-test))

   :clj
   (let [summary (t/run-tests 'dynamics.core-test
                              'dynamics.xmile-test
                              'dynamics.sysml-test
                              'dynamics.provenance-test)]
     (when (pos? (+ (:fail summary) (:error summary)))
       (System/exit 1))))
