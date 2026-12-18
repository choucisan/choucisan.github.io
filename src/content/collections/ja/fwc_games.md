---
title: "FIFA World Cup Games"
description: "FIFA ワールドカップのフルマッチ動画メタデータ 40 試合分を収録したデータセット。YouTube リンクに加え、構造化された試合統計、ラインナップ、イベントタイムライン、フォーメーション、会場、勝敗予想投票を紐づけています。"
pubDate: 2026-06-09
platform: "Hugging Face"
tags: ["データセット", "FIFA ワールドカップ", "サッカー", "スポーツ", "長尺動画理解", "マルチモーダル"]
image: /assets/collections/fwc_games/poster.jpeg
githubUrl: "https://github.com/choucisan/fwc_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games"
---

# FIFA World Cup Games：フルマッチ・サッカー動画データセット

**FIFA World Cup Games** は、長尺サッカー動画の理解に向けたオープンソースデータセットです。名勝負として知られる FIFA ワールドカップの試合から **40 試合分の YouTube フルマッチ参照情報**を提供し、それぞれの試合に対して、試合メタデータ、チーム統計、ラインナップ、フォーメーション、テキスト形式のイベントタイムライン、会場情報、審判団、観客動員数、試合前勝敗予想投票といった構造化アノテーションを紐づけています。

動画ファイル自体を再配布する代わりに、本データセットでは YouTube の動画 ID と URL を記録しています。これによりユーザーは、利用目的、著作権上の制約、YouTube 利用規約、および所属機関の研究ポリシーが許可する範囲で動画を独自に取得できます。フルマッチのサッカー中継、試合レベルの統計、イベントの経過記録、大会文脈を構造的に結びつける架け橋となるデータセットです。

## FIFA World Cup Games を作成した理由

サッカーのフルマッチ中継は長尺かつ戦術的で、高度な文脈依存性を持っています。1 試合のワールドカップには、90 分以上にわたる連続的なプレーに加え、選手交代、カード提示、ゴール、戦術的な陣形変化、アディショナルタイム、延長戦、PK 戦、そして試合の流れ（モメンタム）の推移が凝縮されています。

FIFA World Cup Games は、この課題をコンパクトかつ構造化されたデータセットへと整理し、収録された各試合に試合レベルの根拠データを紐づけています。サッカー中継には以下のような豊かなマルチモーダル信号が自然に含まれているため、この設定は研究上きわめて有用です。

- 戦術的・時間的な文脈が連続する長尺動画；
- シュート数、ボール支配率、ファウル、コーナーキック、パス数、カードなどのチーム統計；
- スタメン、控えメンバー、フォーメーション；
- ゴール、カード、選手交代、攻撃、試合の流れを記録したソース由来のテキストイベントタイムライン；
- 会場、観客数、審判団、天候、大会ステージに関するメタデータ；
- 実際の試合結果と比較できる試合前の勝敗予想投票；
- オリジナルのフルマッチ中継を特定・取得するための YouTube メタデータ。

フルマッチ動画と構造化サッカーアノテーションを結びつけることで、FIFA World Cup Games は長尺動画推論、スポーツアナリティクス、マルチモーダル検索、時系列予測、試合に関する質問応答、サッカーエージェントシステムなどの研究を支援します。

## データセット概要

FIFA World Cup Games は、トップレベルの `meta.jsonl` ファイルと、構造化された各試合ごとのフォルダで構成されています。各試合フォルダには、メタデータ、統計、イベントタイムライン、ラインナップ、勝敗予想投票が収められています。

### 主な統計

| 項目 | 値 |
| --- | --- |
| インデックス化された YouTube 動画レコード | 40 |
| 構造化試合フォルダ数 | 40 |
| 対象ワールドカップ大会数 | 7 大会（1998 年フランス大会〜2022 年カタール大会） |
| 収録代表チーム数 | 25 |
| イベントタイムライン総行数 | 3,543 |
| 1 試合あたりのイベント行数 | 4〜465 行（平均 88.6 行） |
| 対象ステージ | グループステージ、ラウンド 16、準々決勝、準決勝、決勝 |
| 観測された統計項目数 | 22 種類のチーム指標 |
| 動画配布形式 | 動画ファイル本体は含まず、YouTube ID および URL を提供 |

### 大会別カバレッジ

