---
title: "FIFA 世界杯完整赛事数据集"
description: "面向长视频理解的 FIFA 世界杯完整比赛视频元数据数据集，收录 40 场 YouTube 经典全场赛事，并关联结构化比赛统计、阵容阵型、事件时间线、场馆信息与赛前预测投票。"
pubDate: 2026-06-09
platform: "Hugging Face"
tags: ["数据集", "FIFA 世界杯", "足球", "体育", "长视频理解", "多模态"]
image: /assets/collections/fwc_games/poster.jpeg
githubUrl: "https://github.com/choucisan/fwc_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games"
---

# FIFA World Cup Games：完整足球赛事视频元数据数据集

**FIFA World Cup Games** 是一个面向长时足球视频理解的开源数据集。它收录了 **40 场经典 FIFA 世界杯完整比赛的 YouTube 视频索引**，并将每场比赛与结构化的足球赛事标注进行精准关联，包括比赛元数据、球队技术统计、首发与替补阵容、阵型站位、文字事件时间线、场馆信息、裁判组、上座人数以及赛前预测投票结果。

本数据集不重新分发视频文件，而是提供 YouTube 视频 ID 与链接，供用户在符合自身使用场景、版权规定、YouTube 服务条款及当地科研政策的前提下自行获取视频。借此，数据集在完整足球转播视频、比赛级统计数据、事件叙事与大赛背景之间搭起了一座结构化的桥梁。

## 为什么构建 FIFA World Cup Games

完整的足球比赛转播时长跨度大、战术层次丰富且强依赖上下文。一场世界杯比赛往往持续 90 分钟以上，交织着连续攻防、换人调整、红黄牌、进球、阵型变化、伤停补时、加时赛、点球大战以及场上局势的此消彼长。

FIFA World Cup Games 将这一挑战收敛为一个精炼而结构化的数据集，让每一场保留的赛事都具备完整的比赛级证据链。足球转播天然包含丰富的多模态信号：

- 具备连续战术与时间上下文的长时视频；
- 射门、控球率、犯规、角球、传球与红黄牌等球队级统计数据；
- 首发阵容、替补名单与球队阵型；
- 源自专业赛事页面的进球、吃牌、换人、进攻与比赛进程文字时间线；
- 场馆、上座人数、裁判、天气与赛事阶段等背景元数据；
- 可与最终赛果对照分析的赛前预测投票数据；
- 便于定位和获取原始全场转播的 YouTube 元数据。

通过将完整比赛视频与结构化足球标注打通，FIFA World Cup Games 可有力支撑长视频推理、体育数据分析、多模态检索、时序预测、赛事问答以及足球智能体等前沿研究。

## 数据集概览

FIFA World Cup Games 包含顶层索引文件 `meta.jsonl`，以及按每场比赛独立组织的文件夹。每个赛事目录内均包含元数据、技术统计、事件时间线、阵容信息与赛前预测投票。

### 核心统计

| 统计项 | 数值 |
| --- | --- |
| 索引的 YouTube 视频记录 | 40 |
| 结构化比赛目录 | 40 |
| 覆盖世界杯届次 | 7 届（1998 年法国世界杯至 2022 年卡塔尔世界杯） |
| 涉及国家队数量 | 25 |
| 事件时间线总行数 | 3,543 |
| 单场事件行数范围 | 4 至 465 行，平均 88.6 行 |
| 覆盖赛事阶段 | 小组赛、1/8 决赛、1/4 决赛、半决赛、决赛 |
| 统计指标种类 | 22 项球队级统计指标 |
| 视频分发方式 | 不包含视频本体，仅提供 YouTube ID 与链接 |

### 届次分布

| 世界杯届次 | 索引视频数 | 结构化比赛数 |
| --- | ---: | ---: |
| 2022 卡塔尔 | 8 | 8 |
| 2018 俄罗斯 | 10 | 10 |
| 2014 巴西 | 8 | 8 |
| 2010 南非 | 3 | 3 |
| 2006 德国 | 5 | 5 |
| 2002 韩日 | 4 | 4 |
| 1998 法国 | 2 | 2 |

### 赛事阶段分布

| 赛事阶段 | 结构化比赛数 |
| --- | ---: |
| 小组赛（Group stage） | 20 |
| 1/8 决赛（8th finals） | 8 |
| 1/4 决赛（Quarter-finals） | 5 |
| 半决赛（Semi-finals） | 2 |
| 决赛（Final） | 5 |

