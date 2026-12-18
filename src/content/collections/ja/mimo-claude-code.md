---
title: "MIMO Claude Code Traces 1K"
description: "MiMo-V2.5-Pro によって生成された 1,017 件の完全な軌跡を収録した Claude Code 形式のコーディングエージェント・トレースデータセット。ツール利用、推論フィールド、デバッグ、リファクタリング、シェルワークフロー、ソフトウェア工学タスクを網羅します。"
pubDate: 2026-06-22
platform: "Hugging Face"
tags: ["データセット", "コードエージェント", "エージェントトレース", "ソフトウェア工学", "強化学習", "Claude Code"]
image: /assets/collections/mimo-claude-code/claude-code.webp
githubUrl: "https://github.com/choucisan/mimo-claude-code-traces-1k"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k"
---

# MIMO Claude Code Traces 1K：コーディングエージェント軌跡データセット

**MIMO Claude Code Traces 1K** は、Claude Code 形式のコーディングエージェント軌跡（トレース）を収録したオープンソースデータセットです。**MiMo-V2.5-Pro** によって生成された **1,017 件の完全なトレース**を含み、ユーザーのコーディングタスク、マルチターン対話メッセージ、ツールスキーマ、アシスタントの推論（reasoning）フィールド、ツール呼び出し、ツール実行結果に加え、モデル名、カテゴリ、所要時間、コスト、トークン使用量、ツール使用有無などのメタデータを網羅しています。

本データセットは、ツール利用の模倣学習、コードエージェントの蒸留、教師ありファインチューニング（SFT）、軌跡モデリング、推論とツール呼び出しのアライメント、そしてソフトウェア工学におけるエージェント挙動の評価といったコードエージェント研究のために設計されています。

![MiMo-V2.5-Pro ベンチマーク結果](/assets/collections/mimo-claude-code/bench.png)

## MIMO Claude Code Traces を作成した理由

現代のコーディングエージェントは単なるコード生成器ではありません。ファイルを調査し、シェルコマンドを実行し、コードを編集し、ツールエラーから回復し、長いコンテキストにわたって推論しながら、何ターンもかけて解決策を段階的に洗練していきます。こうした振る舞いを学習・評価するには、単発のプロンプトと応答のペアだけでは不十分です。

MIMO Claude Code Traces は、この課題を Claude Code 風の環境で収集した完全なエージェント軌跡へと整理しています。ソフトウェア工学エージェントの実務には以下の要素が自然に含まれるため、このデータ形式は大きな価値を持ちます。

- マルチターンにわたるタスク分解と反復的な実装；
- ファイルの読み取り、編集、検索、およびシェル実行；
- ツール呼び出しの計画と、失敗したコマンドからのリカバリ；
- デバッグ、リファクタリング、API 連携、DevOps ワークフロー；
- コード、ログ、中間観測にまたがる長文コンテキスト推論；
- 効率性を考慮した分析のためのトークン数・コスト・所要時間メタデータ。

最終回答だけでなくイベントストリーム全体を保持することで、コードエージェントがタスク解決の過程で実際にどのように振る舞うかを研究できます。

## モデルと生成環境

トレースはリリース時点で MiMo 最上位モデルであった **`mimo-v2.5-pro`** を用いて生成されました。MiMo-V2.5-Pro は、総パラメータ数 **1.02T**・アクティブパラメータ数 **42B** の Mixture-of-Experts（MoE）モデルであり、ハイブリッドアテンションアーキテクチャと **1M トークンのコンテキストウィンドウ**を備えています。

エージェント型ワークロード、複雑なソフトウェア工学、長期ホライズンタスク向けに設計されており、超長文コンテキストにおける指示追従性と一貫性が強化されています。ツールを利用するハーネス環境では、数百回から 1,000 回を超えるツール呼び出しに及ぶ複雑な軌跡も安定して維持できます。

![MiMo-V2.5-Pro トークン効率](/assets/collections/mimo-claude-code/efficiency.png)

データセットは、`Bash`、`Read`、`Write`、`Edit`、`Glob`、`Grep`、`TodoWrite` および計画系ユーティリティを備えたエージェント型コーディング環境で生成されました。構築プロセス全体では合計約 **400M トークン**を使用し、公開されているトレースのメタデータには、入力・キャッシュ読み取り・出力トークンを合わせて約 **127.2M トークン**の使用量が記録されています。

## データセット概要

各 `.jsonl` ファイルには 1 件分の完全な Claude Code 形式のイベントストリームが格納されています。リリースデータは `session/` 配下にタスクカテゴリ別で整理されています。

