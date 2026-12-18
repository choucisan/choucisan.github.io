---
title: "SlideHTML-100"
description: "精选 100 套独立可离线运行的 HTML 演示文稿模板与 934 张像素级精准渲染的 1080p PNG 幻灯片多模态数据集，面向模型后训练、AI 智能体与代码生成幻灯片研究。"
pubDate: 2026-12-14
platform: "Hugging Face"
tags: ["数据集", "HTML", "多模态", "AI 智能体", "后训练", "设计转代码"]
image: /assets/collections/slidehtml-100/cover.png
githubUrl: "https://github.com/choucisan/SlideHTML-100"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/SlideHTML-100"
modelscopeUrl: "https://modelscope.cn/datasets/choucisan/SlideHTML-100"
---

# SlideHTML-100：100 套独立 HTML 幻灯片模板与 934 张高保真渲染页

**SlideHTML-100** 是一个开源多模态数据集，收录了 **100 套独立封装、可完全离线运行的 HTML 演示文稿模板**，并配套 **934 张像素级精准渲染的幻灯片图像**（16:9 演示文稿为 `1920×1080`，3:4 社交卡片为 `810×1080`）。数据集采用 **MIT License** 开源发布，致力于打通可执行前端代码与高水准视觉演示设计之间的桥梁，服务于**模型后训练（Post-Training）**、**AI 智能体**以及 **Design-to-Code（设计转代码）**研究。

![SlideHTML-100 精选预览](/assets/collections/slidehtml-100/preview.gif)

## 为什么构建 SlideHTML-100

演示文稿生成正迅速从脆弱复杂的二进制 `.pptx` XML 转向**可执行的 HTML/CSS/SVG**——后者不仅视觉表现力更强、人类可读、天然支持 Git 版本控制，还能在浏览器中直接完成像素级验证。然而，干净、多样、自包含且配有逐页渲染真值图像的 HTML 演示文稿语料仍然非常稀缺。

**SlideHTML-100** 填补了这一空白：它将横跨 **6 大视觉类别**的 **100 套精选幻灯片模板**整理为彼此独立、可直接离线打开的目录（`templates/<template_id>/`）。每套模板均内置所需的样式表、脚本、本地素材、开源度量兼容字体（按需内置 SIL-OFL Carlito）、标准化 `template.json` 元数据，以及逐页渲染的 PNG 截图（`slides/slide_01.png` 等）。

## 精选示例

### [何恺明 · NeurIPS 2024](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-neurips)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-1.jpg" alt="何恺明 NeurIPS 2024 — 第 1 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-5.jpg" alt="何恺明 NeurIPS 2024 — 第 5 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-7.jpg" alt="何恺明 NeurIPS 2024 — 第 7 页" loading="lazy" />
</div>

> 高保真 HTML 复刻何恺明 NeurIPS 2024 研讨会特邀报告——克制清晰的学术排版、三维 ResNet 损失地形可视化与定制研究演进时间轴。

### [何恺明 · CVPR 2025](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-cvpr)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-1.jpg" alt="何恺明 CVPR 2025 — 第 1 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-4.jpg" alt="何恺明 CVPR 2025 — 第 4 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-5.jpg" alt="何恺明 CVPR 2025 — 第 5 页" loading="lazy" />
</div>

> 极简风格的 MIT/CVPR 2025 学术演讲模板，包含端到端识别与生成对比流程图以及内联矢量等轴测嵌入立方体图示。

### [Mean Flows · 一步生成式建模](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-flow)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-1.jpg" alt="Mean Flows — 第 1 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-2.jpg" alt="Mean Flows — 第 2 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-3.jpg" alt="Mean Flows — 第 3 页" loading="lazy" />
</div>

> 凝练利落的 5 页论文报告模板，融合 CMU/MIT 学术封面排印、带标注的速度场公式推导以及 1-NFE 定性生成对比网格。