## `meta.jsonl`

`meta.jsonl` 是顶层的视频与外部信息页索引，每一行对应一场保留的 YouTube 比赛记录。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `video_id` | string | YouTube 视频 ID |
| `url` | string | YouTube 观看链接 |
| `title` | string | 原始或轻度清洗后的 YouTube 视频标题 |
| `teams` | list[string] | 解析出的对阵双方球队 |
| `world_cup` | string | 世界杯届次，例如 `2022 Qatar` |
| `match_info_url` | string | 关联的 Soccer365 赛事详情页链接 |

一条典型的元数据示例如下：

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

## 数据集目录结构

所有结构化比赛数据存放在 `games/` 目录下，目录名依据年份、赛事阶段与对阵球队采用稳定、可读的命名规范。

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

目录命名规则为：

```text
YYYY-stage-TeamA-vs-TeamB
```

例如：

```text
2022-final-Argentina-vs-France
2014-semi-finals-Brazil-vs-Germany
2018-group-stage-Germany-vs-Mexico
```

本仓库不包含已下载的视频文件，用户可在符合许可的前提下使用 `video_id` 或 `url` 自行获取对应视频。

## 比赛元数据（`metadata.json`）

每个 `metadata.json` 文件将源 YouTube 视频与规范化后的比赛上下文信息关联起来。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `source_video.id` | string | YouTube 视频 ID |
| `source_video.url` | string | YouTube 观看链接 |
| `source_video.title` | string | 清洗后的比赛标题 |
| `source_video.date` | string | 比赛日期（可用时为 `YYYY-MM-DD` 格式） |
| `match_info.home_team` | string | 赛事源页面列出的主队 / 第一支球队 |
| `match_info.away_team` | string | 赛事源页面列出的客队 / 第二支球队 |
| `match_info.stage` | string | 赛事阶段 |
| `match_info.datetime` | string | 源页面记录的比赛日期时间字符串 |
| `match_info.stadium` | string | 球场名称 |
| `match_info.location` | string | 球场所在城市与国家 |
| `match_info.temperature` | string | 源页面记录的气温（可用时） |
| `match_info.weather` | string | 天气描述（可用时） |
| `match_info.viewers` | string | 现场观众人数 |
| `match_info.referees` | list[string] | 裁判组成员名单（可用时） |
| `soccer365_url` | string | 源赛事页面链接 |

一份典型的元数据文件如下：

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

## 比赛技术统计（`stats.json`）

每个 `stats.json` 文件记录球队级别的赛后技术统计。由于早期比赛的源页面披露字段较少，不同场次包含的指标集合可能略有差异。

常见统计指标包括：

| 统计字段 | 说明 |
| --- | --- |
| `Expected Goals (xG)` | 预期进球数（主要见于近年赛事） |
| `Shots` | 总射门次数 |
| `Shots on Target` | 射正次数 |
| `Saves` | 门将扑救次数 |
| `Possession %` | 控球率百分比 |
| `Corners` | 角球次数 |
| `Fouls` | 犯规次数 |
| `Offsides` | 越位次数 |
| `Yellow Cards` | 黄牌数 |
| `Red cards` | 红牌数 |
| `Attacks` | 源页面统计的进攻回合数 |
| `Dangerous Attacks` | 源页面统计的威胁进攻次数 |
| `Passes` | 总传球次数 |
| `Pass Accuracy %` | 传球成功率百分比 |
| `Free Kicks` | 任意球次数 |
| `Throw-ins` | 界外球次数 |
| `Crosses` | 传中次数 |
| `Tackles` | 抢断次数 |

一份典型的技术统计文件如下：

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

## 事件时间线（`events.json`）

每个 `events.json` 文件保存源自赛事页面的文字事件时间线。若源页面提供详细文字直播，各条记录按时间先后顺序排列；早期场次则可能仅包含关键赛事事件的精简列表。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `minute` | string | 比赛分钟数或源页面时间标记 |
| `type` | string | 源页面事件类型代码，如 `whistle`、`goal`、`subst`、`yc`、`rc` |
| `description` | string | 人类可读的事件文字描述 |

一段典型的事件序列示例如下：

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

请注意，该字段应作为文字事件时间线使用，而非帧级精准对齐的官方追踪数据流。

