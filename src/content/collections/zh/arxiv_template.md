---
title: "OneThree arXiv 模板"
description: "面向 arXiv 论文、技术报告与项目手稿的可复用 LaTeX 模板，内置自定义标题区、作者与单位排版、资源链接块、首页配图、参考文献及附录支持。"
pubDate: 2026-06-30
platform: "GitHub"
tags: ["LaTeX 模板", "arXiv", "研究论文", "技术报告", "学术写作", "开源"]
image: /assets/collections/arxiv_template/arXiv.jpeg
githubUrl: "https://github.com/choucisan/arXiv-Template"
---

# OneThree arXiv 模板：简洁现代的研究论文 LaTeX 模板

**OneThree arXiv 模板**是一款专为 **arXiv 论文、技术报告、项目手稿与研究草稿**设计的可复用 LaTeX 模板。它提供精致的论文版式，内置自定义标题区、作者与机构排版、资源链接块、首页导览图（Teaser）、分章节占位文件、参考文献配置及附录支持。

该模板面向希望快速产出清晰、现代学术文稿的研究者、学生与项目团队，无需每次从零搭建 LaTeX 工程。核心写作流程保持极致轻量：编辑 `paper.tex`、替换占位图片、更新各章节文件，然后直接编译。

## 为什么构建这个模板

现代科研项目往往需要一份比普通论文更丰富的呈现载体。一篇规范的预印本或技术报告通常包含项目主页、代码仓库、数据集链接、高质量首页大图、清晰的章节结构，以及用于补充实验和实现细节的附录。

OneThree arXiv 模板将这些常见要素打包成一个紧凑、易复用的工程结构：

- **开箱即用的论文 LaTeX 结构**，适配 arXiv 风格文稿与技术报告；
- **自定义文档类**，统一管理标题、页眉、字体、图注、配色与摘要样式；
- **多作者与机构编号排版**，轻松应对多单位合作论文；
- **资源链接区**，集中展示项目主页、GitHub、Hugging Face 等相关资源；
- **首页导览图（Teaser）**，直观呈现项目核心视觉亮点；
- **分章节独立文件**，便于多人协作与 Git 版本控制；
- **内置参考文献与附录配置**，满足完整学术写作需求。

它的设计刻意保持克制与简洁：只需替换占位内容、保持目录结构稳定，即可一键编译成稿。

## 功能特性

### 论文版式

| 特性 | 说明 |
|---|---|
| **自定义标题区** | 为项目型研究论文打造的精致首页标题样式 |
| **作者排版** | 支持多位作者及对应的机构角标编号 |
| **机构信息块** | 清晰规整的学术单位排版 |
| **摘要框** | 通过自定义文档类实现的独立摘要展示区域 |
| **资源链接块** | 紧凑排布项目主页、GitHub、Hugging Face 等外链 |
| **页眉 Logo** | 通过 `onethree.cls` 支持左上角自定义 Logo |

### 写作结构

| 特性 | 说明 |
|---|---|
| **分章节管理** | 各论文章节拆分至 `sections/` 目录，便于维护与并行编辑 |
| **首页导览图** | 预置首页大图占位路径 `pngs/image.png` |
| **章节占位图** | 预置方法、数据、训练、推理与实验章节的配图占位文件 |
| **参考文献配置** | 基于 `main.bib` 与标准 BibTeX 引用命令 |
| **附录支持** | 内置附录文件用于存放补充实验与材料 |

### 编译流程

| 特性 | 说明 |
|---|---|
| **`latexmk` 构建** | 单条 `latexmk` 命令即可完成编译 |
| **PDF 输出** | 自动生成 `paper.pdf` |
| **轻量依赖** | 纯标准 LaTeX 工作流，无需任何前端构建工具 |
| **版本控制友好** | 正文拆分为多个精简 `.tex` 文件，便于代码审查与合并 |

## 项目结构

```text
arXiv-Template/
├── paper.tex                 # Main entry point
├── onethree.cls              # Custom document class
├── main.bib                  # Bibliography entries
├── sections/
│   ├── introduction.tex
│   ├── modeldesign.tex
│   ├── data.tex
│   ├── modeltraining.tex
│   ├── inference.tex
│   ├── experiments.tex
│   ├── application.tex
│   ├── conclusion.tex
│   └── appendix.tex
├── assets/
│   ├── onethree_logo.jpeg
│   ├── arXiv.jpeg
│   └── ...                   # Fonts, icons, bibliography style, and assets
└── pngs/
    ├── image.png             # First-page teaser image
    ├── image1.png
    ├── image2.png
    ├── image3.png
    └── image4.png
```

