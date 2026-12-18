---
title: "NBA Games"
description: "NBA.com 公式ボックススコアとプレイバイプレイ（試合経過）アノテーションを紐づけた、検証済み YouTube フル試合 189 試合分の NBA 動画メタデータセット。長尺動画およびマルチモーダルスポーツ研究に活用できます。"
pubDate: 2026-05-19
platform: "Hugging Face"
tags: ["データセット", "NBA", "スポーツ", "長尺動画理解", "マルチモーダル", "コンピュータビジョン"]
image: /assets/collections/nba_games/nba.jpeg
githubUrl: "https://github.com/choucisan/nba_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/NBA_Games"
---

# NBA Games：フル試合バスケットボール動画データセット

**NBA Games** は、長尺バスケットボール動画の理解に向けたオープンソースデータセットです。YouTube 上の**検証済み NBA フル試合 189 試合**を収録し、NBA.com 公式のボックススコアおよび取得可能な公式プレイバイプレイ（play-by-play）イベントアノテーションを紐づけています。

動画ファイル自体を再配布する代わりに、本データセットは YouTube の動画 ID と URL を提供します。これによりユーザーは、利用目的、著作権上の制約、YouTube 利用規約、および所属機関の研究ポリシーが許可する範囲で動画を独自にダウンロードできます。長尺のスポーツ中継、公式統計、イベント単位の試合アノテーションを構造的に結びつける架け橋として機能します。

## NBA Games を作成した理由

スポーツのフル試合動画は、長尺でイベント密度が高く、時間構造を持ち、さらに外部統計と密接に結びついているため、研究対象として極めて挑戦的です。1 試合の NBA は 2 時間以上に及ぶこともあり、何百回ものシュート、ファウル、リバウンド、ターンオーバー、選手交代、スコア変動、戦術変更が含まれます。

NBA Games はこの課題を整理し、収録されたすべての動画が公式の試合データと照合・紐づけられた検証済みデータセットとして提供します。バスケットボール中継には以下のような豊かなマルチモーダル信号が自然に含まれているため、この設定は研究に非常に有用です。

- 連続的な時間文脈を持つ長尺動画；
- イベント系列に対する公式プレイバイプレイ記述；
- 選手・チーム単位のボックススコア統計；
- スコア推移、延長戦（オーバータイム）、流れの変化、クラッチタイムの攻防；
- NBA.com 公式メタデータに紐づいたチームおよび選手 ID；
- オリジナル中継を特定・取得するための YouTube メタデータ。

フル試合動画と公式の構造化アノテーションを接続することで、NBA Games は長尺動画推論、スポーツアナリティクス、マルチモーダル検索、時系列予測、動画質問応答といった研究を支援します。

## データセット概要

NBA Games は、トップレベルの `nba_games.jsonl` ファイルと、検証済み試合ごとのフォルダで構成されています。各試合フォルダには、公式統計、プレイバイプレイアノテーション、紐づけメタデータに加え、ユーザーが独自にダウンロードした動画ファイルを配置できる空の `video/` ディレクトリが含まれます。

### 主な統計

| 項目 | 値 |
| --- | --- |
| 検証済み試合数 | 189 |
| データセット総再生時間 | 約 347 時間 / 1,249,758 秒 |
| 生プレイリストのエントリ数 | 595 |
| NBA.com 照合前の有効フル試合候補数 | 217 |
| 空でないプレイバイプレイを持つ試合数 | 166 |
| プレイバイプレイが空の過去試合数 | 23 |
| ボックススコア総行数 | 5,194 |
| プレイバイプレイ総行数 | 81,355 |
| 動画配布形式 | 動画ファイル本体は含まず、YouTube ID および URL を提供 |

### `nba_games.jsonl`