## 阵容与赛前预测投票

每个 `lineups.json` 文件记录双方首发球员、替补名单与球队阵型。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `<team>.starting` | list[object] | 首发 11 人名单 |
| `<team>.substitutes` | list[object] | 替补席名单 |
| `number` | string | 球衣号码 |
| `name` | string | 球员姓名 |
| `formation.<team>` | string | 球队阵型，例如 `4-3-3` |

每个 `prediction.json` 文件记录源页面在赛前收集的用户预测投票，包括主胜、平局与客胜的得票占比及票数。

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

## 构建流程

数据集通过一套强调来源可追溯与场次级准确性的多阶段抓取与清洗流水线构建而成。

### 1. 播放列表提取

流水线以 YouTube FIFA 世界杯完整赛事播放列表 `PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y` 为起点，提取视频 ID、链接、标题以及球队/年份线索。

### 2. 赛事信息规范化

从 YouTube 标题中解析球队名称与世界杯届次，统一别名映射（例如将 `Korea Republic` 规范化为 `South Korea`），并将各届赛事映射为一致的标签（如 `2022 Qatar`、`2018 Russia`、`2002 Korea/Japan`）。

### 3. 外部赛事页面关联

在能够高置信度识别对应场次的前提下，将每条视频记录关联至 Soccer365 的官方赛事页面。

### 4. 结构化数据抓取

针对成功关联的场次，抓取结构化比赛元数据、球场信息、观众人数、裁判名单、阵容与阵型、球队统计、文字事件时间线以及赛前预测投票数据。

### 5. 目录级打包组织

将结构化数据按“一场比赛一个目录”的方式归档，使用稳定且直观的文件夹命名规则。

### 6. 终审校验

对每个结构化比赛目录执行文件完整性检查，确保每一场保留的赛事均包含 `metadata.json`、`stats.json`、`events.json`、`lineups.json` 与 `prediction.json` 五个核心文件。

## 快速开始

安装基础依赖：

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

从 Hugging Face 加载顶层元数据：

```python
from datasets import load_dataset

repo_id = "choucsan/FIFA_World_Cup_Games"
dataset = load_dataset(repo_id, data_files="meta.jsonl")
records = dataset["train"]

print(records[0])
```

在本地读取一场结构化比赛的数据：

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

在符合许可的情况下自行下载 YouTube 视频：

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2022-final-Argentina-vs-France/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=ORzHdV_NVnQ"
```

请务必确保视频的下载与使用严格遵守 YouTube 服务条款、相关版权法规及所在机构的科研合规要求。

## 应用场景

FIFA World Cup Games 可支持多种研究与工程应用方向。

| 应用场景 | FIFA World Cup Games 的价值 |
| --- | --- |
| 长视频理解 | 支撑对 90 分钟以上足球转播、加时赛与点球大战的长程推理 |
| 事件定位 | 将文字事件时间线与进球、换人、红黄牌、扑救、进攻及比赛阶段对齐 |
| 视觉检索 | 支持通过文本查询检索进球、角球、犯规、换人与战术配合片段 |
| 时序预测 | 支持下一事件预测、比赛走势建模、比分演进与赛前预期偏差分析 |
| 多模态问答 | 融合视频证据、技术统计、阵容阵型、事件文本、场馆与赛事阶段背景 |
| 足球智能体 | 为智能体提供全场上下文，支持赛事检索、战术问答、进程总结与球探式报告生成 |
| AI 裁判研究 | 支持犯规/红黄牌理解、争议事件核验、裁判辅助流程与基于规则的判罚辅助实验 |
| 自动集锦生成 | 支持识别进球、红牌、绝杀、点球大战、逆转及经典世界杯瞬间 |
| 体育数据分析 | 支持阵型分析、球队级统计对比、跨届次趋势洞察与历史经典战役复盘 |

## 相关链接

- **Hugging Face：** [huggingface.co/datasets/choucsan/FIFA_World_Cup_Games](https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games)
- **YouTube 播放列表：** [PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y](https://www.youtube.com/playlist?list=PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y)

## 引用与联系方式

如果 FIFA World Cup Games 对你的研究或项目有所帮助，欢迎链接回数据集主页。如有疑问、勘误或合作意向，请联系 [choucisan@gmail.com](mailto:choucisan@gmail.com)。