| 大会 | インデックス動画数 | 構造化試合数 |
| --- | ---: | ---: |
| 2022 Qatar | 8 | 8 |
| 2018 Russia | 10 | 10 |
| 2014 Brazil | 8 | 8 |
| 2010 South Africa | 3 | 3 |
| 2006 Germany | 5 | 5 |
| 2002 Korea/Japan | 4 | 4 |
| 1998 France | 2 | 2 |

### ステージ別カバレッジ

| ステージ | 構造化試合数 |
| --- | ---: |
| Group stage（グループステージ） | 20 |
| 8th finals（ラウンド 16） | 8 |
| Quarter-finals（準々決勝） | 5 |
| Semi-finals（準決勝） | 2 |
| Final（決勝） | 5 |

## `meta.jsonl`

`meta.jsonl` はトップレベルの動画およびソースリンクのインデックスです。各行が収録された 1 件の YouTube 試合に対応します。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `video_id` | string | YouTube 動画 ID |
| `url` | string | YouTube 視聴 URL |
| `title` | string | 元または軽微に整形された YouTube 動画タイトル |
| `teams` | list[string] | 試合から抽出された対戦チーム名 |
| `world_cup` | string | ワールドカップ大会表記（例：`2022 Qatar`） |
| `match_info_url` | string | 紐づけられた Soccer365 の試合ページ URL |

代表的なメタデータエントリの例は以下の通りです。

```json
{
  "video_id": "HxBqMbI5kqQ",
  "url": "https://www.youtube.com/watch?v=HxBqMbI5kqQ",
  "title": "FULL MATCH: Brazil v Croatia | Quarter-Finals | FIFA WORLD CUP QATAR 2022",
  "teams": ["Brazil", "Croatia"],
  "world_cup": "2022 Qatar",
  "match_info_url": "https://soccer365.net/games/15292867/"
}
```

## データセット構成

構造化された各試合は `games/` 配下に整理されています。フォルダ名には、大会年・ステージ・対戦チームに基づく安定かつ人間可読な命名規則を採用しています。

```text
FIFA_World_Cup_Games/
├── meta.jsonl
├── images/
│   └── poster.jpeg
├── games/
│   ├── 2022-final-Argentina-vs-France/
│   │   ├── metadata.json
│   │   ├── stats.json
│   │   ├── events.json
│   │   ├── lineups.json
│   │   └── prediction.json
│   ├── 2018-group-stage-Germany-vs-Mexico/
│   │   ├── metadata.json
│   │   ├── stats.json
│   │   ├── events.json
│   │   ├── lineups.json
│   │   └── prediction.json
│   └── ...
└── poster_assets/
    └── thumbnails/
```

フォルダの命名規則は以下の通りです。

```text
YYYY-stage-TeamA-vs-TeamB
```

例：

```text
2022-final-Argentina-vs-France
2014-semi-finals-Brazil-vs-Germany
2018-group-stage-Germany-vs-Mexico
```

本リポジトリにはダウンロード済み動画ファイルは含まれていません。ユーザーは許可された範囲で `video_id` または `url` を用いて動画を独自に取得できます。

## 試合メタデータ

各 `metadata.json` ファイルは、ソースの YouTube 動画と正規化された試合コンテキストを紐づけます。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `source_video.id` | string | YouTube 動画 ID |
| `source_video.url` | string | YouTube 視聴 URL |
| `source_video.title` | string | 整形済み試合タイトル |
| `source_video.date` | string | 取得可能な場合の試合日（`YYYY-MM-DD` 形式） |
| `match_info.home_team` | string | 試合ソース上で先頭／ホーム扱いとして記載されたチーム |
| `match_info.away_team` | string | 試合ソース上で 2 番目／アウェイ扱いとして記載されたチーム |
| `match_info.stage` | string | 大会ステージ |
| `match_info.datetime` | string | ソース記載の日時文字列 |
| `match_info.stadium` | string | スタジアム名 |
| `match_info.location` | string | スタジアムの都市および国 |
| `match_info.temperature` | string | 取得可能な場合のソース記載気温 |
| `match_info.weather` | string | 取得可能な場合の天候テキスト |
| `match_info.viewers` | string | 観客動員数 |
| `match_info.referees` | list[string] | 取得可能な場合の審判団リスト |
| `soccer365_url` | string | 参照元の試合ページ URL |

代表的なメタデータファイルの例は以下の通りです。

