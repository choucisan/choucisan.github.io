---
title: "NBA 完整赛事数据集"
description: "面向长视频与多模态体育研究的 NBA 完整比赛视频元数据数据集，收录 189 场经核验的 YouTube 全场赛事，并精准关联 NBA.com 官方技术统计与逐回合文字实录。"
pubDate: 2026-05-19
platform: "Hugging Face"
tags: ["数据集", "NBA", "体育", "长视频理解", "多模态", "计算机视觉"]
image: /assets/collections/nba_games/nba.jpeg
githubUrl: "https://github.com/choucisan/nba_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/NBA_Games"
---

# NBA Games：完整篮球赛事视频元数据数据集

**NBA Games** 是一个面向长时篮球视频理解的开源数据集。它收录了来自 YouTube 的 **189 场经核验的 NBA 完整比赛索引**，并将每场比赛精准关联至 NBA.com 官方技术统计（Box Score），以及在官方有记录时的逐回合事件标注（Play-by-Play）。

本数据集不重新分发视频文件，而是提供 YouTube 视频 ID 与链接，供用户在符合自身使用场景、版权规定、YouTube 服务条款及当地科研政策的前提下自行下载视频。借此，数据集在超长体育转播视频、官方统计数据与细粒度事件标注之间建立起清晰的结构化桥梁。

## 为什么构建 NBA Games

完整的体育赛事视频极具研究挑战：时长跨度大、事件高度密集、具备清晰的时间结构，且与外部统计指标紧密耦合。一场 NBA 比赛往往持续两小时以上，包含数百次投篮、犯规、篮板、失误、换人、比分交替与战术博弈。

NBA Games 将这一复杂对象收敛为一份经过严格校验的数据集，让每一条保留的视频都与官方结构化赛况一一对应。篮球转播天然蕴含丰富的多模态信号：

- 具备连续时间上下文的长时赛事视频；
- 刻画回合级事件序列的官方逐回合文字实录（Play-by-Play）；
- 涵盖球队与球员维度的官方技术统计（Box Score）；
- 比分演进、加时赛、势头逆转与关键时刻（Clutch Moments）；
- 关联至 NBA.com 官方元数据的球队与球员身份标识；
- 便于检索和拉取原始全场转播的 YouTube 元数据。

通过将完整比赛视频与官方结构化标注紧密连接，NBA Games 可支撑长视频推理、体育数据分析、多模态检索、时序预测与视频问答等多项前沿研究。

## 数据集概览

NBA Games 包含顶层索引文件 `nba_games.jsonl`，以及按每场核验比赛独立组织的子目录。每个比赛目录下包含官方技术统计、逐回合事件标注、关联元数据，以及一个预留的空 `video/` 目录，供用户存放自行下载的比赛视频文件。

### 核心统计

| 统计项 | 数值 |
| --- | --- |
| 经核验的比赛场次 | 189 |
| 数据集对应视频总时长 | 约 347 小时 / 1,249,758 秒 |
| 原始播放列表条目数 | 595 |
| NBA.com 核验前的有效全场候选数 | 217 |
| 包含非空逐回合标注的比赛场次 | 166 |
| 逐回合文件为空的早期比赛场次 | 23 |
| 技术统计（Box Score）总行数 | 5,194 |
| 逐回合（Play-by-Play）总行数 | 81,355 |
| 视频分发方式 | 不包含视频本体，仅提供 YouTube ID 与链接 |

### `nba_games.jsonl`

`nba_games.jsonl` 中的每一行描述一场保留的 YouTube 比赛。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | YouTube 视频 ID |
| `url` | string | YouTube 观看链接 |
| `title` | string | 规范化为 `Team A vs. Team B` 格式的对阵标题 |
| `date` | string | 经核验的比赛日期（`YYYY-MM-DD` 格式） |
| `duration` | integer | YouTube 视频时长（秒） |
| `description` | string | YouTube 简介；若无简介则回退为标题 |

一条典型的元数据示例如下：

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

## 数据集目录结构

所有经核验的比赛均归档在 `games/` 目录下，目录名严格遵循匹配后的 NBA.com 官方客队/主队顺序。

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

目录命名规则为：

```text
YYYY-MM-DD-away-vs-home
```

例如：

```text
2016-02-27-gsw-vs-okc
```

其中 `video/` 目录默认留空；若你的使用场景允许下载并存储视频，可将本地下载好的比赛视频放入该目录。

## 技术统计标注（`box-score.jsonl`）

每个 `box-score.jsonl` 文件保存该场比赛的 NBA.com 官方技术统计，采用 JSON Lines 格式存储，支持流式逐行读取而无需一次性载入全部内容。

记录分为两种主要行类型：

| 行类型 | 说明 |
| --- | --- |
| `team` | 球队级最终比分、单节比分及全队汇总技术统计 |
| `player` | 球员身份信息、所属球队关联、出场状态/备注字段及个人技术统计 |

公共字段包括官方赛事链接、YouTube 视频关联、比赛日期、NBA 官方比赛 ID、球队标识、最终比分、各节比分（`periods`）以及 `statistics` 统计对象。球员行还额外包含 `person_id`、`first_name`、`family_name`、`player_slug`、`position`、`jersey_num` 与 `comment`（如有）等字段。

一条典型的球队统计行如下：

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

## 逐回合事件标注（`play-by-play.jsonl`）

每个 `play-by-play.jsonl` 文件包含 NBA.com 官方的动作级比赛事件标注，每一行代表按比赛时间顺序发生的一个回合事件。

