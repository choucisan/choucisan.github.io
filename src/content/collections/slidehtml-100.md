---
title: "SlideHTML-100"
description: "A curated multimodal dataset of 100 self-contained HTML presentation templates and 934 pixel-accurate rendered 1080p PNG slides, built for model post-training, AI agents, and code-to-slide generation."
pubDate: 2026-12-14
platform: "Hugging Face"
tags: ["Dataset", "HTML", "Multimodal", "AI Agents", "Post-Training", "Design-to-Code"]
image: /assets/collections/slidehtml-100/cover.png
githubUrl: "https://github.com/choucisan/SlideHTML-100"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/SlideHTML-100"
modelscopeUrl: "https://modelscope.cn/datasets/choucisan/SlideHTML-100"
---

# SlideHTML-100: 100 Self-Contained HTML Slide Templates & 934 Rendered Slides

**SlideHTML-100** is an open-source multimodal dataset of **100 standalone, offline-runnable HTML presentation templates** paired with **934 pixel-accurate rendered slide images** (`1920×1080` for 16:9 decks; `810×1080` for 3:4 social cards). Released under the **MIT License**, the dataset is designed to bridge executable frontend code and high-craft visual presentation design for **model post-training**, **AI agents**, and **Design-to-Code** research.

![SlideHTML-100 Showcase Preview](/assets/collections/slidehtml-100/preview.gif)

## Why SlideHTML-100 Exists

Presentation generation is rapidly shifting from brittle binary `.pptx` XML toward **executable HTML/CSS/SVG** — where visual layouts are expressive, human-readable, versionable, and directly verifiable inside a browser. However, clean, diverse, self-contained HTML presentation corpora with paired rendered ground-truth slides remain scarce.

**SlideHTML-100** addresses this gap by organizing **100 curated slide templates** across **6 distinct visual categories** into independent, offline-openable folders (`templates/<template_id>/`). Every template bundles its own stylesheets, scripts, local assets, open-source metric-compatible typography (SIL-OFL Carlito where needed), standardized `template.json` metadata, and page-by-page rendered PNG screenshots (`slides/slide_01.png`, ...).

## Dataset Overview

| Category | Style Family | Templates | Rendered Slides | Representative Coverage |
| --- | --- | ---: | ---: | --- |
| `bht` | Editorial & Design | 34 | 351 | Editorial, brutalist, retro, minimalist & agency slide decks |
| `full-decks` | Scenario Decks | 15 | 119 | Pitch decks, tech sharing, product launch, weekly reports & social cards |
| `academic` | Academic & Research | 13 | 231 | Conference talks, lab meetings, paper presentations & 54-slide lectures |
| `gen` | Creative Themes | 10 | 106 | Business, lifestyle, arcade, festival, travel & storytelling themes |
| `presentation` | Stage & Speech | 5 | 104 | Chinese ink, Greek academy, state enterprise, sunny cards & TED talk |
| `single-page` | Single-Page Layouts | 23 | 23 | Architecture, charts (bar/line/pie/radar), code, diff, Gantt, KPI & mindmap |
| **Total** | **6 Categories** | **100** | **934** | **52 EN · 21 ZH · 27 Bilingual** |

### Key Highlights

- **100% Self-Contained & Offline-Ready:** Every template resolves all assets locally — double-click `index.html` or render deterministically in headless Chrome with zero broken links.
- **Strict Code-to-Visual Alignment:** All 934 slides are rendered at their true native design proportions with entrance animations and data charts settled to their final visible states.
- **Multi-Granularity Structure:** Ranges from single-page chart and diagram primitives to 54-slide academic lectures, spanning English (`52`), Chinese (`21`), and bilingual (`27`) typography.
- **Dataset Viewer Ready:** Ships with root-level `metadata.jsonl` (934 slide-level rows compatible with Hugging Face `imagefolder`) and `templates.jsonl` (100 template-level records).

## Research & Engineering Use Cases

### 1. Model Post-Training (SFT, RLVR & Preference Optimization)
- **Visual-to-Code SFT:** Train Vision-Language Models (VLMs) and multimodal code models on paired 1080p slide visuals and clean, self-contained HTML/CSS/SVG code.
- **Verifiable Visual RL (RLVR / GRPO):** Because every deck renders deterministically in headless Chrome, models can be optimized against automated visual and DOM verifiers (perceptual similarity, bounding-box overflow checks, text overlap/clipping audits, and contrast scoring).
- **Aesthetic Reward Modeling & DPO:** Compare multi-style renditions of shared topics (such as 5 visual interpretations in `presentation/*` and 34 curated design systems in `bht/*`) to construct preference pairs and aesthetic critics.

### 2. AI Agents & Browser-in-the-Loop Slide Synthesis
- **Style Retrieval & Skill Banks:** Plug the 100-template collection and structured `template.json` metadata directly into presentation agents for style retrieval, layout planning, and few-shot grounding.
- **Edit-Render-Inspect-Repair Loops:** Benchmark coding and computer-use agents on closed-loop visual debugging — modifying HTML decks, inspecting browser screenshots, diagnosing overflow or alignment flaws, and patching CSS.
- **Long-Horizon Deck Coherence:** Evaluate multi-slide narrative flow and stylistic consistency across full 10–54 slide decks rather than isolated single-slide prompts.

### 3. Code Generation & Design-to-Code
- **Slide-to-HTML Reconstruction:** Covers real-world frontend primitives including CSS Grid/Flexbox, absolute-positioned research layouts, inline SVG charts (bar, line, pie, radar, Gantt, mindmap), and declarative slide engines (`<deck-stage>`).
- **Cross-Style Transfer & Refactoring:** Migrate structured content across visual design systems while maintaining hierarchy and 16:9 canvas bounds.
- **Bilingual Typography Grounding:** Benchmarks CJK/Latin line breaking, font-metric fidelity, and mixed-script balance across English, Chinese, and bilingual decks.

## Quick Start

### Load with Hugging Face `datasets`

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

### Download Full Dataset

```python
# Hugging Face
from huggingface_hub import snapshot_download
local_dir = snapshot_download(repo_id="choucsan/SlideHTML-100", repo_type="dataset")

# ModelScope
from modelscope.hub.snapshot_download import snapshot_download
local_dir = snapshot_download("choucisan/SlideHTML-100", repo_type="dataset")
```

## Links

- **GitHub:** [github.com/choucisan/SlideHTML-100](https://github.com/choucisan/SlideHTML-100)
- **Hugging Face:** [huggingface.co/datasets/choucsan/SlideHTML-100](https://huggingface.co/datasets/choucsan/SlideHTML-100)
- **ModelScope:** [modelscope.cn/datasets/choucisan/SlideHTML-100](https://modelscope.cn/datasets/choucisan/SlideHTML-100)
- **Full 1080p Showcase Video:** [`media/promo.mp4`](https://github.com/choucisan/SlideHTML-100/blob/main/media/promo.mp4)

## Attribution & License

Released under the **MIT License**. Many templates, visual systems, and design foundations in **SlideHTML-100** originate from or are inspired by the open-source community — including [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates), [html-ppt-skill](https://github.com/lewislulu/html-ppt-skill), Google's SIL-OFL Carlito font, and public academic talk reproductions. Sincere thanks to all open-source authors, designers, researchers, and developers whose work made this collection possible.

## Contact

For questions, corrections, or collaboration requests:
[choucisan@gmail.com](mailto:choucisan@gmail.com)