```json
{
  "source_video": {
    "id": "ORzHdV_NVnQ",
    "url": "https://www.youtube.com/watch?v=ORzHdV_NVnQ",
    "title": "Argentina vs France -- 2022 FIFA World Cup Final",
    "date": "2022-12-18"
  },
  "match_info": {
    "home_team": "Argentina",
    "away_team": "France",
    "stage": "final",
    "datetime": "18.12.2022 23:59",
    "stadium": "Lusail",
    "location": "Lusail, Qatar",
    "temperature": "+35C",
    "viewers": "88,966",
    "referees": []
  },
  "soccer365_url": "https://soccer365.net/games/15292874/"
}
```

## 試合統計

各 `stats.json` ファイルにはチームレベルの試合統計が格納されています。過去の試合のソースページでは最近の試合より公開項目が少ないため、収録される統計項目のセットは試合によって異なります。

主な統計項目は以下の通りです。

| 統計項目 | 説明 |
| --- | --- |
| `Expected Goals (xG)` | 取得可能な場合のゴール期待値（主に近年の試合） |
| `Shots` | 総シュート数 |
| `Shots on Target` | 枠内シュート数 |
| `Saves` | GK のセーブ数 |
| `Possession %` | チームのボール支配率 |
| `Corners` | コーナーキック数 |
| `Fouls` | ファウル数 |
| `Offsides` | オフサイド数 |
| `Yellow Cards` | イエローカード数 |
| `Red cards` | レッドカード数 |
| `Attacks` | ソースページ記載の攻撃回数 |
| `Dangerous Attacks` | ソースページ記載の危険な攻撃回数 |
| `Passes` | 総パス数 |
| `Pass Accuracy %` | パス成功率 |
| `Free Kicks` | フリーキック数 |
| `Throw-ins` | スローイン数 |
| `Crosses` | クロス数 |
| `Tackles` | タックル数 |

代表的な統計ファイルの例は以下の通りです。

```json
{
  "Expected Goals (xG)": {
    "Argentina": "3.3",
    "France": "2.2"
  },
  "Shots": {
    "Argentina": "21",
    "France": "10"
  },
  "Shots on Target": {
    "Argentina": "9",
    "France": "5"
  }
}
```

## イベントタイムライン

各 `events.json` ファイルには、ソース由来のテキストタイムラインが保存されています。ソースが詳細なレポートを公開している場合は時系列順に並びます。古い試合では主要な試合イベントのみの簡潔なリストになる場合があります。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `minute` | string | 試合時間（分）またはソース上のマーカー |
| `type` | string | `whistle`、`goal`、`subst`、`yc`、`rc` などのソースイベント種別コード |
| `description` | string | 人間が読めるイベント説明文 |

代表的なイベント系列の例は以下の通りです。

```json
[
  {
    "minute": "-",
    "type": "whistle",
    "description": "The referee starts the match"
  },
  {
    "minute": "1",
    "type": "",
    "description": "Mexico kick-off, and the game is underway."
  },
  {
    "minute": "7",
    "type": "",
    "description": "Good effort by Mats Hummels as he directs a shot on target, but the keeper saves it"
  }
]
```

このフィールドはフレーム精度の公式トラッキングデータではなく、テキストベースのイベントタイムラインとして扱ってください。

## ラインナップと勝敗予想投票

各 `lineups.json` ファイルには、先発メンバー、控えメンバー、フォーメーションが記録されています。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `<team>.starting` | list[object] | 先発イレブンの選手一覧 |
| `<team>.substitutes` | list[object] | ベンチ入りの控え選手一覧 |
| `number` | string | 背番号 |
| `name` | string | 選手名 |
| `formation.<team>` | string | フォーメーション（例：`4-3-3`） |

各 `prediction.json` ファイルには、ソースページ上の試合前ユーザー予想投票（各チームの勝利および引き分けの得票率と票数）が格納されています。

```json
{
  "Argentina win": {
    "percentage": "36",
    "votes": "569"
  },
  "draw": {
    "percentage": "34",
    "votes": "525"
  },
  "France win": {
    "percentage": "30",
    "votes": "472"
  }
}
```

## 構築パイプライン

本データセットは、ソースの追跡可能性と試合単位の正確性を重視した多段階のクロール・クレンジングパイプラインによって構築されています。

### 1. プレイリスト抽出

YouTube の FIFA ワールドカップ・フルマッチプレイリスト `PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y` を起点とし、動画 ID、URL、タイトル、チーム／年の手がかり情報を抽出します。

