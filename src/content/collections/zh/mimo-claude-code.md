---
title: "MIMO Claude Code Traces 1K"
description: "由 MiMo-V2.5-Pro 生成的 1,017 条完整 Claude Code 风格编程智能体轨迹数据集，涵盖工具调用、推理字段、调试、重构、Shell 工作流与各类软件工程任务。"
pubDate: 2026-06-22
platform: "Hugging Face"
tags: ["数据集", "编程智能体", "智能体轨迹", "软件工程", "强化学习", "Claude Code"]
image: /assets/collections/mimo-claude-code/claude-code.webp
githubUrl: "https://github.com/choucisan/mimo-claude-code-traces-1k"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k"
---

# MIMO Claude Code Traces 1K：编程智能体完整执行轨迹数据集

**MIMO Claude Code Traces 1K** 是一个开源的 Claude Code 风格编程智能体轨迹数据集，包含由 **MiMo-V2.5-Pro** 生成的 **1,017 条完整轨迹**。每条轨迹完整记录了用户编程任务、多轮对话消息、工具 Schema 定义、助手推理字段（thinking）、工具调用、工具返回结果，以及模型名称、任务类别、耗时、费用、Token 用量与是否调用工具等丰富元数据。

本数据集面向编程智能体（Code Agent）相关研究，适用于工具使用模仿学习、编程智能体蒸馏、监督微调（SFT）、轨迹建模、推理与工具调用对齐，以及软件工程行为评测等方向。

![MiMo-V2.5-Pro 基准评测结果](/assets/collections/mimo-claude-code/bench.png)

## 为什么构建 MIMO Claude Code Traces

现代编程智能体早已不只是“代码补全器”。它们需要查阅文件、执行 Shell 命令、修改代码、从工具报错中恢复、在超长上下文中持续推理，并跨越多个回合逐步完善解决方案。要训练和评估这类复杂行为，仅仅依靠孤立的“单轮问答对”远远不够。

MIMO Claude Code Traces 将这一研究问题具象化为 Claude Code 风格环境下采集的完整智能体轨迹。软件工程智能体的真实工作流天然包含以下要素：

- 多轮任务拆解与渐进式迭代实现；
- 文件读取、编辑、全局搜索与 Shell 命令执行；
- 工具调用规划以及命令失败后的诊断恢复；
- 调试排错、代码重构、API 集成与 DevOps 运维流程；
- 跨代码、日志与中间观测结果的长上下文推理；
- 便于开展效率敏感分析的 Token、费用与耗时元数据。

通过保留完整的事件流而非仅仅保存最终答案，本数据集为研究编程智能体在解决真实问题时的逐步行为提供了高保真的数据支撑。

## 模型与生成环境

所有轨迹均由 MiMo 发布时能力最强的旗舰模型 **`mimo-v2.5-pro`** 生成。MiMo-V2.5-Pro 是一款**总参数量 1.02T、激活参数量 42B 的混合专家（MoE）模型**，采用混合注意力架构，并支持高达 **1M Token 的超长上下文窗口**。

该模型专为智能体工作负载、复杂软件工程与长程规划任务而设计，在超长上下文下依然具备出色的指令遵循与连贯推理能力。在支持工具调用的运行框架中，它能够稳定维持数百甚至上千次工具调用的复杂执行轨迹。

![MiMo-V2.5-Pro Token 效率表现](/assets/collections/mimo-claude-code/efficiency.png)

本数据集生成于典型的智能体编程环境中，配备了 `Bash`、`Read`、`Write`、`Edit`、`Glob`、`Grep`、`TodoWrite` 以及规划辅助工具。整个构建流程累计消耗约 **400M Token**；公开发布的轨迹元数据中记录了约 **127.2M Token 的使用统计**（涵盖输入、缓存读取与输出 Token 字段）。

## 数据集概览

每个 `.jsonl` 文件保存一条完整的 Claude Code 风格事件流，按任务类别组织在 `session/` 目录下。

### 核心统计

| 统计项 | 数值 |
| --- | ---: |
| 轨迹总数 | 1,017 |
| JSONL 文件总数 | 1,017 |
| 生成模型 | `mimo-v2.5-pro` |
| 构建总 Token 预算 | 约 400M tokens |
| 元数据记录的 Token 总量 | 127,236,485 |
| Claude Code 风格事件总行数 | 15,046 |
| 对话消息总数 | 11,995 |
| 助手工具调用总次数 | 5,271 |
| 工具返回结果消息数 | 5,271 |
| 包含工具调用的轨迹数 | 859 |
| 包含推理字段的轨迹数 | 1,017 |
| 记录的总轮次（Turns） | 4,932 |
| 记录的总执行时长 | 约 20.5 小时 |
| 记录的 API 费用总计 | $163.89 |