常见字段包括：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `game_id` | string | NBA 官方比赛 ID |
| `nba_game_url` | string | NBA.com 官方赛事页面链接 |
| `youtube_id` | string | 关联的 YouTube 视频 ID |
| `game_date` | string | 比赛日期 |
| `actionNumber` | integer | NBA.com 官方事件序号 |
| `period` | integer | 节次或加时赛编号 |
| `clock` | string | 比赛剩余计时，例如 `PT11M50.00S` |
| `teamTricode` | string | 与该动作关联的球队三字母缩写 |
| `personId` | integer | 与该动作关联的球员 ID |
| `playerName` | string | 球员显示名称 |
| `description` | string | 人类可读的回合文字描述 |
| `actionType` | string | 事件类型，例如 `Foul`、`Jump Ball`、`Made Shot` |
| `scoreHome` | string | 该事件发生后的主队比分 |
| `scoreAway` | string | 该事件发生后的客队比分 |

一条典型的逐回合记录如下：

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

## 构建流程

数据集通过强调来源可追溯与场次级准确性的多阶段清洗和校验流水线构建而成。

### 1. 播放列表提取

流水线从广受引用的经典历史 NBA 完整赛事 YouTube 播放列表 `PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY` 出发，提取视频 ID、链接、标题、简介、时长、上传日期与频道元数据。

### 2. 有效视频过滤

原始抓取共包含 595 条播放列表记录，其中包括缺少可用元数据的占位行。保留具备真实标题与有效时长的条目后，得到 217 场有效全场候选比赛。

### 3. 元数据规范化

将每条标题统一清洗为规范对阵格式（例如 `Golden State Warriors vs. Oklahoma City Thunder`），并从标题与简介中解析比赛日期；对于缺失或存在歧义的字段，结合 LLM 辅助推断与人工复核补全。

### 4. 官方赛事定位

针对每场候选比赛，查询 NBA.com 对应日期的赛程页面，将清洗后的对阵信息与当日官方赛程表精准匹配，从而把 YouTube 视频关联至 NBA 官方比赛 ID。

### 5. 历史球队名称处理

统一规范化历史球队缩写与更名变体，包括 `PHL/PHI`、`SAN/SAS`、`NJN/BKN`、`NOH/NOP/CHA`、`SEA/OKC`，以及全明星赛缩写 `EST/WST` 与 `LBN/GNS` 等。

### 6. 官方数据抓取

针对成功匹配的场次，从 NBA.com 赛事页面抓取内嵌的结构化官方数据，包括技术统计（Box Score）与可用时的逐回合动作记录（Play-by-Play）。

### 7. 终审过滤

剔除日期或对阵无法与 NBA.com 高置信度匹配的候选视频，最终发布 189 场经严格核验的完整比赛。

## 项目亮点

- **经核验的官方关联**：每条 YouTube 全场索引均与 NBA.com 官方比赛页面逐一匹配核验。
- **大规模长视频跨度**：覆盖约 347 小时的完整篮球比赛视频元数据。
- **结构化官方统计**：每场保留赛事均提供球队与球员两级的官方 Box Score 数据。
- **细粒度事件标注**：166 场比赛附带非空的逐回合（Play-by-Play）事件序列。
- **版权合规设计**：不二次分发视频文件，仅提供视频 ID 与官方链接。
- **科研友好格式**：基于 JSONL 存储，便于流式加载、按条件筛选并与本地视频快速拼接。

## 快速开始

安装基础依赖：

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

直接从 Hugging Face 加载顶层元数据：

```python
from datasets import load_dataset

repo_id = "choucsan/NBA_Games"
dataset = load_dataset(repo_id, data_files="nba_games.jsonl")
games = dataset["train"]

print(games[0])
```

也可以使用 `huggingface_hub` 下载元数据文件：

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

读取指定比赛的技术统计与逐回合标注文件：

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

在符合许可的情况下自行下载 YouTube 视频：

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2016-02-27-gsw-vs-okc/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=I33o9UnUe1A"
```

请务必确保视频的下载与使用严格遵守 YouTube 服务条款、相关版权法规及所在机构的科研合规要求。

## 应用场景

NBA Games 可支持多项研究与工程开发任务。

| 应用场景 | NBA Games 的价值 |
| --- | --- |
| 长视频理解 | 支撑对 1.5 至 2.5 小时篮球全场转播的长程时序推理 |
| 事件定位 | 将稀疏文本查询与逐回合事件及视频时间线精准对齐 |
| 视觉检索 | 支持按回合动作、球员、球队与赛况情境进行跨模态检索 |
| 时序预测 | 支持比分演进、下一动作预测、势头变化与胜率曲线建模 |
| 动作理解 | 提供命中投篮、犯规、篮板、失误、换人等精细事件类型 |
| 多模态问答 | 结合视频证据、回合描述与技术统计回答复杂赛事问题 |
| 篮球智能体 | 提供全场上下文，赋能赛事检索、战术问答、回合总结与教练式球探报告生成 |
| AI 裁判研究 | 结合视频与逐回合信号开展犯规理解、哨声时机、争议核验与基于规则的判罚辅助实验 |
| 自动集锦生成 | 支持检测关键绝杀、得分高潮、加时时刻、球星高光与比赛转折回合 |
| 体育数据分析 | 支撑全场语境下的球员与球队高阶表现分析 |

## 相关链接

- **GitHub：** [github.com/choucisan/nba_games](https://github.com/choucisan/nba_games)
- **Hugging Face：** [huggingface.co/datasets/choucsan/NBA_Games](https://huggingface.co/datasets/choucsan/NBA_Games)
- **YouTube 播放列表：** [PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY](https://www.youtube.com/playlist?list=PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY)

## 引用与联系方式

如果 NBA Games 对你的研究或项目有所帮助，欢迎链接回代码仓库或数据集主页。如有疑问、勘误或合作意向，请联系 [choucisan@gmail.com](mailto:choucisan@gmail.com)。
