# ロシアの人口・高齢化 — 最小2ストックモデル (AWAI-3362)

分類: シナリオであって予測ではない。総人口 P と 65歳以上 E の2つだけを扱う。
国の順位や評価には使わない。

**数はすべて国連の推計 (UN WPP 2024) で、実測ではない。**
ロシア連邦統計局 (Rosstat) のサイトは読めなかった (下の「読めなかったもの」)。

## 領域の定義

WPP 2024 の Russian Federation (LocID 643) を使う。WPP の場所の一覧では、
Ukraine に注15「Including Crimea.」が付き、クリミアはウクライナに数えられている。
この人口にクリミアは入らない。ロシアの行に注はない。ほかの占領地については一覧に注がなく、
国連がどう数えたかを個別には確かめていない。

## 起点と率

| 項目 | 値 | 種類 |
|---|---|---|
| 総人口 (2023-07-01) | 145,440,500人 | 国連の推計 |
| 65歳以上 (同) | 24,149,875人 (16.60%) | 国連の推計 (8階級の和) |
| 総人口 (2013-07-01) | 144,604,098人 | 国連の推計 |
| 65歳以上 (同) | 18,630,480人 | 国連の推計 (8階級の和) |
| 出生 (2023年) | 1,297,207 (8.92‰) | 国連の推計 |
| 死亡 (2023年) | 1,794,857 (12.34‰) | 国連の推計 |
| 純移民 (2023年) | +27,807人 | 国連の推計 |
| 高齢化係数 | 0.01086981 | 2013年と2023年の推計の差から計算 |
| 高齢死亡倍率 | 3.0 | 仮定 (Tier A/B 共通) |

URL、読んだ日時、SHA-256 は `russia-population-aging-scenarios.edn` の `:model/source-pins` にある。

- 2023年は WPP 2024 が「推計」とする最後の年。2024年以降は WPP でも見通しなので使わない。
- WPP の方法論報告は、2022-2023年の戦死者の推計を死亡に入れたと書いている。
- 純移民は年による差が大きい: 2022年 +765,629人、2023年 +27,807人、2013-2022年の平均 +387,389人。

## 読めなかったもの (2026-12-24T23:03Z ごろ)

| アドレス | 答え |
|---|---|
| rosstat.gov.ru | 証明書を検証できない (self signed certificate in certificate chain)。検証は切っていない |
| eng.rosstat.gov.ru、showdata.gks.ru、www.gks.ru | 接続が時間切れ |
| fedstat.ru | HTTP 403 |

このため Rosstat の2021年国勢調査、出生・死亡の表、移動の表は `:unmeasured`。

公開が止まった統計: 月次の出生・死亡・移動・総人口は、2025年7月初めに出た月次報告から載っていない。
地域別の出生・死亡はそれより前、2025年のうちに止まった。
これは報道 (The Moscow Times 2025-07-07) による二次資料で、Rosstat の発表では確かめていない。
その後に公開が再開したかも確かめていない。

## 構造

```
P' = (b - d) * P + M
E' = a * (P - E) - m * d * E
a  = (ΔE/年 + m*d*E中) / (P中 - E中)
```

期間は 2013-07-01 から 2023-07-01 の10年。E に移民は入れない。
高齢死亡倍率 3.0 は Tier A/B 共通の仮定。ロシアの65歳以上の死亡数は取っていないので、確かめていない。

## 計算結果 (単位は百万人、10年後 = 2033年7月)

| シナリオ | 総人口 | 65歳以上 | 65歳以上の割合 |
|---|---|---|---|
| 2023年の率を固定 | 140.821 | 27.309 | 19.4% |
| 純移民ゼロ | 140.548 | 27.296 | 19.4% |
| 出生率1割減 | 139.572 | 27.250 | 19.5% |

純移民を2013-2022年の平均 (+387,389人) に置き換えると、総人口は 144.356、65歳以上は 27.474 になる。
この差は3つのシナリオの間の差より大きい。公開した結果には入れていない。

## 測っていないもの・限界

- `:unmeasured`: Rosstat の2021年国勢調査、出生・死亡、移動、65歳以上の死亡数、65歳以上だけの純移民。
- 高齢化係数は一定とした。年齢構成の波 (出生の少なかった世代など) は2ストックでは表せない。

## 再現 (2026-12-25、macOS arm64、CI ではない)

```
grep -c -e ':birth-rate 0.00891916' -e ':death-rate 0.01234083' \
     -e ':aging-coef 0.01086981' -e ':p0 145.4405' -e ':e0 24.149875' \
     -e ':net-migration 0.027807' \
     examples/russia-population-aging-scenarios.edn     # 3 行
bb oracle/russia_population_oracle_run.cljc > bb.edn
basilisp run oracle/russia_population_oracle_run.cljc > basilisp.edn
cmp bb.edn basilisp.edn
```

- 版: babashka 1.12.218、Basilisp 0.5.1 (Python 3.15.0)。
- 入力: `examples/russia-population-aging-scenarios.edn` と同じ定数 (oracle の中に持つ)。
- 出力: 2つはバイト単位で同じ。SHA-256
  `5bdca25d28cd038dc68ef99f41b394a791724b6a7412d508a8c38ae8f56805bb`。
  これが `examples/generated/russia-population-aging-results.edn`。

## 検証

```
bb test/russia_check.cljc
bb test/examples_edn_check.cljc
bb test/tier_b_check.cljc
```

2026-12-25 の結果: russia_check は `TOTAL 19 checks, 0 failures`、
examples_edn_check は `66 EDN files, 0 failures` と
`parameter status: 31 files, 371 parameters, 67 stocks, 9 negative controls, 0 failures`、
tier_b_check は `12 PASS 0 FAIL 12 total` (対応国 25)。

入力を1つ壊すと検査は落ちる。`:e0 24.149875` を `:e0 25.149875` に変えた写しでは:

```
FAIL	e0-from-raw	e0 25.149875 = 24149875 / 1e6
FAIL	same-as-tier-b-inputs	P, 65+ and net migration equal the WPP 2024 values already in the repository: 145.4405 24.149874999999998 0.027807
FAIL	results-reproduced	3 scenarios x 4 checkpoints
TOTAL	19 checks, 3 failures
(russia_check、終了コード 1)
FAIL docs/parameter-status.md is out of date; regenerate it with --table
(examples_edn_check、終了コード 1)
```