### 记录的 Token 用量明细

| Token 字段 | 数量 |
| --- | ---: |
| `input_tokens` | 8,033,778 |
| `cache_read_input_tokens` | 117,286,784 |
| `cache_creation_input_tokens` | 0 |
| `output_tokens` | 1,915,923 |
| **记录的 Token 总计** | **127,236,485** |

## 数据集目录结构

数据集由顶层 README 与按任务类别划分的子目录组成，每个子目录存放对应编程智能体任务的 JSONL 轨迹文件。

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

## 任务类别分布

数据集广泛覆盖算法实现、代码生成、调试排错、代码重构、Shell/DevOps、Hugging Face 轨迹、数据处理以及高强度推理类编程任务。

| 类别 | 轨迹数 | 消息数 | 工具调用数 | 含工具轨迹数 | 轮次数 |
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
| **总计** | **1,017** | **11,995** | **5,271** | **859** | **4,932** |

### 各类别 Token 用量与成本

| 类别 | 记录 Token 总量 | 输出 Token | 总耗时（ms） | 费用（USD） |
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

## 工具调用统计

MIMO Claude Code Traces 完整记录了显式的工具调用行为，既包含成功执行，也保留了工具报错信息。这使其非常适合用来训练模型掌握“何时调用工具”“如何从失败调用中恢复”以及“如何将 Shell/文件操作与自然语言推理有机结合”。

| 工具名称 | 调用次数 |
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
| **总计** | **5,271** |

每条轨迹均附带可用工具的完整 Schema 定义。常见的 Claude Code 风格工具清单包括：

```text
Task, AskUserQuestion, Bash, CronCreate, CronDelete, CronList, Edit,
EnterPlanMode, EnterWorktree, ExitPlanMode, ExitWorktree, Glob, Grep,
NotebookEdit, Read, ScheduleWakeup, Skill, TaskOutput, TaskStop,
TodoWrite, WebFetch, WebSearch, Write
```

## 事件流 Schema 结构

`session/<category>/` 下的每个 `.jsonl` 文件代表一条 Claude Code 风格事件流，每行对应一个事件。

常见顶层字段包括：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `type` | string | 事件类型，如 `mode`、`permission-mode`、`user`、`assistant`、`last-prompt`、`system` |
| `sessionId` | string | 会话唯一标识符 |
| `uuid` | string | 事件 UUID；若原始记录缺失，则在格式转换时确定性生成 |
| `parentUuid` | string/null | 父事件 UUID，用于还原消息链拓扑关系 |
| `timestamp` | string | 事件时间戳 |
| `cwd` | string | 轨迹记录或规范化后的工作目录 |
| `version` | string | 数据集转换/版本标记 |
| `message` | object | 用户、助手或工具返回消息载荷 |

助手（`assistant`）事件采用 Claude 风格的消息内容块结构：

| 内容块类型 | 说明 |
| --- | --- |
| `text` | 助手的自然语言回复 |
| `thinking` | 原始轨迹中的推理思考内容 |
| `tool_use` | 工具调用块，包含 `id`、`name` 与 `input` |

工具执行输出以 `user` 事件形式表示，其 `message.content` 中包含通过 `tool_use_id` 关联的 `tool_result` 内容块。

### 事件类型数量分布

| 事件类型 | 数量 |
| --- | ---: |
| `mode` | 1,017 |
| `permission-mode` | 1,017 |
| `user` | 6,288 |
| `assistant` | 4,690 |
| `last-prompt` | 1,017 |
| `system` | 1,017 |
| **总计** | **15,046** |

### 事件行示例

```json
{"type":"mode","mode":"normal","sessionId":"7469deea-7e45-4732-8f06-9666d52052d4"}
{"type":"user","message":{"role":"user","content":"Implement Kahn's algorithm for topological sort..."},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":null}
{"type":"assistant","message":{"model":"mimo-v2.5-pro","role":"assistant","content":[{"type":"thinking","thinking":"..."},{"type":"text","text":"Let me explore the codebase."},{"type":"tool_use","id":"call_...","name":"Bash","input":{"command":"ls /data/agent/choucisan"}}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
{"type":"user","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"call_...","content":"...","is_error":false}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
```