### [InternVideo3 · 论文报告](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__internvideo3)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-1.jpg" alt="InternVideo3 — 第 1 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-9.jpg" alt="InternVideo3 — 第 9 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-21.jpg" alt="InternVideo3 — 第 21 页" loading="lazy" />
</div>

> 25 页多模态视频智能体学术报告，直观呈现 KV-Cache 下一个词元预测机制、M²LA 注意力转换流程与长上下文吞吐基准对比。

### [WebGym · 论文报告](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__webgym)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/webgym-1.jpg" alt="WebGym — 第 1 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-10.jpg" alt="WebGym — 第 10 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-20.jpg" alt="WebGym — 第 20 页" loading="lazy" />
</div>

> 24 页视觉网页智能体论文演示，结合基准覆盖旭日图、在线强化学习训练曲线与清晰规整的消融实验表格。

### [OneThree · 长上下文智能体课程讲义](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__onethree-lecture)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-1.jpg" alt="OneThree 讲义 — 第 1 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-4.jpg" alt="OneThree 讲义 — 第 4 页" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-38.jpg" alt="OneThree 讲义 — 第 38 页" loading="lazy" />
</div>

> 54 页高校课程讲义套组，配备 OneThree 标志性蓝色章节强调视觉、可编辑矢量 Token 构成条形图以及分步 KV 缓存原理图示。

## 数据集概览

| 类别 | 风格系列 | 模板数 | 渲染页数 | 代表性覆盖场景 |
| --- | --- | ---: | ---: | --- |
| `bht` | 编辑与设计美学 | 34 | 351 | 杂志编辑风、粗野主义、复古、极简与设计机构演示文稿 |
| `full-decks` | 实战场景整套模板 | 15 | 119 | 商业路演、技术分享、产品发布、工作周报与社交卡片 |
| `academic` | 学术与科研报告 | 13 | 231 | 顶会演讲、组会汇报、论文展示与 54 页高校课程讲义 |
| `gen` | 创意主题系列 | 10 | 106 | 商业、生活方式、街机游戏、节日庆典、旅行与故事叙事 |
| `presentation` | 舞台与演讲风格 | 5 | 104 | 水墨国风、古希腊学园、国企政务、晴朗卡片与 TED 演讲风 |
| `single-page` | 单页信息与图表原语 | 23 | 23 | 架构图、统计图表（柱状/折线/饼图/雷达）、代码、Diff、甘特图、KPI 与思维导图 |
| **总计** | **6 大类别** | **100** | **934** | **52 套英文 · 21 套中文 · 27 套中英双语** |

### 核心亮点

- **100% 自包含且完全离线可用**：每套模板所有依赖资源均本地打包——双击 `index.html` 或在无头 Chrome 中确定性渲染，零断链、零外网依赖。
- **严格的代码—视觉像素对齐**：全部 934 页均按原生设计比例渲染，入场动画与数据图表均已稳定落定至最终可见状态。
- **多粒度结构与多语种排版**：从单页图表与信息图原语延伸至 54 页深度学术讲义，全面涵盖英文（`52`）、中文（`21`）与双语（`27`）排印场景。
- **开箱适配 Dataset Viewer**：根目录内置 `metadata.jsonl`（934 条幻灯片级记录，兼容 Hugging Face `imagefolder`）与 `templates.jsonl`（100 条模板级清单）。

## 研究与工程应用场景

### 1. 模型后训练（SFT、RLVR 与偏好优化）
- **视觉到代码监督微调（Visual-to-Code SFT）**：利用成对的 1080p 渲染页面与干净、自包含的 HTML/CSS/SVG 源码，训练视觉语言模型（VLM）与多模态代码模型。
- **可验证视觉强化学习（RLVR / GRPO）**：由于每套演示文稿都能在无头 Chrome 中确定性渲染，模型可直接对接自动化视觉与 DOM 验证器进行优化（包括感知相似度、边界框溢出检测、文本重叠/裁切审计以及色彩对比度评分）。
- **审美奖励建模与 DPO**：利用同一主题的多风格演绎（例如 `presentation/*` 中的 5 套不同视觉诠释，以及 `bht/*` 中的 34 套精选设计体系）构造高质量偏好对与审美评审模型。

