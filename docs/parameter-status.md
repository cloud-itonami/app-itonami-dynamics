# パラメータの状態と stock の単位 (AWAI-3366)

このファイルは `bb test/parameter_status_check.cljc --table` の出力。手で編集しない。
`examples/*-scenarios.edn` 31 件のすべてのパラメータについて、状態と、その根拠にした文を並べる。

## 形式

- `:model/stocks`: stock ごとの `:name`、`:unit`、初期値のパラメータ `:initial`。
- `:model/parameter-status`: `:common` と各シナリオの、パラメータごとの `:status`。
  出典があれば `:sources` に `:model/observed-evidence` のキーを書く。
- `:model/status-basis`: 根拠にした文 (`:text`) と、その文がある場所 (`:in`)。
- `:dt`、`:sim-years`、`:checkpoints-years` は計算の設定で、状態を付けない。

## 状態の決め方

上から順に当てはめ、先に当てはまったものを使う。根拠にするのは、各 EDN の説明文・observed-evidence・シナリオの label と、
同じ名前の `examples/*.md` (`kotoba-network-effect` は README.md) に書かれた文だけ。

1. `:assumed`: 仮定、感度、定義と書かれている。
2. `:derived`: 残差、逆算、推計、見通し、換算と書かれている。または、値が observed-evidence の数の計算で出る (`:formula`)。
3. `:measured`: 値が、出典のある observed-evidence の値と同じ (‰ と % は割合に直す)。
4. `:unknown`: 上のどれも書かれていない。

説明文が「実測率」と呼んでいても、ファイルにあるのが件数だけで、率がこのリポジトリの割り算で出ているものは `:derived` とした。
`:secondary? true` は、二次資料や引用を経た値とファイルに書かれている印。
状態は「何に基づく値か」だけを示す。国や地域の比較、順位、評価には使わない。

照合の列: 「式」は `:formula` で 0.5% 以内に再現、「一致」は observed-evidence の値と 0.1% 以内で一致、「なし」はこの検査では数値を照合していない。

## 件数

| 状態 | 件数 |
|---|---|
| measured | 75 |
| derived | 85 |
| assumed | 199 |
| unknown | 12 |
| 計 | 371 |

## stock の単位

| モデル | stock | 名前 | 単位 | 根拠 |
|---|---|---|---|---|
| australia-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| australia-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million |
| bangladesh-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2022-census` の単位 million |
| bangladesh-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2022` の単位 million |
| brazil-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2022-census` の単位 million |
| brazil-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2022` の単位 million |
| canada-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| canada-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2025` の単位 million |
| china-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| china-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e65-2024` の単位 million |
| corruption-discretion-accountability | C | 汚職 | share-0-to-1 | 「汚職取引の占有率 (0..1)」 |
| corruption-discretion-accountability | H | 隠蔽 | share-0-to-1 | 「隠蔽能力 (資金・結束・ノウハウ、0..1)」 |
| egypt-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2025` の単位 million |
| egypt-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2025` の単位 million |
| europe-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| europe-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e65-2024` の単位 million |
| france-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 なし。ファイル内の人口の単位 million |
| france-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 なし。ファイル内の人口の単位 million |
| germany-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| germany-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million |
| grameen-repayment | O | 貸付残高 | usd-billion | 初期値 `:o0` の出典 `:outstanding-2025` の単位 usd-billion |
| grameen-repayment | R | 累計回収 | usd-billion | 初期値 `:r0` の出典 `:repaid-2025` の単位 usd-billion |
| india-population-urbanization | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| india-population-urbanization | U | 都市人口 | million-persons | 初期値 `:u0` の出典 `:urban2024` の単位 million |
| indonesia-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| indonesia-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million、`:e-share-range` の単位 percent |
| italy-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| italy-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million、`:e-share2024` の単位 percent |
| japan-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| japan-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million |
| korea-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| korea-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million |
| kotoba-network-effect | Independent_Developers | independent developers | developers | 「independent adopters」 |
| kotoba-network-effect | Independent_Providers | independent providers | providers | 「capability provider」 |
| kotoba-network-effect | Independent_Components | independent components | components | 「component weight * all components」 |
| kotoba-network-effect | Active_Organizations | active organizations | organizations | 「organization weight * active organizations」 |
| kotoba-network-effect | Independent_Compute_Nodes | independent compute nodes | nodes | 「node weight * all compute nodes」 |
| kotoba-network-effect | Verified_Receipts | verified receipts | receipts | 「receipt weight * verified receipts」 |
| kotoba-network-effect | Entrant_Equivalent_Assets | entrant equivalent assets | barrier-asset-units | 「Barrier_Asset_Units / entrant replication throughput」 |
| mexico-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2020-census` の単位 million |
| mexico-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2020` の単位 million |
| netherlands-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| netherlands-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million |
| nigeria-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2022` の単位 million |
| nigeria-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2022` の単位 million |
| okinawa-population-aging | P | 総人口 | thousand-persons | 初期値 `:p0` の出典 `:p2024` の単位 thousand |
| okinawa-population-aging | E | 65歳以上人口 | thousand-persons | 初期値 `:e0` の出典 `:e-share-2024` の単位 percent |
| pakistan-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2023-detailed` の単位 million |
| pakistan-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2023` の単位 million |
| russia-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2023` の単位 million |
| russia-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2023` の単位 million |
| singapore-population-aging | P | 在住人口 | thousand-persons | 初期値 `:p0` の出典 `:p2024` の単位 thousand |
| singapore-population-aging | E | 65歳以上人口 | thousand-persons | 初期値 `:e0` の出典 `:e2024` の単位 thousand |
| spain-rent-burden | R | 家賃指数 | index-2024-is-100 | 「2024年を基準 (=100)」 |
| spain-rent-burden | B | 住宅費負担率 | percent | 初期値 `:b0` の出典 `:overburden2024` の単位 percent |
| sweden-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| sweden-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million、`:e-share` の単位 percent |
| taiwan-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| taiwan-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million |
| thailand-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| thailand-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million |
| uk-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| uk-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e-share-2024` の単位 percent |
| us-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| us-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million |
| vietnam-population-aging | P | 総人口 | million-persons | 初期値 `:p0` の出典 `:p2024` の単位 million |
| vietnam-population-aging | E | 65歳以上人口 | million-persons | 初期値 `:e0` の出典 `:e2024` の単位 million、`:e-share` の単位 percent |