`nba_games.jsonl` の各行は、収録された 1 件の YouTube 試合を表します。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `id` | string | YouTube 動画 ID |
| `url` | string | YouTube 視聴 URL |
| `title` | string | `Team A vs. Team B` 形式に整形された対戦カード名 |
| `date` | string | 検証済みの試合日（`YYYY-MM-DD` 形式） |
| `duration` | integer | YouTube 動画の長さ（秒） |
| `description` | string | YouTube 概要欄テキスト（取得できない場合はタイトルで代替） |

代表的なメタデータエントリの例は以下の通りです。

```json
{
  "id": "I33o9UnUe1A",
  "url": "https://www.youtube.com/watch?v=I33o9UnUe1A",
  "title": "Golden State Warriors vs. Oklahoma City Thunder",
  "date": "2016-02-27",
  "duration": 7357,
  "description": "Steph Curry knocks down 12 threes, including the deep game-winner..."
}
```

## データセット構成

検証済みの各試合は `games/` 配下に整理されています。フォルダ名には、照合後の NBA.com 公式アウェイ／ホーム順を採用しています。

```text
NBA_Games/
├── nba_games.jsonl
├── games/
│   ├── 2016-02-27-gsw-vs-okc/
│   │   ├── video/
│   │   ├── box-score.jsonl
│   │   ├── play-by-play.jsonl
│   │   └── metadata.json
│   ├── 2011-04-26-noh-vs-lal/
│   │   ├── video/
│   │   ├── box-score.jsonl
│   │   ├── play-by-play.jsonl
│   │   └── metadata.json
│   └── ...
```

フォルダの命名規則は以下の通りです。

```text
YYYY-MM-DD-away-vs-home
```

例：

```text
2016-02-27-gsw-vs-okc
```

`video/` ディレクトリは意図的に空のままにしています。動画のダウンロードおよび保存が許可される用途であれば、ローカルに取得した試合動画をこの中に配置できます。

## ボックススコア・アノテーション

各 `box-score.jsonl` ファイルには、1 試合分の NBA.com 公式ボックススコア情報が格納されています。JSON Lines 形式のため、ファイル全体をメモリに読み込まずに行単位でストリーム処理できます。

行には主に 2 つのタイプがあります。

| 行タイプ | 説明 |
| --- | --- |
| `team` | チーム単位の最終スコア、ピリオド別スコア、合計統計 |
| `player` | 選手 ID、所属チーム紐づけ、出場ステータス／コメント、個人統計 |

共通フィールドには、公式試合リンク、YouTube リンク、試合日、NBA 試合 ID、チーム識別子、最終スコア、ピリオド情報、`statistics` オブジェクトが含まれます。選手行にはさらに、取得可能な場合に `person_id`、`first_name`、`family_name`、`player_slug`、`position`、`jersey_num`、`comment` などが含まれます。

代表的なチーム行の例は以下の通りです。

```json
{
  "source": "nba.com",
  "nba_game_url": "https://www.nba.com/game/gsw-vs-okc-0021500874",
  "youtube_id": "I33o9UnUe1A",
  "game_date": "2016-02-27",
  "row_type": "team",
  "game_id": "0021500874",
  "side": "away",
  "team_tricode": "GSW",
  "score": 121,
  "periods": [
    {"period": 1, "periodType": "REGULAR", "score": 20},
    {"period": 5, "periodType": "OVERTIME", "score": 18}
  ],
  "statistics": {
    "fieldGoalsMade": 45,
    "threePointersMade": 14,
    "reboundsTotal": 32,
    "assists": 25,
    "points": 121
  }
}
```

## プレイバイプレイ・アノテーション

各 `play-by-play.jsonl` ファイルには、1 試合分の NBA.com 公式アクション単位イベントアノテーションが格納されています。各行が試合時間の順に並んだ 1 つのイベントを表します。