### 2. AI 智能体与“浏览器在环”幻灯片合成
- **风格检索与技能库（Skill Banks）**：将 100 套模板与结构化 `template.json` 元数据直接接入演示文稿智能体，支撑风格检索、版式规划与少样本参考接地。
- **编辑—渲染—检查—修复闭环**：在闭环视觉调试任务上评测编程智能体与计算机操作智能体——修改 HTML 幻灯片、检视浏览器截图、诊断溢出或对齐缺陷，并精准修补 CSS。
- **长程整套文稿一致性**：在 10 至 54 页的完整演示文稿中评估多页叙事流与视觉风格一致性，而非仅停留在孤立的单页提示词。

### 3. 代码生成与设计转代码（Design-to-Code）
- **幻灯片到 HTML 像素级重建**：覆盖真实世界的前端布局原语，包括 CSS Grid/Flexbox、绝对定位科研版式、内联 SVG 图表（柱状、折线、饼图、雷达、甘特图、思维导图）以及声明式幻灯片引擎（`<deck-stage>`）。
- **跨风格迁移与重构**：在不同视觉设计体系之间迁移结构化内容，同时保持信息层级与 16:9 画布边界完整不溢出。
- **双语排印接地基准**：在纯英文、纯中文与中英混排演示文稿上全面评测 CJK/拉丁混排换行、字体度量保真度与视觉平衡。

## 快速开始

### 使用 Hugging Face `datasets` 加载

```python
from datasets import load_dataset

# Load slide-level view (934 rendered PNGs + metadata + html_path)
slides = load_dataset("choucsan/SlideHTML-100", name="slides", split="train")
print(slides[0]["template_id"], slides[0]["slide_index"], slides[0]["html_path"])
slides[0]["image"].show()

# Load template-level manifest (100 templates)
templates = load_dataset("choucsan/SlideHTML-100", name="templates", split="train")
print(len(templates), templates[0]["name"])
```

### 下载完整数据集

```python
# Hugging Face
from huggingface_hub import snapshot_download
local_dir = snapshot_download(repo_id="choucsan/SlideHTML-100", repo_type="dataset")

# ModelScope
from modelscope.hub.snapshot_download import snapshot_download
local_dir = snapshot_download("choucisan/SlideHTML-100", repo_type="dataset")
```

## 相关链接

- **GitHub：** [github.com/choucisan/SlideHTML-100](https://github.com/choucisan/SlideHTML-100)
- **Hugging Face：** [huggingface.co/datasets/choucsan/SlideHTML-100](https://huggingface.co/datasets/choucsan/SlideHTML-100)
- **ModelScope（魔搭社区）：** [modelscope.cn/datasets/choucisan/SlideHTML-100](https://modelscope.cn/datasets/choucisan/SlideHTML-100)
- **1080p 完整展示视频：** [`media/promo.mp4`](https://github.com/choucisan/SlideHTML-100/blob/main/media/promo.mp4)

## 致谢与开源协议

本数据集采用 **MIT License** 开源发布。**SlideHTML-100** 中的多套模板、视觉系统与设计基础源自或受启发于优秀的开源社区项目，包括 [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates)、[html-ppt-skill](https://github.com/lewislulu/html-ppt-skill)、Google 开源的 SIL-OFL Carlito 字体以及公开的学术演讲复刻作品。谨向所有促成本合集诞生的开源作者、设计师、研究者与开发者致以诚挚谢意。

## 联系方式

如有疑问、勘误或合作意向，欢迎联系：
[choucisan@gmail.com](mailto:choucisan@gmail.com)