### 主な統計

| 項目 | 値 |
| --- | ---: |
| 総トレース数 | 1,017 |
| 総 JSONL ファイル数 | 1,017 |
| モデル | `mimo-v2.5-pro` |
| 生成バジェット | 約 400M トークン |
| 記録済み使用トークン数 | 127,236,485 |
| Claude Code 形式イベント行数 | 15,046 |
| 会話メッセージ数 | 11,995 |
| アシスタントのツール呼び出し回数 | 5,271 |
| ツール結果メッセージ数 | 5,271 |
| ツール呼び出しを含むトレース数 | 859 |
| 推論フィールドを含むトレース数 | 1,017 |
| 記録されたターン数 | 4,932 |
| 記録された総所要時間 | 約 20.5 時間 |
| 記録された API コスト合計 | $163.89 |

### 記録済み使用トークン内訳

| トークンフィールド | トークン数 |
| --- | ---: |
| `input_tokens` | 8,033,778 |
| `cache_read_input_tokens` | 117,286,784 |
| `cache_creation_input_tokens` | 0 |
| `output_tokens` | 1,915,923 |
| **記録済み使用トークン合計** | **127,236,485** |

## データセット構成

データセットはトップレベルの README とカテゴリ別フォルダで構成されています。各カテゴリフォルダに、その種別のコーディングエージェントタスクに対応する JSONL トレースが格納されています。

```text
mimo-claude-code-traces-1k/
├── README.md
└── session/
    ├── algorithms/
    │   └── *.jsonl
    ├── api_integration/
    │   └── *.jsonl
    ├── code_generation/
    │   └── *.jsonl
    ├── data_processing/
    │   └── *.jsonl
    ├── debugging/
    │   └── *.jsonl
    ├── hf_trace/
    │   └── *.jsonl
    ├── math_problems/
    │   └── *.jsonl
    ├── refactoring/
    │   └── *.jsonl
    ├── shell_devops/
    │   └── *.jsonl
    └── supplement/
        └── *.jsonl
```

## カテゴリ分布

本データセットは、アルゴリズム問題、コード生成、デバッグ、リファクタリング、シェル／DevOps、Hugging Face トレース、データ処理、推論負荷の高いコーディングプロンプトを幅広くカバーしています。

| カテゴリ | トレース数 | メッセージ数 | ツール呼び出し数 | ツール利用あり | ターン数 |
| --- | ---: | ---: | ---: | ---: | ---: |
| `algorithms` | 157 | 1,853 | 722 | 148 | 854 |
| `api_integration` | 23 | 1,300 | 984 | 23 | 214 |
| `code_generation` | 213 | 3,246 | 1,429 | 213 | 1,448 |
| `data_processing` | 58 | 885 | 442 | 58 | 345 |
| `debugging` | 162 | 941 | 252 | 96 | 380 |
| `hf_trace` | 57 | 637 | 316 | 36 | 225 |
| `math_problems` | 76 | 745 | 260 | 76 | 332 |
| `refactoring` | 126 | 796 | 216 | 64 | 339 |
| `shell_devops` | 70 | 901 | 416 | 70 | 486 |
| `supplement` | 75 | 691 | 234 | 75 | 309 |
| **合計** | **1,017** | **11,995** | **5,271** | **859** | **4,932** |

### カテゴリ別トークン数とコスト

| カテゴリ | 記録トークン数 | 出力トークン数 | 所要時間 (ms) | コスト (USD) |
| --- | ---: | ---: | ---: | ---: |
| `algorithms` | 23,302,782 | 335,330 | 12,891,693 | 29.179555 |
| `api_integration` | 5,273,760 | 52,907 | 3,989,450 | 14.793162 |
| `code_generation` | 41,079,654 | 771,091 | 24,428,456 | 51.162873 |
| `data_processing` | 8,638,826 | 112,405 | 4,548,507 | 10.566932 |
| `debugging` | 9,390,091 | 133,225 | 6,306,098 | 11.999537 |
| `hf_trace` | 4,365,211 | 82,627 | 4,164,129 | 10.435188 |
| `math_problems` | 8,867,295 | 128,300 | 5,003,409 | 9.130514 |
| `refactoring` | 8,571,921 | 101,568 | 5,166,704 | 10.012703 |
| `shell_devops` | 9,940,490 | 126,358 | 4,455,335 | 10.254762 |
| `supplement` | 7,806,455 | 72,112 | 2,985,143 | 6.351987 |

## ツール利用