## パラメータ

### australia-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.016 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | birth-rate | 0.01071 | derived | 式 | 「出生・死亡・純移民はABS 2024年実績」 `:model/interpretation` |
| common | death-rate | 0.00686 | derived | 式 | 「出生・死亡・純移民はABS 2024年実績」 `:model/interpretation` |
| common | e0 | 4.5 | derived | 一致 | 「derived from 2025 composition」 `:model/observed-evidence :e2024 :source` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | net-migration | 0.3408 | measured | 一致 | 「出生・死亡・純移民はABS 2024年実績」 `:model/interpretation` |
| common | p0 | 27.3 | measured | 一致 | 「ABS」 `:model/observed-evidence :p2024 :source` |
| low-migration | net-migration | 0.1704 | assumed | なし | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | aging-coef | 0.02 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### bangladesh-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.00272885 | derived | なし | 「2011→2022 の両国勢調査の変化から中点法で導出した実測」 `:model/interpretation` |
| common | birth-rate | 0.0198 | measured | 一致 | 「Bangladesh Sample Vital Statistics 2022 (SVRS) の全国率」 `:model/interpretation` |
| common | death-rate | 0.0058 | measured | 一致 | 「Bangladesh Sample Vital Statistics 2022 (SVRS) の全国率」 `:model/interpretation` |
| common | e0 | 9.707301 | measured | 一致 | 「起点は Population and Housing Census 2022 の列挙人口」 `:model/interpretation` |
| common | elder-death-multiple | 3.0 | assumed | 一致 | 「感度仮定で実測ではない」 `:model/interpretation` |
| common | net-migration | -0.600682 | derived | 一致 | 「率差 × P0 の導出値で、直接公表された実測ではない」 `:model/observed-evidence :unmeasured :net-migration-absolute :note` |
| common | p0 | 165.158616 | measured | 一致 | 「起点は Population and Housing Census 2022 の列挙人口」 `:model/interpretation` |
| no-migration | net-migration | 0.0 | assumed | なし | 「感度」 `:scenarios :no-migration :label` |
| lower-fertility | birth-rate | 0.01782 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.00409328 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### brazil-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.00602303 | derived | なし | 「2010→2022の両国勢調査の変化から中点法で導出した実測」 `:model/interpretation` |
| common | birth-rate | 0.01251866 | derived | 式 | 「出生・死亡率はEstatísticas do Registro Civil 2022 (発生年ベース)」 `:model/interpretation` |
| common | death-rate | 0.00740968 | derived | 式 | 「出生・死亡率はEstatísticas do Registro Civil 2022 (発生年ベース)」 `:model/interpretation` |
| common | e0 | 22.169101 | measured | 一致 | 「起点はCenso Demográfico 2022 (Segunda Apuração, 2022-08-01基準) の実測」 `:model/interpretation` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢死亡倍率 3.0 は Tier A/B 共通の仮定」 `examples/brazil-population-aging.md` |
| common | net-migration | -0.252799 | measured | 一致 | 「純移民はIBGE Projeções Revisão 2024のSTIベース saldo (2022)」 `:model/interpretation` |
| common | p0 | 203.080756 | measured | 一致 | 「起点はCenso Demográfico 2022 (Segunda Apuração, 2022-08-01基準) の実測」 `:model/interpretation` |
| no-migration | net-migration | 0.0 | assumed | なし | 「感度」 `:scenarios :no-migration :label` |
| lower-fertility | birth-rate | 0.01126679 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.00903455 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### canada-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.016 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | birth-rate | 0.00881 | derived | 式 | 「出生はStatCan 2024実績、死亡は2024年推計、純移民は2024年実績(724,586)」 `:model/interpretation` |
| common | death-rate | 0.00819 | derived | 式 | 「出生はStatCan 2024実績、死亡は2024年推計、純移民は2024年実績(724,586)」 `:model/interpretation` |
| common | e0 | 8.1 | derived | なし | 「約8.1M (2024年末、19.5%相当)」 `examples/canada-population-aging.md` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | net-migration | 0.724 | measured | 一致 | 「出生はStatCan 2024実績、死亡は2024年推計、純移民は2024年実績(724,586)」 `:model/interpretation` |
| common | p0 | 41.529 | measured | 一致 | 「StatCan The Daily 2025-03-19」 `:model/observed-evidence :p2024 :source` |
| low-migration | net-migration | 0.362 | assumed | なし | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | aging-coef | 0.02 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### china-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.007 | assumed | なし | 「高齢化係数aと高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | e0 | 220.23 | measured (二次) | 一致 | 「NBS 2024年(二次報道で一致)」 `:model/observed-evidence :e65-2024 :source` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数aと高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | p0 | 1408.28 | measured (二次) | 一致 | 「NBS 2024年統計公報(複数二次報道で一致)」 `:model/observed-evidence :p2024 :source` |
| baseline-2024-rates | birth-rate | 0.00677 | derived | 式 | 「出生・死亡は2024/2025年NBS実測率」 `:model/interpretation` |
| baseline-2024-rates | death-rate | 0.00776 | derived | 式 | 「出生・死亡は2024/2025年NBS実測率」 `:model/interpretation` |
| low-fertility-2025-rates | birth-rate | 0.00562 | derived | 式 | 「出生・死亡は2024/2025年NBS実測率」 `:model/interpretation` |
| low-fertility-2025-rates | death-rate | 0.00803 | derived | 式 | 「出生・死亡は2024/2025年NBS実測率」 `:model/interpretation` |
| slower-aging | aging-coef | 0.0035 | assumed | なし | 「感度」 `:scenarios :slower-aging :label` |
| slower-aging | birth-rate | 0.00562 | derived | 式 | 「出生・死亡は2024/2025年NBS実測率」 `:model/interpretation` |
| slower-aging | death-rate | 0.00803 | derived | 式 | 「出生・死亡は2024/2025年NBS実測率」 `:model/interpretation` |