### 2. 試合情報の正規化

YouTube のタイトルからチーム名と大会回を解析します。`Korea Republic` を `South Korea` に統一するなど別表記を正規化し、`2022 Qatar`、`2018 Russia`、`2002 Korea/Japan` のように大会ラベルを一貫した形式へマッピングします。

### 3. 外部試合ページの紐づけ

確度高く特定できる各動画レコードに対し、Soccer365 の試合ページを紐づけます。

### 4. 構造化データのクロール

紐づけられた試合について、構造化試合メタデータ、スタジアム情報、観客数、審判団、ラインナップ、フォーメーション、チーム統計、テキストイベントタイムライン、予想投票結果をクロールします。

### 5. フォルダ単位のパッケージング

構造化データは、安定かつ可読性の高い命名規則による 1 試合 1 フォルダ構成で保存します。

### 6. 最終検証

各構造化試合のファイル網羅性をチェックします。収録されているすべての試合フォルダには、`metadata.json`、`stats.json`、`events.json`、`lineups.json`、`prediction.json` の 5 ファイルが揃っています。

## クイックスタート

基本的な依存パッケージをインストールします。

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

Hugging Face からトップレベルのメタデータを読み込みます。

```python
from datasets import load_dataset

repo_id = "choucsan/FIFA_World_Cup_Games"
dataset = load_dataset(repo_id, data_files="meta.jsonl")
records = dataset["train"]

print(records[0])
```

ローカルにある 1 試合分の構造化データを読み込みます。

```python
import json
from pathlib import Path

game_dir = Path("games/2022-final-Argentina-vs-France")

metadata = json.load(open(game_dir / "metadata.json", encoding="utf-8"))
stats = json.load(open(game_dir / "stats.json", encoding="utf-8"))
events = json.load(open(game_dir / "events.json", encoding="utf-8"))
lineups = json.load(open(game_dir / "lineups.json", encoding="utf-8"))
prediction = json.load(open(game_dir / "prediction.json", encoding="utf-8"))

print(metadata["source_video"]["url"])
print(stats["Shots"])
print(events[:3])
print(lineups["formation"])
print(prediction)
```

許可された範囲で YouTube 動画を独自にダウンロードする例：

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2022-final-Argentina-vs-France/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=ORzHdV_NVnQ"
```

動画のダウンロードおよび利用にあたっては、YouTube の利用規約、著作権法規、および所属機関の研究ポリシーを必ず遵守してください。

## 応用例

FIFA World Cup Games はさまざまな研究・開発分野で活用できます。

| 応用分野 | FIFA World Cup Games の活用方法 |
| --- | --- |
| 長尺動画理解 | 90 分超のサッカー中継、延長戦、PK 戦にまたがる推論を支援 |
| イベント位置特定 | テキストイベントタイムラインをゴール、交代、カード、セーブ、攻撃、試合フェーズに紐づけ |
| 視覚検索 | テキストクエリからゴール、コーナーキック、ファウル、交代、戦術シーンを検索 |
| 時系列予測 | 次イベント予測、モメンタムモデリング、スコア推移予測、試合前予想との比較分析を支援 |
| マルチモーダル QA | 動画の根拠、統計、ラインナップ、フォーメーション、イベントテキスト、会場、大会文脈を統合 |
| サッカーエージェント | 試合検索、戦術質問への回答、試合展開の要約、スカウティング風レポート生成を行うエージェントに長尺試合文脈を提供 |
| AI 審判研究 | ファウル／カード理解、事象検証、審判支援ワークフロー、ルールに基づく判定支援の実験に活用 |
| 自動ハイライト生成 | ゴール、レッドカード、劇的な決勝点、PK 戦、逆転劇、ワールドカップの名場面検出を支援 |
| スポーツアナリティクス | フォーメーション分析、チーム別統計比較、大会ごとのトレンド分析、歴史的試合の比較を支援 |

## リンク

- **Hugging Face:** [huggingface.co/datasets/choucsan/FIFA_World_Cup_Games](https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games)
- **YouTube プレイリスト:** [PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y](https://www.youtube.com/playlist?list=PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y)

## 引用と連絡先

FIFA World Cup Games が研究や開発のお役に立ちましたら、データセットページへのリンクをご検討ください。ご質問、修正のご連絡、共同研究については [choucisan@gmail.com](mailto:choucisan@gmail.com) までご連絡ください。
