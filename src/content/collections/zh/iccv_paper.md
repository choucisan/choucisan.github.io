---
title: "ICCV 论文数据集"
description: "涵盖 2013 年至今的完整 ICCV 论文数据集，包含元数据、摘要、BibTeX 引用、原文下载链接及完整论文 PDF，助力计算机视觉研究。"
pubDate: 2026-05-17
platform: "Hugging Face"
tags: ["数据集", "计算机视觉", "学术论文", "ICCV", "OCR"]
image: /assets/collections/iccv_paper/iccv.jpeg
githubUrl: "https://github.com/choucisan/CVpaper"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/ICCV_Papers"
---

# ICCV Papers：面向计算机视觉文献研究的综合论文数据集

**ICCV Papers** 是一个开源数据集，收录了自 **ICCV 2013 至今**的 IEEE/CVF 国际计算机视觉大会（ICCV）论文，涵盖论文元数据、摘要、BibTeX 引文条目、官方 PDF 下载链接以及按年份整理好的完整论文 PDF 文件。

ICCV 是计算机视觉领域最具声望的顶级学术会议之一。它与 CVPR、ECCV 共同构成了追踪目标检测、图像分割、三维重建、视频理解、视觉识别、多模态学习以及生成式视觉系统前沿进展的核心阵地。

## 为什么构建 ICCV Papers

计算机视觉文献正以惊人的速度增长，ICCV 在过去十余年的现代深度学习浪潮中积累了大量极具影响力的研究成果。要以规模化方式处理这些文献，研究者往往不得不反复投入时间进行网页抓取、元数据清洗、引文解析与 PDF 文件整理。

ICCV Papers 为需要以编程方式处理 ICCV 文献的研究者、学生与开发者提供了结构化的即用资源，适用于：

- 构建文献综述与学术论文检索工具；
- 分析跨年份 ICCV 研究主题的演进趋势；
- 构建引文网络、作者合作网络与研究机构网络；
- 从 PDF 中提取正文、插图、表格与数学公式；
- 训练学术检索、自动摘要与文献问答系统；
- 横向对比 CVPR、ICCV 与 ECCV 的研究方向演进。

## 数据集概览

数据集共收录自 **ICCV 2013 至今的 9,145 篇论文**，并随新一届 ICCV 论文集发布持续更新。数据按年份分目录组织，每个年份包含对应的元数据文件与 PDF 文件。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `title` | string | 论文标题 |
| `authors` | string | 以逗号分隔的作者列表 |
| `abstract` | string | 论文摘要 |
| `pdf_path` | string | 已下载 PDF 文件的相对路径 |
| `download_url` | string | CVF Open Access 官方 PDF 直链 |
| `bibtex` | string | BibTeX 引用字符串 |

一条典型的元数据示例如下：

```json
{
  "title": "3D Scene Understanding by Voxel-CRF",
  "authors": "Byung-Soo Kim, Pushmeet Kohli, Silvio Savarese",
  "abstract": "Scene understanding is an important yet very challenging problem in computer vision...",
  "pdf_path": "2013/pdf/Kim_3D_Scene_Understanding_2013_ICCV_paper.pdf",
  "download_url": "https://openaccess.thecvf.com/content_iccv_2013/papers/Kim_3D_Scene_Understanding_2013_ICCV_paper.pdf",
  "bibtex": "@InProceedings{Kim_2013_ICCV,author = {Kim, Byung-Soo and Kohli, Pushmeet and Savarese, Silvio},title = {3D Scene Understanding by Voxel-CRF},booktitle = {Proceedings of the IEEE International Conference on Computer Vision (ICCV)},month = {December},year = {2013}}"
}
```

## 数据集目录结构

每一届 ICCV 均以独立年份文件夹存储，元数据采用 JSONL 格式，论文 PDF 存放在对应年份目录中。

```text
ICCV_Papers/
├── 2013/
│   ├── pdf/
│   │   ├── paper1.pdf
│   │   ├── paper2.pdf
│   │   └── ...
│   └── meta.jsonl
├── 2015/
│   ├── pdf/
│   └── meta.jsonl
├── 2017/
│   ├── pdf/
│   └── meta.jsonl
└── ...
```