## 快速开始

### 环境准备

- 可正常工作的 LaTeX 发行版
- `latexmk`

### 编译论文

使用以下命令编译文稿：

```bash
latexmk -pdf -interaction=nonstopmode -halt-on-error paper.tex
```

生成的 PDF 文件为：

```text
paper.pdf
```

## 编辑论文内容

绝大多数项目级元信息都在 `paper.tex` 中修改。

### 标题、作者与机构

```tex
\title{Paper Title: Concise Subtitle Describing the Main Contribution}

\author[1]{First Author}
\author[1,2]{Second Author}
\author[2]{Third Author}

\affiliation[1]{Institution One}
\affiliation[2]{Institution Two}
```

### 摘要

在 `paper.tex` 中更新摘要块：

```tex
\abstract{
...
}
```

### 资源链接

默认资源链接为占位地址：

| 资源 | 默认占位链接 |
|---|---|
| Project | `https://choucisan.github.io` |
| GitHub | `https://github.com/choucisan` |
| Hugging Face | `https://huggingface.co/choucsan` |

在 `paper.tex` 的 `\checkdata[Resources]` 块中将其替换为你的实际地址。

## 图片与插图

首页导览图位于：

```text
pngs/image.png
```

默认的章节占位图位于：

```text
pngs/image1.png
pngs/image2.png
pngs/image3.png
pngs/image4.png
```

你可以保持相同文件名直接覆盖替换，也可以修改 `paper.tex` 以及 `sections/` 下对应文件中的 `\includegraphics` 路径。

默认按宽度插入图片：

```tex
\includegraphics[width=0.98\linewidth]{pngs/image.png}
```

这种方式可保持图片原始宽高比，让插图替换过程简单直观。

## 自定义配置

### 替换 Logo

左上角页眉 Logo 位于：

```text
assets/onethree_logo.jpeg
```

如需替换，将你的 Logo 放入 `assets/` 目录，并修改 `onethree.cls` 中的 `firststyle` 页眉设置：

```tex
\includegraphics[width=40mm]{assets/your-logo.pdf}
```

如果新 Logo 的宽高比不同，请相应调整宽度参数。

### 编辑章节

模板默认包含以下章节文件：

| 文件 | 用途 |
|---|---|
| `sections/introduction.tex` | 引言与研究动机 |
| `sections/modeldesign.tex` | 方法或系统设计 |
| `sections/data.tex` | 数据集或数据构建流程 |
| `sections/modeltraining.tex` | 模型训练配置 |
| `sections/inference.tex` | 推理或部署细节 |
| `sections/experiments.tex` | 实验与评测结果 |
| `sections/application.tex` | 应用场景与案例 |
| `sections/conclusion.tex` | 总结与展望 |
| `sections/appendix.tex` | 附录与补充材料 |

你可以根据实际需要在 `paper.tex` 中自由编辑、重命名、增删或调整章节顺序。

### 参考文献

将文献条目添加到 `main.bib`，并使用标准 BibTeX 命令引用：

```tex
\cite{sample_reference}
```

模板默认采用以下参考文献配置：

```tex
\bibliographystyle{plainnat}
\bibliography{main}
```

## 项目亮点

- **可复用的 LaTeX 模板**：适用于 arXiv 论文、技术报告、项目手稿与研究草稿。
- **高完成度首页排版**：集成自定义标题、作者栏、摘要框、资源链接与首页导览图。
- **分章节写作体验**：让长篇论文的编辑、审阅与协作维护更加轻松。
- **集中式文档类封装**：`onethree.cls` 统一控制版式、字体、配色、图注、标题区、页眉与附录风格。
- **预置插图占位**：默认提供首页图与章节占位图，方便快速搭出完整稿件原型。
- **参考文献即插即用**：已预先配置好 `main.bib` 与 `plainnat` 样式。
- **完全开源**：为科研团队与独立作者提供务实可靠的写作起点。

## 注意事项

本模板刻意保留了轻量的占位文本与图片，请在正式投稿或公开发布前全部替换为你的实际内容。

由于页眉保留了原始的 Logo 与首页间距样式，LaTeX 编译时可能会提示一条 `fancyhdr` 的 `headheight` 警告，该警告不影响正常生成 PDF。

## 相关链接

- **GitHub：** [github.com/choucisan/arXiv-Template](https://github.com/choucisan/arXiv-Template)
- **arXiv：** [arxiv.org](https://arxiv.org)
- **模板参考：** ByteDance Seed

## 致谢

模板风格参考自 ByteDance Seed。

占位配图来自 [Unsplash](https://unsplash.com)。
