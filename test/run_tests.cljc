(ns run-tests
  "Portable test entrypoint for dynamics (.cljc).

   Runs all 4 test suites (`dynamics.core-test`, `dynamics.xmile-test`,
   `dynamics.sysml-test`, `dynamics.provenance-test`) with zero extension
   conversion via the pinned KotobaSpec SCI runtime:
   - CI / pinned `kbb --backend sci` (`kotoba-lang/kotoba@d42d092203eac885f4fccce8ce4b0fb97e49b400`
     + `kotoba-lang/org-babashka-nbb@1675e6aab65d5a99e37840cc5012bc2eca6f4a07`):
       `KOTOBA_CP=$(./tools/kotoba_classpath.sh ../kotoba)`
       `KBB_NO_STDLIB=1 KBB_ENGINE=../org-babashka-nbb/cli.js ../kotoba/bin/kbb --backend sci --classpath src:test:$KOTOBA_CP test/run_tests.cljc`
   - Standalone local fetch (no pre-existing sibling checkouts):
       `KOTOBA_CP=$(./tools/kotoba_classpath.sh --fetch)`
       `KBB_NO_STDLIB=1 KBB_ENGINE=.kotoba-deps/org-babashka-nbb/cli.js .kotoba-deps/kotoba/bin/kbb --backend sci --classpath src:test:$KOTOBA_CP test/run_tests.cljc`"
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