## 构建流程

数据集通过一套系统化流水线构建，将 CVF Open Access 会议论文集转化为结构化元数据与可下载的论文文件。

### 1. 网页抓取

从 [CVF Open Access](https://openaccess.thecvf.com) 仓库抓取历年 ICCV 论文列表，定位每篇论文的详情页与原始 PDF 链接。

### 2. 元数据提取

解析论文页面，提取标题、作者列表、PDF 链接与 BibTeX 引文记录，并将结果规范化保存为按年份划分的 JSONL 文件。

### 3. 摘要获取

逐一从论文详情页抓取摘要并关联至对应元数据条目。这样无需先解析完整 PDF，即可直接开展语义搜索、摘要生成与主题分析。

### 4. 链接生成与 PDF 获取

基于官方 CVF Open Access 页面生成直接可访问的 PDF 下载链接。每条元数据同时保留本地相对路径 `pdf_path` 与原始地址 `download_url`，便于按需拉取或核验源 PDF。

### 5. 数据校验

最后对数据完整性、字段一致性与目录组织结构进行统一校验，确保每一届 ICCV 数据规范一致，可直接通过程序批量加载。

## 快速开始

安装基础依赖：

```bash
pip install huggingface_hub requests
```

从 Hugging Face 下载指定年份的 ICCV 元数据：

```python
from huggingface_hub import hf_hub_download
import json

year = "2013"
meta_path = hf_hub_download(
    repo_id="choucsan/ICCV_Papers",
    filename=f"{year}/meta.jsonl",
    repo_type="dataset",
)

papers = []
with open(meta_path, "r", encoding="utf-8") as f:
    for line in f:
        papers.append(json.loads(line))

print(f"Loaded {len(papers)} ICCV {year} papers")
```

通过原始 CVF Open Access 链接下载论文 PDF：

```python
import os
import requests

os.makedirs(f"iccv_{year}_pdfs", exist_ok=True)

paper = papers[0]
response = requests.get(paper["download_url"])
response.raise_for_status()

filename = os.path.basename(paper["pdf_path"])
with open(f"iccv_{year}_pdfs/{filename}", "wb") as f:
    f.write(response.content)

print(f"Downloaded: {filename}")
```

## 应用场景

ICCV Papers 可同时服务于学术研究工作流与应用型机器学习系统。

| 应用场景 | ICCV Papers 的价值 |
| --- | --- |
| 文献调研 | 支持在历年 ICCV 论文中进行大规模发现与筛选 |
| 趋势分析 | 支持按年份统计和分析计算机视觉研究主题与方法演进 |
| 文本检索 | 提供标题、摘要与全文 PDF，助力构建语义检索引擎 |
| 论文摘要 | 为自动摘要流水线提供高质量摘要与论文原文 |
| 引文分析 | 内置规范 BibTeX 记录，便于构建引文关系图 |
| 知识图谱 | 助力串联论文、作者、研究主题、会议与方法实体 |
| PDF 解析 | 支持全文抽取、OCR 识别、插图提取与版面分析任务 |
| 论文推荐 | 支持基于标题、摘要或全文内容的论文推荐系统 |

## 数据来源

本数据集整理自官方 [CVF Open Access](https://openaccess.thecvf.com) 会议论文集，所有原始论文页面、摘要、PDF 链接与引文信息均来源于此。

## 相关链接

- **GitHub：** [github.com/choucisan/CVpaper](https://github.com/choucisan/CVpaper)
- **Hugging Face：** [huggingface.co/datasets/choucsan/ICCV_Papers](https://huggingface.co/datasets/choucsan/ICCV_Papers)
- **CVF Open Access：** [openaccess.thecvf.com](https://openaccess.thecvf.com)

## 引用与联系方式

如果 ICCV Papers 对你的研究或项目有所帮助，欢迎链接回代码仓库或数据集主页。如有疑问、建议或合作意向，请联系 [choucisan@gmail.com](mailto:choucisan@gmail.com)。