MIMO Claude Code Traces は、成功した呼び出しだけでなくツールエラーのメッセージも含め、明示的なツール呼び出し挙動を記録しています。いつツールを呼ぶべきか、失敗した呼び出しからどう回復するか、そしてシェル／ファイル操作と自然言語推論をどう組み合わせるかを学ぶのに適しています。

| ツール | 呼び出し回数 |
| --- | ---: |
| `Bash` | 1,805 |
| `Read` | 1,480 |
| `Write` | 919 |
| `Glob` | 381 |
| `Edit` | 339 |
| `Grep` | 163 |
| `Agent` | 53 |
| `EnterPlanMode` | 38 |
| `ExitPlanMode` | 36 |
| `AskUserQuestion` | 28 |
| `TodoWrite` | 25 |
| `TaskOutput` | 2 |
| `WebFetch` | 1 |
| `TaskStop` | 1 |
| **合計** | **5,271** |

利用可能なツールスキーマはすべてのトレースに含まれています。一般的な Claude Code 形式のツール一覧は以下の通りです。

```text
Task, AskUserQuestion, Bash, CronCreate, CronDelete, CronList, Edit,
EnterPlanMode, EnterWorktree, ExitPlanMode, ExitWorktree, Glob, Grep,
NotebookEdit, Read, ScheduleWakeup, Skill, TaskOutput, TaskStop,
TodoWrite, WebFetch, WebSearch, Write
```

## イベントストリームスキーマ

`session/<category>/` 配下の各 `.jsonl` ファイルは 1 本の Claude Code 形式イベントストリームであり、各行が 1 つのイベントを表します。

主なトップレベルフィールドは以下の通りです。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `type` | string | `mode`、`permission-mode`、`user`、`assistant`、`last-prompt`、`system` などのイベント種別 |
| `sessionId` | string | セッション識別子 |
| `uuid` | string | イベント UUID（元の UUID が欠損している場合は変換時に決定論的に生成） |
| `parentUuid` | string/null | メッセージ連鎖を再構築するための親イベント UUID |
| `timestamp` | string | イベントのタイムスタンプ |
| `cwd` | string | トレース用に記録または正規化された作業ディレクトリ |
| `version` | string | データセット変換／バージョン識別子 |
| `message` | object | ユーザー、アシスタント、またはツール結果のメッセージペイロード |

アシスタントイベントには、Claude 形式のメッセージコンテンツブロックが格納されます。

| コンテンツブロック | 説明 |
| --- | --- |
| `text` | アシスタントの自然言語応答 |
| `thinking` | 元トレースからの推論（思考）内容 |
| `tool_use` | `id`、`name`、`input` を含むツール呼び出し |

ツール出力は、`message.content` に `tool_use_id` で紐づいた `tool_result` ブロックを含む `user` イベントとして表現されます。

### イベント種別ごとの件数

| イベント種別 | 件数 |
| --- | ---: |
| `mode` | 1,017 |
| `permission-mode` | 1,017 |
| `user` | 6,288 |
| `assistant` | 4,690 |
| `last-prompt` | 1,017 |
| `system` | 1,017 |
| **合計** | **15,046** |

### イベント行の例

```json
{"type":"mode","mode":"normal","sessionId":"7469deea-7e45-4732-8f06-9666d52052d4"}
{"type":"user","message":{"role":"user","content":"Implement Kahn's algorithm for topological sort..."},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":null}
{"type":"assistant","message":{"model":"mimo-v2.5-pro","role":"assistant","content":[{"type":"thinking","thinking":"..."},{"type":"text","text":"Let me explore the codebase."},{"type":"tool_use","id":"call_...","name":"Bash","input":{"command":"ls /data/agent/choucisan"}}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
{"type":"user","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"call_...","content":"...","is_error":false}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
```

元データには完全な Claude Code ランタイムエンベロープが含まれていなかったため、一部フィールドは正規化されています。特に `uuid`、`parentUuid`、`requestId`、`cwd`、`version`、`gitBranch` は、生の Claude Code ランタイム値ではなく変換時に決定論的に付与されたフィールドです。

## ハイライト