### corruption-discretion-accountability

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | a1-learn | 0.6 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| common | a2-break | 0.7 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| common | b1-onset | 0.35 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| common | b2-clear | 0.5 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| common | c0 | 0.05 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| common | h0 | 0.1 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| centralized-low-accountability | accountability | 0.15 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| centralized-low-accountability | discretion | 0.85 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| centralized-low-accountability | monopoly | 0.9 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| centralized-low-accountability | norm | 0.9 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| centralized-low-accountability | shield | 0.8 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| electoral-authoritarian | accountability | 0.35 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| electoral-authoritarian | discretion | 0.7 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| electoral-authoritarian | monopoly | 0.75 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| electoral-authoritarian | norm | 0.6 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| electoral-authoritarian | shield | 0.6 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| reform-mid | accountability | 0.45 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| reform-mid | discretion | 0.6 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| reform-mid | monopoly | 0.6 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| reform-mid | norm | 0.4 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| reform-mid | shield | 0.5 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| polycentric-high-accountability | accountability | 0.75 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| polycentric-high-accountability | discretion | 0.4 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| polycentric-high-accountability | monopoly | 0.35 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| polycentric-high-accountability | norm | 0.2 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| polycentric-high-accountability | shield | 0.3 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| democratic-full | accountability | 0.85 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| democratic-full | discretion | 0.35 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| democratic-full | monopoly | 0.25 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| democratic-full | norm | 0.15 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |
| democratic-full | shield | 0.25 | assumed | なし | 「以下はすべて明示した感度仮定」 `:model/observed-evidence :coefficients :source` |

### egypt-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.00409756 | derived | なし | 「高齢化係数は CAPMAS の2022年と2025年の推計の差から中点法で導出した」 `:model/interpretation` |
| common | birth-rate | 0.01809733 | derived | 式 | 「出生率と死亡率は2025年の登録数を起点の人口で割った値」 `:model/interpretation` |
| common | death-rate | 0.00565423 | derived | 式 | 「出生率と死亡率は2025年の登録数を起点の人口で割った値」 `:model/interpretation` |
| common | e0 | 6.356423 | derived | 一致 | 「起点はエジプト中央動員統計局 (CAPMAS) の推計人口」 `:model/interpretation` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢死亡倍率 3.0 は Tier A/B 共通の仮定」 `examples/egypt-population-aging.md` |
| common | net-migration | -0.057305 | derived | 一致 | 「国連の推計 (UN WPP 2024) の2025年の値を使い、これは見通しで実測ではない」 `:model/interpretation` |
| common | p0 | 107.868296 | derived | 一致 | 「起点はエジプト中央動員統計局 (CAPMAS) の推計人口」 `:model/interpretation` |
| no-migration | net-migration | 0.0 | assumed | なし | 「感度」 `:scenarios :no-migration :label` |
| lower-fertility | birth-rate | 0.0162876 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |

### europe-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.014 | assumed | なし | 「純移民と高齢化係数は感度仮定」 `:model/interpretation` |
| common | e0 | 96.98 | measured | 一致 | 「Eurostat」 `:model/observed-evidence :e65-2024 :source` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「純移民・高齢化係数・高齢死亡倍率は感度仮定」 `examples/europe-aging.md` |
| common | net-migration | 1.5 | assumed | なし | 「純移民と高齢化係数は感度仮定」 `:model/interpretation` |
| common | p0 | 449.0 | measured | 一致 | 「Eurostat」 `:model/observed-evidence :p2024 :source` |
| baseline-2024-rates | birth-rate | 0.0079 | measured | 一致 | 「出生・死亡はEurostat 2024実測」 `:model/interpretation` |
| baseline-2024-rates | death-rate | 0.0107 | measured | 一致 | 「出生・死亡はEurostat 2024実測」 `:model/interpretation` |
| no-migration | birth-rate | 0.0079 | measured | 一致 | 「出生・死亡はEurostat 2024実測」 `:model/interpretation` |
| no-migration | death-rate | 0.0107 | measured | 一致 | 「出生・死亡はEurostat 2024実測」 `:model/interpretation` |
| no-migration | net-migration | 0.0 | assumed | なし | 「感度」 `:scenarios :no-migration :label` |
| faster-aging | aging-coef | 0.018 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |
| faster-aging | birth-rate | 0.0079 | measured | 一致 | 「出生・死亡はEurostat 2024実測」 `:model/interpretation` |
| faster-aging | death-rate | 0.0107 | measured | 一致 | 「出生・死亡はEurostat 2024実測」 `:model/interpretation` |