主なフィールドは以下の通りです。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `game_id` | string | 公式 NBA 試合 ID |
| `nba_game_url` | string | 公式 NBA.com 試合 URL |
| `youtube_id` | string | 紐づけられた YouTube 動画 ID |
| `game_date` | string | 試合日 |
| `actionNumber` | integer | NBA.com のアクション連番 |
| `period` | integer | クォーターまたは延長戦ピリオド番号 |
| `clock` | string | 試合残り時間（例：`PT11M50.00S`） |
| `teamTricode` | string | アクションに関連するチーム略称 |
| `personId` | integer | アクションに関連する選手 ID |
| `playerName` | string | 選手の表示名 |
| `description` | string | 人間が読めるプレー記述 |
| `actionType` | string | `Foul`、`Jump Ball`、`Made Shot` などのイベント種別 |
| `scoreHome` | string | アクション後のホームスコア |
| `scoreAway` | string | アクション後のアウェイスコア |

代表的なプレイバイプレイ行の例は以下の通りです。

```json
{
  "source": "nba.com",
  "game_id": "0021500874",
  "nba_game_url": "https://www.nba.com/game/gsw-vs-okc-0021500874",
  "youtube_id": "I33o9UnUe1A",
  "game_date": "2016-02-27",
  "actionNumber": 2,
  "clock": "PT11M50.00S",
  "period": 1,
  "teamTricode": "GSW",
  "personId": 201939,
  "playerName": "Curry",
  "description": "Curry P.FOUL (P1.T1) (S.Foster)",
  "actionType": "Foul",
  "subType": "Personal",
  "scoreHome": "0",
  "scoreAway": "0"
}
```

## 構築パイプライン

本データセットは、ソースの追跡可能性と試合単位の正確性を重視した多段階のクレンジング・検証プロセスによって構築されています。

### 1. プレイリスト抽出

歴史的な名試合を集めた定番の YouTube NBA フル試合プレイリスト `PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY` を起点に、動画 ID、URL、タイトル、概要、再生時間、公開日、チャンネルメタデータを抽出します。

### 2. 有効動画のフィルタリング

生クロールでは利用可能なメタデータを持たないプレースホルダー行を含め 595 件のプレイリストエントリが得られます。実際のタイトルと再生時間を持つエントリを残し、217 件の有効なフル試合候補を抽出します。

### 3. メタデータ正規化

各タイトルを `Golden State Warriors vs. Oklahoma City Thunder` のような標準的な対戦カード形式に整形します。日付はタイトルや概要欄から解析し、欠損または曖昧な項目については LLM 支援による推定と人手検証を組み合わせて補完しています。

### 4. 公式試合の特定

各候補について NBA.com の日付別ページを照会し、整形した対戦カードをその日の公式試合一覧と照合します。この工程により、YouTube 動画と公式 NBA 試合 ID が紐づけられます。

### 5. 歴史的チーム名の正規化

`PHL/PHI`、`SAN/SAS`、`NJN/BKN`、`NOH/NOP/CHA`、`SEA/OKC` のような過去のチーム略称・フランチャイズ名や、`EST/WST`、`LBN/GNS` などのオールスター略称も正規化しています。

### 6. 公式データのクロール

一致が確認された試合について、NBA.com の試合ページに埋め込まれた構造化データ（公式ボックススコアおよび取得可能なプレイバイプレイ）をダウンロードします。

### 7. 最終フィルタリング

日付と対戦カードを NBA.com と確度高く照合できなかった候補を除外し、最終リリースとして 189 件の検証済み試合を収録しています。

## ハイライト

- **検証済みの紐づけ：** YouTube フル試合の参照情報を NBA.com 公式試合ページと照合済み。
- **長尺動画スケール：** 合計約 347 時間分のバスケットボール動画メタデータをカバー。
- **構造化された統計：** 収録されたすべての試合に、チームおよび選手の公式ボックススコア行を付与。
- **イベント単位アノテーション：** 166 試合に空でないプレイバイプレイイベント系列を収録。
- **著作権配慮設計：** 動画ファイル本体は再配布せず、ID と URL のみを提供。
- **研究にすぐ使える形式：** JSONL 形式により、ストリーミング読み込み、フィルタリング、動画ファイルとの結合が容易。

## クイックスタート

