# 政治データの保存: 場所・形式・権限・重複の規則（AWAI-2843、親 AWAI-2838）

2026-12-25 時点のコードを読んで書いた。実行はしていない。読んだ版は
`cloud-itonami/itonami` `3d07f388` と `network-awai/app-itonami-yataverse` `6cc673c`。

**いま、政治データは 1 件も保存されていない。** 政治データの collector も `/politics/…` という保存先も、コードにはない。
この文書は、いま動いている公的データの保存の仕組みを書き、政治データを入れるときに同じ規則を使うことを決める。
2026-11-13 の配置案と違う所は、コードを正とする。

保存先は Backblaze B2 だけ。R2 は使わない。個人データは入れない。

## 保存する場所

パスではなく、中身から計算した CID で置く。

| もの | 場所 |
| --- | --- |
| 取得したままのファイル（raw） | `https://yataverse.com/ipfs/<cid>`。B2 の object key は `ipld/<cid>` |
| 表にした記録 | 同じ場所の snapshot。`registry`、`facts`、`quads`、`joins`、`root` の 5 つの DAG-CBOR block |
| 検索 | `POST /ontology/sql` に snapshot の root CID を渡す。型は `PayloadArchiveRecord` |

国・出典・日付は、パスではなく記録の項目（`entityId`、`sourceId`、`sourceUrl` など）に入る。

実装: [`scripts/ingest-payload-b2.mts`](https://github.com/cloud-itonami/itonami/blob/3d07f3889fdf186a45639823b07ecfe724e860ea/scripts/ingest-payload-b2.mts)、
[`src/lib/payload-retention.ts`](https://github.com/cloud-itonami/itonami/blob/3d07f3889fdf186a45639823b07ecfe724e860ea/src/lib/payload-retention.ts)、
[`src/lib/payload-batch.ts`](https://github.com/cloud-itonami/itonami/blob/3d07f3889fdf186a45639823b07ecfe724e860ea/src/lib/payload-batch.ts)。

## 形式

- 受け取るのは JSON、HTML、テキスト、PDF、JPEG など、中身から種類を確かめたもの。元のバイト列をそのまま残す。
- 記録に入れる本文は 65,536 バイトまで。それより長い分は切り、全体は raw の CID で読む。
- 大きさの上限は 2 つあり、値が違う。module は 64 MiB、書き込み先の gateway は 1 block 16 MiB。
  実際に置けるのは小さい方なので、**16 MiB まで**と考える。
- 小さい記録が多いときは、15.5 MiB 以下の Zstandard 圧縮 CARv2 にまとめる経路がある（`scripts/lib/kiban-yataverse-b2.mts`）。

## 入れてよいかの判定

次のどれかに当たれば、本文は 0 バイトのまま「held」になり、書き込まれない。

- ライセンスが許可リストにない、または不明
- `licenseVerified` か `commercialOk` が `true` と明示されていない
- 非営利（NC）か改変禁止（ND）
- URL が HTTPS でない、または内部のアドレス

AWAI-2839 の出典の一覧に当てはめた場合:

| 出典 | 一覧での条件 | いまのコードで |
| --- | --- | --- |
| Wikidata | CC0 | 許可リストにある |
| 日本 e-Gov | 公共データ利用規約（PDL1.0） | 許可リストにある |
| 英国議会 | Open Parliament Licence v3.0 | リストに**ない**ので held。OGL v3.0 とは別のライセンスで、足すには確認と変更が要る |
| 国会会議録 | 発言の再配布は不可 | 入れない |
| 韓国、台湾、米国の利用規約、EU のポータル | 未確認 | 入れない |

許可リストにあることは、ライセンスを確かめたことにはならない。出典ごとに原文を読み、`licenseVerified` を付ける。

## 権限

- **書く**: 書き込み用の token などの認証が要る（方式は yataverse の README）。資格情報は host で読み、記録にも log にも残さない。
- **読む**: `/ipfs/<cid>` は**公開**で、CID を知っていれば誰でも読める。例外は、止めた CID の一覧 `READ_DENY_CIDS`（451 を返す）だけ。
- 記録ごとに読む人を分ける仕組みは、この経路にはない。したがって、
  **再配布できない資料やライセンス未確認の資料は、印を付けて置くのではなく、最初から書き込まない。**

## 重複の規則

1. 重複の判定は `entityId|payloadCid` で行う。
2. 同じ `entityId` で同じ中身なら、2 回目は飛ばす。何度実行しても結果は同じ。
3. 同じ `entityId` で中身が違えば、別の版として両方残す。上書きしない。
4. 別の collector が同じ中身を持ってきても、CID が同じなので B2 の object は 1 つになる。
5. 書き込みは 200、201、409（すでにある）を成功とし、そのあと HEAD、GET で読み戻して、バイト列と CID が一致することを確かめる。
6. どこまで取ったかの cursor は前にだけ進む。

政治データの `entityId` は、既存の形（`kanpo:jp:egov:<lawId>` など）に合わせて `seiji:<国>:<出典>:<出典の記録 ID>` とする。
**この形は提案で、コードにはまだない。** 取得日は入れない。入れると、同じ記録が毎日別の物になり、規則 2 が働かない。

## 個人データ

- コードは `contactPoint`、`email`、`telephone`、`phone`、`faxNumber` の項目を落とす。残った文に e-mail か電話番号の形があれば held にする。
- **人の名前は見つけられない。** 名前が入る資料は、コードの検査を通ってしまう。
- そのため、政治家の一覧、発言者つきの会議録、個人の寄付は、いまは入れない。最初は、個人名のない法案の状態や選挙の集計から始める。

## 2026-11-13 の配置案との違い

| 配置案 | コード |
| --- | --- |
| `/politics/{raw,normalized}/{国}/{出典}/{日付}/` | パスはない。CID と記録の項目 |
| 正準キー（URL、発行者、取得日、記録 ID） | `entityId` と `payloadCid` |
| Prolly Tree の順序キーで範囲検索 | この経路では使わない。snapshot への SQL |
| ライセンス未確認は再配布不可の印を付けて置く。読む権限で止める | 書き込まない。読む側に権限の検査がない |
| 同じキーは同じ CID、違う中身は別版 | 同じ（規則 2 と 3） |

## 残っていること

- 政治データの出典は、いまの 6 つの出典（米官報、メトロポリタン美術館、英・EU・世界銀行の調達、日本の法令）に入っていない。collector は別の作業になる。
- 16 MiB と 64 MiB の食い違いは itonami 側で直す。
- **人が決めること**: 名前のある政治家のデータを保存するかどうか、保存するなら、どの項目を、いつまで置くか。