### france-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.014 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | birth-rate | 0.00962 | derived | 式 | 「出生・死亡はINSEE 2024実績」 `:model/interpretation` |
| common | death-rate | 0.00937 | derived | 式 | 「出生・死亡はINSEE 2024実績」 `:model/interpretation` |
| common | e0 | 14.93 | unknown | なし | 記載なし |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | net-migration | 0.152 | derived | 一致 | 「純移民は残差」 `:model/interpretation` |
| common | p0 | 68.93 | unknown | なし | 記載なし |
| low-migration | net-migration | 0.076 | assumed | なし | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | aging-coef | 0.018 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### germany-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.015 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/germany-population-aging.md` |
| common | birth-rate | 0.0081 | derived | 式 | 「出生・死亡は2024 Destatis実績」 `:model/interpretation` |
| common | death-rate | 0.01206 | derived | 式 | 「出生・死亡は2024 Destatis実績」 `:model/interpretation` |
| common | e0 | 19.0 | measured (二次) | 一致 | 「rmx.news (Destatis引用の二次)」 `:model/observed-evidence :e2024 :source` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/germany-population-aging.md` |
| common | net-migration | 0.46 | derived | 一致 | 「純移民は残差」 `:model/interpretation` |
| common | p0 | 83.58 | measured (二次) | 一致 | 「Destatis (bundesschnitt引用)」 `:model/observed-evidence :p2024 :source` |
| low-migration | net-migration | 0.23 | assumed | なし | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | aging-coef | 0.02 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### grameen-repayment

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | disbursement | 2.4 | assumed | なし | 「年間実行額Dは感度仮定」 `:model/interpretation` |
| common | o0 | 1.42 | measured | 一致 | 「Grameen Annual Report 2025」 `:model/observed-evidence :outstanding-2025 :source` |
| common | r0 | 39.09848 | measured | 一致 | 「Grameen Monthly Report Dec'25」 `:model/observed-evidence :repaid-2025 :source` |
| common | recovery-rate | 0.9553 | measured | 一致 | 「回収率eは実測」 `:model/interpretation` |
| common | turnover | 1.725 | derived | 式 | 「回転率tは2025年12月フローに較正」 `:model/interpretation` |
| high-disburse | disbursement | 3.2 | assumed | なし | 「感度」 `:scenarios :high-disburse :label` |
| stress-recovery | recovery-rate | 0.9 | assumed | なし | 「感度」 `:scenarios :stress-recovery :label` |

### india-population-urbanization

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | p0 | 1450.936 | measured (二次) | 一致 | 「Worldometer 2024 (UN WPP 2024準拠)」 `:model/observed-evidence :p2024 :source` |
| common | u0 | 530.387 | measured (二次) | 一致 | 「36.6%」 `:model/observed-evidence :urban2024 :note` |
| common | urbanization-coef | 0.008 | assumed | なし | 「都市化係数は感度仮定」 `:model/interpretation` |
| baseline-srs-2024 | birth-rate | 0.0183 | measured | 一致 | 「出生・死亡はSRS 2024実測率」 `:model/interpretation` |
| baseline-srs-2024 | death-rate | 0.0064 | measured | 一致 | 「出生・死亡はSRS 2024実測率」 `:model/interpretation` |
| lower-fertility | birth-rate | 0.016 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| lower-fertility | death-rate | 0.0064 | measured | 一致 | 「出生・死亡はSRS 2024実測率」 `:model/interpretation` |
| faster-urbanization | birth-rate | 0.0183 | measured | 一致 | 「出生・死亡はSRS 2024実測率」 `:model/interpretation` |
| faster-urbanization | death-rate | 0.0064 | measured | 一致 | 「出生・死亡はSRS 2024実測率」 `:model/interpretation` |
| faster-urbanization | urbanization-coef | 0.012 | assumed | なし | 「感度」 `:scenarios :faster-urbanization :label` |

### indonesia-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.006 | unknown | なし | 記載なし |
| common | birth-rate | 0.0151 | derived | 式 | 「出生・死亡数は2024実績」 `:model/interpretation` |
| common | death-rate | 0.0063 | derived | 式 | 「出生・死亡数は2024実績」 `:model/interpretation` |
| common | e0 | 21.4 | derived | 一致 | 「7.5%相当。幅あり」 `:model/observed-evidence :e2024 :note` |
| common | elder-death-multiple | 3.0 | unknown | なし | 記載なし |
| common | net-migration | 0.0 | assumed | なし | 「純移民はゼロ仮定」 `:model/interpretation` |
| common | p0 | 284.97 | measured (二次) | 一致 | 「Dukcapil (Wikipedia引用)」 `:model/observed-evidence :p2024 :source` |
| lower-fertility | birth-rate | 0.0136 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.009 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### italy-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.016 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/italy-population-aging.md` |
| common | birth-rate | 0.00628 | derived | 式 | 「出生・死亡・総人口はISTAT 2024実績」 `:model/interpretation` |
| common | death-rate | 0.01105 | derived | 式 | 「出生・死亡・総人口はISTAT 2024実績」 `:model/interpretation` |
| common | e0 | 14.51 | derived | 一致 | 「24.62%相当。幅あり」 `:model/observed-evidence :e2024 :note` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/italy-population-aging.md` |
| common | net-migration | 0.244 | derived | 一致 | 「純移民は残差」 `:model/interpretation` |
| common | p0 | 58.93 | measured (二次) | 一致 | 「ISTAT (Reuters/ELFAC引用)」 `:model/observed-evidence :p2024 :source` |
| low-migration | net-migration | 0.122 | assumed | なし | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | aging-coef | 0.02 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### japan-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.017 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | birth-rate | 0.005543 | derived | 式 | 「出生・死亡は2024確定数」 `:model/interpretation` |
| common | death-rate | 0.012968 | derived | 式 | 「出生・死亡は2024確定数」 `:model/interpretation` |
| common | e0 | 36.253 | measured | 一致 | 「29.3%、同上」 `:model/observed-evidence :e2024 :note` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | net-migration | 0.37 | derived | 一致 | 「純移民は残差実測」 `:model/interpretation` |
| common | p0 | 123.802 | measured | 一致 | 「総務省統計局 人口推計2024年10月報」 `:model/observed-evidence :p2024 :source` |
| no-migration | net-migration | 0.0 | assumed | なし | 「感度」 `:scenarios :no-migration :label` |
| lower-fertility | birth-rate | 0.004434 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |

### korea-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.02 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | birth-rate | 0.00465 | derived | 式 | 「出生・死亡は2024実績」 `:model/interpretation` |
| common | death-rate | 0.00699 | derived | 式 | 「出生・死亡は2024実績」 `:model/interpretation` |
| common | e0 | 10.24 | measured | 一致 | 「20.0%」 `:model/observed-evidence :e2024 :note` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | net-migration | 0.09 | derived | 一致 | 「純移民は残差」 `:model/interpretation` |
| common | p0 | 51.22 | measured | 一致 | 「行政安全部」 `:model/observed-evidence :p2024 :source` |
| lower-fertility | birth-rate | 0.00418 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.025 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### kotoba-network-effect

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | component-scale | 1000 | unknown | なし | 記載なし |
| common | developer-market | 10000 | unknown | なし | 記載なし |
| common | initial-active-organizations | 5 | measured | 一致 | 「They combine dated observed starting stocks with named conservative/base/upside assumptions」 `README.md` |
| common | initial-independent-components | 0 | unknown | なし | 記載なし |
| common | initial-independent-developers | 0 | measured | 一致 | 「They combine dated observed starting stocks with named conservative/base/upside assumptions」 `README.md` |
| common | initial-independent-nodes | 0 | measured | 一致 | 「They combine dated observed starting stocks with named conservative/base/upside assumptions」 `README.md` |
| common | initial-independent-providers | 0 | measured | 一致 | 「They combine dated observed starting stocks with named conservative/base/upside assumptions」 `README.md` |
| common | initial-verified-receipts | 0 | measured | 一致 | 「They combine dated observed starting stocks with named conservative/base/upside assumptions」 `README.md` |
| common | node-market | 1000 | unknown | なし | 記載なし |
| common | node-scale | 100 | unknown | なし | 記載なし |
| common | operator-nodes | 10 | measured | 一致 | 「They combine dated observed starting stocks with named conservative/base/upside assumptions」 `README.md` |
| common | organization-market | 1000 | unknown | なし | 記載なし |
| common | owned-capability-providers | 57 | measured | 一致 | 「They combine dated observed starting stocks with named conservative/base/upside assumptions」 `README.md` |
| common | owned-reusable-components | 465 | measured | 一致 | 「They combine dated observed starting stocks with named conservative/base/upside assumptions」 `README.md` |
| common | provider-scale | 100 | unknown | なし | 記載なし |
| common | receipt-scale | 10000 | unknown | なし | 記載なし |
| conservative | complement-value-weight | 0.25 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | component-barrier-weight | 0.05 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | component-productivity | 0.1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | developer-network-coefficient | 0.01 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | entrant-cost-per-unit | 50000 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | entrant-replication-throughput | 50 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | external-developer-rate | 2 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | external-node-rate | 0.2 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | external-organization-rate | 0.5 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | fixed-technical-cost | 1000000 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | node-barrier-weight | 1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | node-demand-coefficient | 0.01 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | organization-barrier-weight | 2 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | provider-barrier-weight | 1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | provider-productivity | 0.05 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | receipt-barrier-weight | 5.0E-4 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | receipts-per-node | 100 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | receipts-per-organization | 12 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | stack-network-coefficient | 0.01 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| conservative | technical-base-units | 20 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | complement-value-weight | 0.5 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | component-barrier-weight | 0.1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | component-productivity | 0.25 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | developer-network-coefficient | 0.05 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | entrant-cost-per-unit | 100000 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | entrant-replication-throughput | 25 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | external-developer-rate | 5 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | external-node-rate | 0.5 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | external-organization-rate | 1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | fixed-technical-cost | 3000000 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | node-barrier-weight | 3 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | node-demand-coefficient | 0.05 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | organization-barrier-weight | 5 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | provider-barrier-weight | 1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | provider-productivity | 0.1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | receipt-barrier-weight | 0.001 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | receipts-per-node | 500 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | receipts-per-organization | 52 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | stack-network-coefficient | 0.03 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| base | technical-base-units | 50 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | complement-value-weight | 1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | component-barrier-weight | 0.2 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | component-productivity | 0.5 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | developer-network-coefficient | 0.1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | entrant-cost-per-unit | 200000 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | entrant-replication-throughput | 12 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | external-developer-rate | 10 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | external-node-rate | 1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | external-organization-rate | 2 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | fixed-technical-cost | 8000000 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | node-barrier-weight | 5 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | node-demand-coefficient | 0.1 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | organization-barrier-weight | 10 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | provider-barrier-weight | 2 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | provider-productivity | 0.2 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | receipt-barrier-weight | 0.002 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | receipts-per-node | 1000 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | receipts-per-organization | 100 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | stack-network-coefficient | 0.06 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |
| upside | technical-base-units | 100 | assumed | なし | 「named conservative/base/upside assumptions」 `README.md` |

### mexico-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.00452615 | derived | なし | 「高齢化係数は2010年と2020年の両国勢調査の差から中点法で導出した」 `:model/interpretation` |
| common | birth-rate | 0.01660303 | derived | 式 | 「出生率と死亡率は INEGI の2019年の登録数を起点の人口で割った値」 `:model/interpretation` |
| common | death-rate | 0.00593413 | derived | 式 | 「出生率と死亡率は INEGI の2019年の登録数を起点の人口で割った値」 `:model/interpretation` |
| common | e0 | 10.321914 | measured | 一致 | 「起点は INEGI の Censo 2020 (基準時刻 2020-03-15) の実測」 `:model/interpretation` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢死亡倍率 3.0 は Tier A/B 共通の仮定」 `examples/mexico-population-aging.md` |
| common | net-migration | -0.169627 | derived | 一致 | 「純移民は CONAPO の人口調整 (Conciliación Demográfica) の2019年の推計」 `:model/interpretation` |
| common | p0 | 126.014024 | measured | 一致 | 「起点は INEGI の Censo 2020 (基準時刻 2020-03-15) の実測」 `:model/interpretation` |
| no-migration | net-migration | 0.0 | assumed | なし | 「感度」 `:scenarios :no-migration :label` |
| lower-fertility | birth-rate | 0.01494273 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |

### netherlands-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.014 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/netherlands-population-aging.md` |
| common | birth-rate | 0.00914 | derived | 式 | 「出生・死亡・総人口はCBS 2024実績」 `:model/interpretation` |
| common | death-rate | 0.0095 | derived | 式 | 「出生・死亡・総人口はCBS 2024実績」 `:model/interpretation` |
| common | e0 | 3.79 | derived | 一致 | 「21%相当」 `:model/observed-evidence :e2024 :note` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/netherlands-population-aging.md` |
| common | net-migration | 0.1095 | derived | 一致 | 「純移民は残差」 `:model/interpretation` |
| common | p0 | 18.05 | measured | 一致 | 「CBS News 2025/05」 `:model/observed-evidence :p2024 :source` |
| low-migration | net-migration | 0.0548 | assumed | なし | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | aging-coef | 0.018 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### nigeria-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.002192767 | derived | なし | 「NPC 2021→2022 の65+変化から導出」 `examples/nigeria-population-aging.md` |
| common | birth-rate | 0.03608 | derived | 一致 | 「全て National Population Commission 2022年推計」 `:model/interpretation`<br>「NPC 2022 projection series (2006 census baseline)」 `:model/source :version` |
| common | death-rate | 0.011115 | derived | 一致 | 「全て National Population Commission 2022年推計」 `:model/interpretation`<br>「NPC 2022 projection series (2006 census baseline)」 `:model/source :version` |
| common | e0 | 6.152284 | derived | 一致 | 「全て National Population Commission 2022年推計」 `:model/interpretation`<br>「NPC 2022 projection series (2006 census baseline)」 `:model/source :version` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「感度仮定で実測ではない」 `:model/interpretation` |
| common | net-migration | 0.0 | assumed | なし | 「純移民は未公表のためゼロ仮定」 `:model/interpretation` |
| common | p0 | 216.783381 | derived | 一致 | 「全て National Population Commission 2022年推計」 `:model/interpretation`<br>「NPC 2022 projection series (2006 census baseline)」 `:model/source :version` |
| lower-fertility | birth-rate | 0.032472 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.00328915 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### okinawa-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | e0 | 349.8 | derived | 式 | 「二次引用のため水準は参考扱い」 `:model/observed-evidence :e-share-2024 :note` |
| common | elder-growth | 0.016 | measured (二次) | 一致 | 「自然・社会増減率と高齢者増加率は2024年実測」 `:model/interpretation` |
| common | natural-rate | -0.0023 | measured (二次) | 一致 | 「自然・社会増減率と高齢者増加率は2024年実測」 `:model/interpretation` |
| common | p0 | 1469.6 | measured | 一致 | 「沖縄県統計課 pop202402」 `:model/observed-evidence :p2024 :source` |
| common | social-rate | 0.0011 | measured (二次) | 一致 | 「自然・社会増減率と高齢者増加率は2024年実測」 `:model/interpretation` |
| no-inmigration | social-rate | 0.0 | assumed | なし | 「感度」 `:scenarios :no-inmigration :label` |
| slower-aging | elder-growth | 0.008 | assumed | なし | 「感度」 `:scenarios :slower-aging :label` |

### pakistan-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.0013875793 | derived | なし | 「高齢化係数は2017-2023中点法」 `:scenarios :baseline-2023-rates :label` |
| common | birth-rate | 0.027 | measured | 一致 | 「出生・死亡率はPBSの域内人口動態調査 PDS-2020」 `:model/interpretation` |
| common | death-rate | 0.0067 | measured | 一致 | 「出生・死亡率はPBSの域内人口動態調査 PDS-2020」 `:model/interpretation` |
| common | e0 | 8.531184 | measured | 一致 | 「PBS 第6回国勢調査2017 Table 5 と第7回国勢調査2023 Table 5」 `:model/interpretation` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「感度仮定で実測ではない」 `:model/interpretation` |
| common | net-migration | -1.619557 | derived | 一致 | 「derived・別系列 (WPP推計、PBS実測ではない)」 `:model/observed-evidence :net-migration-wpp-2023 :note` |
| common | p0 | 240.458089 | measured | 一致 | 「PBS 第6回国勢調査2017 Table 5 と第7回国勢調査2023 Table 5」 `:model/interpretation` |
| no-migration | net-migration | 0.0 | assumed | 一致 | 「0.0は仮定」 `:scenarios :no-migration :label` |
| lower-fertility | birth-rate | 0.0243 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.002081369 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### russia-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.01086981 | derived | なし | 「高齢化係数は国連の推計の2013年と2023年の差から中点法で導出した」 `:model/interpretation` |
| common | birth-rate | 0.00891916 | derived | 式 | 「出生率と死亡率は国連の推計による2023年の件数を起点の人口で割った値」 `:model/interpretation` |
| common | death-rate | 0.01234083 | derived | 式 | 「出生率と死亡率は国連の推計による2023年の件数を起点の人口で割った値」 `:model/interpretation` |
| common | e0 | 24.149875 | derived | 一致 | 「起点は国連の推計による2023年7月1日の人口」 `:model/interpretation` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢死亡倍率 3.0 は Tier A/B 共通の仮定」 `examples/russia-population-aging.md` |
| common | net-migration | 0.027807 | derived | 一致 | 「純移民は国連の推計の2023年の値」 `:model/interpretation` |
| common | p0 | 145.4405 | derived | 一致 | 「起点は国連の推計による2023年7月1日の人口」 `:model/interpretation` |
| no-migration | net-migration | 0.0 | assumed | なし | 「感度」 `:scenarios :no-migration :label` |
| lower-fertility | birth-rate | 0.00802724 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |

### singapore-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.01 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/singapore-population-aging.md` |
| common | birth-rate | 0.00737 | derived | 式 | 「出生・死亡率は2024実測」 `:model/interpretation` |
| common | death-rate | 0.006 | measured | 一致 | 「出生・死亡率は2024実測」 `:model/interpretation` |
| common | e0 | 752.6 | assumed | 一致 | 「母集団の定義は表記上曖昧のため仮定扱い」 `:model/observed-evidence :e2024 :note` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/singapore-population-aging.md` |
| common | net-migration | 18.0 | derived | 一致 | 「純移民は残差」 `:model/interpretation` |
| common | p0 | 4180.9 | measured | 一致 | 「MOH/SingStat」 `:model/observed-evidence :p2024 :source` |
| lower-fertility | birth-rate | 0.00663 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.014 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### spain-rent-burden

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | b0 | 16.7 | measured | 一致 | 「負担率起点はEurostat実測」 `:model/interpretation` |
| common | coupling | 0.5 | assumed | なし | 「賃金上昇率と結合係数は感度仮定」 `:model/interpretation` |
| common | r0 | 100.0 | assumed | 一致 | 「定義」 `:model/observed-evidence :rent-index2024 :source` |
| common | wage-growth | 0.035 | assumed | なし | 「賃金上昇率と結合係数は感度仮定」 `:model/interpretation` |
| idealista-pace | rent-growth | 0.115 | measured (二次) | 一致 | 「家賃上昇率はIdealista・Fotocasa 2024実績」 `:model/interpretation` |
| fotocasa-pace | rent-growth | 0.14 | measured (二次) | 一致 | 「家賃上昇率はIdealista・Fotocasa 2024実績」 `:model/interpretation` |
| cooling | rent-growth | 0.05 | assumed | なし | 「感度」 `:scenarios :cooling :label` |

### sweden-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.015 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | birth-rate | 0.0093 | derived | 式 | 「出生98,500・死亡91,300・純移入29,700はSCB 2024実績」 `:model/interpretation` |
| common | death-rate | 0.00862 | derived | 式 | 「出生98,500・死亡91,300・純移入29,700はSCB 2024実績」 `:model/interpretation` |
| common | e0 | 2.18 | derived | 一致 | 「20.6%相当。幅あり」 `:model/observed-evidence :e2024 :note` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | net-migration | 0.0297 | derived | 一致 | 「純移民は実測残差」 `:model/interpretation` |
| common | p0 | 10.5877 | measured | 一致 | 「SCB」 `:model/observed-evidence :p2024 :source` |
| low-migration | net-migration | 0.0149 | assumed | なし | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | aging-coef | 0.019 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### taiwan-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.015 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | birth-rate | 0.00576 | derived | 式 | 「出生・死亡・高齢割合は内政部実測」 `:model/interpretation` |
| common | death-rate | 0.00864 | derived | 式 | 「出生・死亡・高齢割合は内政部実測」 `:model/interpretation` |
| common | e0 | 4.45 | measured | 一致 | 「出生・死亡・高齢割合は内政部実測」 `:model/interpretation` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | net-migration | -0.036 | derived | 一致 | 「純移民は残差」 `:model/interpretation` |
| common | p0 | 23.4 | derived | 一致 | 「15-64歳69.22%から逆算」 `:model/observed-evidence :p2024 :note` |
| lower-fertility | birth-rate | 0.00518 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.02 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### thailand-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.008 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/thailand-population-aging.md` |
| common | birth-rate | 0.00701 | derived | 式 | 「出生・死亡は2024登録実績」 `:model/interpretation` |
| common | death-rate | 0.00867 | derived | 式 | 「出生・死亡は2024登録実績」 `:model/interpretation` |
| common | e0 | 7.94 | measured (二次) | 一致 | 「Wikipedia編纂値(二次)。一次の直接確認は未」 `:model/observed-evidence :e2024 :source` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/thailand-population-aging.md` |
| common | net-migration | 0.0 | assumed | なし | 「純移民はゼロ仮定」 `:model/interpretation` |
| common | p0 | 65.95 | measured (二次) | 一致 | 「DOPA登録人口(二次引用)」 `:model/observed-evidence :p2024 :source` |
| lower-fertility | birth-rate | 0.00631 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.012 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### uk-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.015 | assumed | なし | 「高齢化係数は仮定」 `:model/interpretation` |
| common | birth-rate | 0.00923 | derived | 式 | 「出生・死亡・純移民はONS 2024基盤の10年見通し」 `:model/interpretation` |
| common | death-rate | 0.00988 | derived | 式 | 「出生・死亡・純移民はONS 2024基盤の10年見通し」 `:model/interpretation` |
| common | e0 | 13.1 | derived | 式 | 「ONS最新。二次」 `:model/observed-evidence :e-share-2024 :note` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `examples/uk-population-aging.md` |
| common | net-migration | 0.22 | derived | 式 | 「出生・死亡・純移民はONS 2024基盤の10年見通し」 `:model/interpretation` |
| common | p0 | 69.3 | measured | 一致 | 「2024年半ば: 総人口 69.3M」 `examples/uk-population-aging.md` |
| low-migration | net-migration | 0.11 | assumed | なし | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | aging-coef | 0.019 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### us-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | birth-rate | 0.01067 | derived | 式 | 「出生・死亡・純移民は2024実測」 `:model/interpretation` |
| common | death-rate | 0.00912 | derived | 式 | 「出生・死亡・純移民は2024実測」 `:model/interpretation` |
| common | e0 | 61.2 | measured | 一致 | 「18.0%、前年比+3.1%」 `:model/observed-evidence :e2024 :note` |
| common | elder-growth | 0.031 | measured | 一致 | 「高齢者増加率はCensus実測」 `:model/interpretation`<br>「18.0%、前年比+3.1%」 `:model/observed-evidence :e2024 :note` |
| common | net-migration | 2.73 | measured (二次) | 一致 | 「出生・死亡・純移民は2024実測」 `:model/interpretation` |
| common | p0 | 340.1 | measured | 一致 | 「Census Vintage 2024」 `:model/observed-evidence :p2024 :source` |
| low-migration | net-migration | 1.26 | assumed | 一致 | 「感度」 `:scenarios :low-migration :label` |
| faster-aging | elder-growth | 0.04 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |

### vietnam-population-aging

| 範囲 | パラメータ | 値 | 状態 | 照合 | 根拠 |
|---|---|---|---|---|---|
| common | aging-coef | 0.006 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | birth-rate | 0.0135 | measured | 一致 | 「出生・死亡率はGSO 2024中間国勢調査実測」 `:model/interpretation` |
| common | death-rate | 0.0056 | measured | 一致 | 「出生・死亡率はGSO 2024中間国勢調査実測」 `:model/interpretation` |
| common | e0 | 9.6 | derived | 一致 | 「9.5%相当。幅±1.0で照合」 `:model/observed-evidence :e2024 :note` |
| common | elder-death-multiple | 3.0 | assumed | なし | 「高齢化係数と高齢死亡倍率は感度仮定」 `:model/interpretation` |
| common | net-migration | -0.16 | derived | 一致 | 「純移民は残差」 `:model/interpretation` |
| common | p0 | 101.1 | measured | 一致 | 「2024年4月1日中間国勢調査」 `:model/observed-evidence :p2024 :note` |
| lower-fertility | birth-rate | 0.0122 | assumed | なし | 「感度」 `:scenarios :lower-fertility :label` |
| faster-aging | aging-coef | 0.009 | assumed | なし | 「感度」 `:scenarios :faster-aging :label` |