基本的な依存パッケージをインストールします。

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

Hugging Face からトップレベルのメタデータを直接読み込みます。

```python
from datasets import load_dataset

repo_id = "choucsan/NBA_Games"
dataset = load_dataset(repo_id, data_files="nba_games.jsonl")
games = dataset["train"]

print(games[0])
```

`huggingface_hub` を使ってメタデータファイルをダウンロードすることもできます。

```python
from huggingface_hub import hf_hub_download
import json

repo_id = "choucsan/NBA_Games"
path = hf_hub_download(
    repo_id=repo_id,
    filename="nba_games.jsonl",
    repo_type="dataset",
)

with open(path, "r", encoding="utf-8") as f:
    games = [json.loads(line) for line in f]

print(f"Loaded {len(games)} games")
```

特定の試合のボックススコアおよびプレイバイプレイファイルを読み込みます。

```python
from huggingface_hub import hf_hub_download
import json

repo_id = "choucsan/NBA_Games"
game_dir = "games/2016-02-27-gsw-vs-okc"

box_path = hf_hub_download(repo_id, f"{game_dir}/box-score.jsonl", repo_type="dataset")
pbp_path = hf_hub_download(repo_id, f"{game_dir}/play-by-play.jsonl", repo_type="dataset")

with open(box_path, "r", encoding="utf-8") as f:
    box_score = [json.loads(line) for line in f]

with open(pbp_path, "r", encoding="utf-8") as f:
    play_by_play = [json.loads(line) for line in f]

print(len(box_score), len(play_by_play))
```

許可された範囲で YouTube 動画を独自にダウンロードする例：

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2016-02-27-gsw-vs-okc/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=I33o9UnUe1A"
```

動画のダウンロードおよび利用にあたっては、YouTube の利用規約、著作権法規、および所属機関の研究ポリシーを必ず遵守してください。

## 応用例

NBA Games は多様な研究・開発分野で活用できます。

| 応用分野 | NBA Games の活用方法 |
| --- | --- |
| 長尺動画理解 | 1.5〜2.5 時間に及ぶバスケットボール中継での時間的推論を支援 |
| イベント位置特定 | 疎なテキストクエリをプレイバイプレイイベントおよび動画タイムラインに紐づけ |
| 視覚検索 | プレー、選手、チーム、試合シチュエーションの検索を実現 |
| 時系列予測 | スコア推移、次アクション予測、モメンタム、勝率モデリングを支援 |
| アクション理解 | シュート成功、ファウル、リバウンド、ターンオーバー、選手交代などのイベント種別を提供 |
| マルチモーダル QA | 動画の根拠、プレー記述、ボックススコア統計を組み合わせた質問応答に対応 |
| バスケットボールエージェント | 試合検索、戦術質問への回答、ポゼッション要約、コーチング風レポート生成を行うエージェントにフル試合文脈を提供 |
| AI 審判研究 | 動画とプレイバイプレイ信号を用いたファウル理解、笛のタイミング、事象検証、ルールに基づく判定支援の実験に活用 |
| 自動ハイライト生成 | クラッチシュート、連続得点ラン、延長戦の攻防、スター選手の活躍、勝敗を分けたポゼッションの検出を支援 |
| スポーツアナリティクス | フル試合の文脈を通じた選手・チームパフォーマンス分析を支援 |

## リンク

- **GitHub:** [github.com/choucisan/nba_games](https://github.com/choucisan/nba_games)
- **Hugging Face:** [huggingface.co/datasets/choucsan/NBA_Games](https://huggingface.co/datasets/choucsan/NBA_Games)
- **YouTube プレイリスト:** [PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY](https://www.youtube.com/playlist?list=PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY)

## 引用と連絡先

NBA Games が研究や開発のお役に立ちましたら、リポジトリまたはデータセットページへのリンクをご検討ください。ご質問、修正のご連絡、共同研究については [choucisan@gmail.com](mailto:choucisan@gmail.com) までご連絡ください。
