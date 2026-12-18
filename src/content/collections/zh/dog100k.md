---
title: "Dog100K"
description: "大规模高质量犬类图文对齐数据集，包含 103,508 组图文对，面向多模态学习、图文检索、图像描述与条件图像生成研究。"
pubDate: 2026-05-10
platform: "Hugging Face"
tags: ["数据集", "多模态", "视觉语言", "文生图", "图文检索"]
image: /assets/collections/dog100k/dog100k.jpeg
githubUrl: "https://github.com/choucisan/Dog100K"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/Dog100K"
---

# Dog100K：大规模犬类图文对齐数据集

**Dog100K** 是一个专注于犬类主题的开源图文对齐数据集，共包含 **103,508 组图文对**，面向图文检索、多模态表征学习、图像描述（Image Captioning）以及条件图像生成等研究任务而构建。

本数据集旨在提供一个聚焦单一主题、规模充足且语义丰富的视觉语言资源，帮助研究者深入探索视觉语言模型在不同犬种、姿态、场景、光照条件、拍摄视角以及人犬互动语境下的细粒度理解能力。

## 为什么构建 Dog100K

通用大规模图文数据集虽然覆盖面广，但往往难以针对某一个视觉细分领域开展深入、受控的研究。Dog100K 将范围聚焦到一个极具辨识度且视觉形态高度多样的类别——犬类。

这种领域聚焦的设定极具研究价值，因为犬类图像天然蕴含极为丰富的细粒度变化：

- 多样的品种、毛色、体型与毛发质感；
- 室内与户外等多元生活场景；
- 单只犬与多只犬同框的情形；
- 含有人物互动与不含人物的画面；
- 近景特写、动态抓拍与环境全景等构图视角；
- 包含细粒度语义细节的自然语言描述。

通过聚焦于单一主题类别，Dog100K 能够为多模态对齐、细粒度检索、描述质量评估以及条件图像生成提供更加可控的实验基准。

## 数据集概览

Dog100K 包含图像文件与 JSONL 格式标注文件，标注文件中的每一行对应一张图像及其结构化元数据。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `filename` | string | 图像文件名，例如 `00000001.jpg` |
| `has_human` | boolean | 画面中是否出现人物 |
| `multiple_dogs` | boolean | 画面中是否出现多只犬 |
| `scene` | string | 简短的场景概括描述 |
| `description` | string | 详细的自然语言图像描述 |

一条典型的标注示例如下：

```json
{
  "filename": "00000001.jpg",
  "has_human": false,
  "multiple_dogs": false,
  "scene": "bed with colorful blanket",
  "description": "A small dog with light-colored fur is sitting on a colorful blanket, wearing a light blue shirt. The dog has its mouth open and ears perked up, appearing alert and happy."
}
```

## 构建流程

数据集通过兼顾规模、质量与语义一致性的多阶段流水线构建而成。

![Dog100K 构建流程](/assets/collections/dog100k/dog100k-pipeline.png)

### 1. 数据采集

从多元渠道采集犬类图像，以提升在品种、场景、姿态、拍摄风格与环境条件上的覆盖广度，避免单一狭窄的视觉分布，使数据集更适用于稳健的模型训练与评测。

### 2. 质量过滤

围绕相关性、分辨率、画质与多样性对图像进行筛选，剔除低质量或无关样本，确保数据集适用于视觉语言建模与生成式学习任务。

### 3. 细粒度标注

为每张图像配对丰富的自然语言信息，包括可见的犬种视觉线索、动作姿态、所处场景、犬只数量以及是否包含人物。相比单一分类标签，这提供了更加丰富的监督信号。

### 4. 一致性校验

对标注内容进行复核与一致性检查。由于图文对齐任务对噪声文本与图文错配极为敏感，这一步骤对于保障数据质量至关重要。

## 项目亮点

- **大规模体量**：包含 103,508 组高质量图文对。
- **垂直领域聚焦**：专为以犬类为核心的细粒度多模态研究打造。
- **细粒度文本描述**：自然语言标注涵盖场景、动作、外观特征与上下文关系。
- **广泛的视觉多样性**：覆盖多样化的光照、背景、视角与构图形式。
- **开放获取**：通过 GitHub 与 Hugging Face 开源发布，便于学术研究与社区使用。

## 快速开始

直接从 Hugging Face 下载并解压数据集：

```python
from huggingface_hub import hf_hub_download
import zipfile

# Download zip file
zip_path = hf_hub_download(
    repo_id="choucsan/Dog100K",
    filename="Dog100K_data.zip",
    repo_type="dataset",
)

# Extract
with zipfile.ZipFile(zip_path, 'r') as z:
    z.extractall("Dog100K")
```

读取 JSONL 标注文件并加载对应图像：

```python
import json
from PIL import Image

# Load annotations
with open("Dog100K/Dog100K.jsonl", "r") as f:
    samples = [json.loads(line) for line in f]

# Load an image
sample = samples[0]
img = Image.open(f"Dog100K/data/{sample['filename']}")
print(sample["description"])
img.show()
```

## 应用场景

Dog100K 可广泛应用于多项多模态研究与开发任务。

| 应用场景 | Dog100K 的价值 |
| --- | --- |
| 图文检索 | 支持犬类图像与文本描述之间的跨模态细粒度检索 |
| 图像描述 | 提供高质量细粒度描述，用于训练或评测图像描述模型 |
| 条件图像生成 | 为文生图模型提供成对的细粒度提示词与犬类图像 |
| 多模态对比学习 | 支持 CLIP 风格视觉语言对齐的垂直领域可控实验 |
| 数据分布分析 | 便于研究犬种、场景、人物出现与多犬同框等属性分布 |

## 相关链接

- **GitHub：** [github.com/choucisan/Dog100K](https://github.com/choucisan/Dog100K)
- **Hugging Face：** [huggingface.co/datasets/choucsan/Dog100K](https://huggingface.co/datasets/choucsan/Dog100K)
- **夸克网盘：** [下载链接](https://pan.quark.cn/s/847c986bb883)

## 引用与联系方式

如果 Dog100K 对你的研究或项目有所帮助，欢迎链接回代码仓库或数据集主页。如有疑问、建议或合作意向，请联系 [choucisan@gmail.com](mailto:choucisan@gmail.com)。