- **完全な軌跡：** 各ファイルが最終回答だけでなくコーディングエージェントの完全なイベントストリームを収録。
- **推論フィールド完備：** 全 1,017 トレースにアシスタントの推論フィールドを収録。
- **豊富なツール利用挙動：** 859 トレースがツール呼び出しを含み、合計 5,271 回の呼び出しを記録。
- **Claude Code 互換形式：** `assistant`、`user`、`tool_use`、`tool_result` ブロックを用いた扱いやすいエージェントトレース形式を採用。
- **幅広いタスク領域：** アルゴリズム、デバッグ、リファクタリング、シェル／DevOps、API 連携、データ処理、数学寄りコーディング課題を網羅。
- **効率性メタデータ：** トークン数、所要時間、記録コストにより、コストやレイテンシを意識した分析が可能。
- **エラー回復挙動を保持：** ツールエラー、編集失敗、ファイル未検出、シェル診断メッセージをそのまま残し、堅牢性研究に活用可能。

## クイックスタート

Hugging Face から直接データセットを読み込みます。

```python
from datasets import load_dataset

repo_id = "choucsan/mimo-claude-code-traces-1k"
dataset = load_dataset(repo_id, data_files="session/**/*.jsonl")

print(dataset["train"][0])
```

ローカルの JSONL ファイルを読み込みます。

```python
import json
from pathlib import Path

root = Path("mimo-claude-code-traces-1k")
files = sorted((root / "session").glob("*/*.jsonl"))

events = []
for path in files:
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            if line.strip():
                events.append(json.loads(line))

print(len(events))
print(events[0])
```

ツール呼び出し回数を集計します。

```python
from collections import Counter

tool_counts = Counter()

for event in events:
    message = event.get("message") or {}
    for block in message.get("content", []) or []:
        if isinstance(block, dict) and block.get("type") == "tool_use":
            tool_counts[block.get("name")] += 1

print(tool_counts.most_common())
```

## 応用例

MIMO Claude Code Traces は多様な研究・開発用途に活用できます。

| 応用分野 | MIMO Claude Code Traces の活用方法 |
| --- | --- |
| コードエージェント蒸留 | `mimo-v2.5-pro` のエージェント挙動をより小型なコードモデルへ蒸留 |
| 教師ありファインチューニング | タスクから軌跡全体へのデータでコーディングアシスタントを学習 |
| ツール呼び出し予測 | シェル、読み取り、書き込み、編集、grep、計画ツールの呼び出しタイミングを学習 |
| 推論とツール利用のアライメント | アシスタントの推論フィールドと後続のツール選択意思決定を紐づけ |
| オフライン強化学習 | ツールを使うコードエージェントの方策学習に向けて完全な軌跡を提供 |
| 報酬モデリング | ツール選択、編集品質、タスク達成に関するトレース単位・ステップ単位の選好学習を支援 |
| デバッグ研究 | 失敗コマンド、シェル診断出力、ツールエラー、リカバリ試行を保持 |
| リファクタリングと整理 | 複数ステップにわたるコードベース編集と反復改善を記録 |
| シェル・DevOps ワークフロー | コマンドライン操作、ファイル調査、実行フィードバックを収録 |
| コスト配慮型エージェント | トークン数・所要時間・コストのメタデータを用いた効率重視のモデリング |
| 評価ハーネス | パーサー、関数呼び出しポリシー、Claude Code 形式トレース処理系のベンチマークに活用 |

## データ品質に関する注記

- `session/<category>/` 配下の各ファイルは、1 トレース分の Claude Code 形式 JSONL イベントストリームです。
- 公開された全トレースで `metadata.model = "mimo-v2.5-pro"` が記録されています。
- 全 1,017 トレースに推論フィールドが含まれています。
- 859 トレースに少なくとも 1 回のツール呼び出しが含まれています。
- ツール出力にはエラー、編集失敗、ファイル未検出、シェル診断出力が含まれることがありますが、リカバリ挙動の学習に有用なため保持しています。
- 本データセットは生成されたコーディングエージェントのトレースであり、検証済みの本番パッチではありません。正解データとして利用する前には必ずコードを検証してください。
- イベントストリームは正規化済みトレース記録から変換されています。元データに生のランタイム UUID やローカルハーネスのメタデータが含まれないため、一部の Claude Code エンベロープフィールドは決定論的に再構成されています。
- アシスタントの `message.usage` に記録されているトークン数はログに記録されたトレースメタデータに基づくものであり、データセット構築プロセス全体で消費された全トークンを含むものではありません。

## リンク

- **GitHub:** [github.com/choucisan/mimo-claude-code-traces-1k](https://github.com/choucisan/mimo-claude-code-traces-1k)
- **Hugging Face:** [huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k](https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k)

## 引用と連絡先

MIMO Claude Code Traces が研究や開発のお役に立ちましたら、データセットページへのリンクをご検討ください。ご質問、修正のご連絡、共同研究については [choucisan@gmail.com](mailto:choucisan@gmail.com) までご連絡ください。