由于原始采集数据未包含完整的 Claude Code 运行时信封（envelope），部分字段经过了规范化重构。具体而言，`uuid`、`parentUuid`、`requestId`、`cwd`、`version` 与 `gitBranch` 为转换阶段确定性生成的字段，而非原始 Claude Code 运行时产生的字段。

## 项目亮点

- **完整执行轨迹**：每个文件均保留完整的编程智能体事件流，而非仅截留最终答案。
- **全量推理过程**：全部 1,017 条轨迹均包含助手的推理思考字段。
- **高频工具交互**：859 条轨迹包含工具调用，累计 5,271 次助手工具调用。
- **标准 Claude Code 风格格式**：遵循业界熟悉的 `assistant`、`user`、`tool_use` 与 `tool_result` 轨迹结构。
- **广泛的任务覆盖**：囊括算法、调试、重构、Shell/DevOps、API 集成、数据处理与高难度数学编程题。
- **效率与成本元数据**：保留 Token 用量、耗时与费用字段，支撑成本与延迟感知的智能体建模。
- **真实纠错与恢复行为**：保留工具报错、编辑失败、文件缺失与 Shell 诊断输出，助力研究智能体鲁棒性。

## 快速开始

直接从 Hugging Face 加载数据集：

```python
from datasets import load_dataset

repo_id = "choucsan/mimo-claude-code-traces-1k"
dataset = load_dataset(repo_id, data_files="session/**/*.jsonl")

print(dataset["train"][0])
```

读取本地 JSONL 文件：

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

统计工具调用频次：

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

## 应用场景

MIMO Claude Code Traces 可广泛应用于多项研究与工程开发场景。

| 应用场景 | MIMO Claude Code Traces 的价值 |
| --- | --- |
| 编程智能体蒸馏 | 将 `mimo-v2.5-pro` 的智能体行为蒸馏至更小规模的代码模型 |
| 监督微调（SFT） | 使用“任务到完整轨迹”数据训练编程助手 |
| 工具调用预测 | 学习何时调用 Shell、读取、写入、编辑、检索或规划类工具 |
| 推理与工具对齐 | 将助手的思考内容与紧随其后的工具决策进行对齐训练 |
| 离线强化学习 | 为工具使用型编程智能体策略学习提供完整轨迹 |
| 奖励模型训练 | 支撑围绕工具选择、编辑质量与任务完成度的轨迹级与步骤级偏好建模 |
| 调试与排错研究 | 完整保留失败命令、Shell 诊断、工具报错及纠错恢复过程 |
| 重构与代码清理 | 捕捉多步骤代码库编辑与渐进式质量优化流程 |
| Shell 与 DevOps 工作流 | 涵盖命令行操作、文件排查与实时执行反馈 |
| 成本感知型智能体 | 借助 Token、耗时与费用元数据开展效率优化建模 |
| 评测框架验证 | 测试轨迹解析器、函数调用策略及 Claude Code 风格日志消费组件 |

## 数据质量说明

- `session/<category>/` 中的每个文件均为一条独立的 Claude Code 风格 JSONL 事件流。
- 所有发布轨迹均标注 `metadata.model = "mimo-v2.5-pro"`。
- 全部 1,017 条轨迹均包含推理字段。
- 其中 859 条轨迹包含至少一次工具调用。
- 工具输出中可能出现报错、编辑失败、文件不存在或 Shell 诊断信息；这些内容被刻意保留，因为它们对训练智能体的纠错恢复能力极具价值。
- 本数据集收录的是模型生成的编程智能体轨迹，而非经人工审核的生产级补丁；在将其作为标准答案（ground truth）前请自行验证代码正确性。
- 事件流由规范化后的轨迹记录转换生成，部分 Claude Code 信封字段为确定性重建字段，因为原始采集记录不包含原生运行时 UUID 或本地框架元信息。
- 助手 `message.usage` 中记录的 Token 统计反映的是日志中的轨迹用量，不包含更广泛数据集构建流程中额外消耗的全部 Token。

## 相关链接

- **GitHub：** [github.com/choucisan/mimo-claude-code-traces-1k](https://github.com/choucisan/mimo-claude-code-traces-1k)
- **Hugging Face：** [huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k](https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k)

## 引用与联系方式

如果 MIMO Claude Code Traces 对你的研究或项目有所帮助，欢迎链接回数据集主页。如有疑问、勘误或合作意向，请联系 [choucisan@gmail.com](mailto:choucisan@gmail.com)。
