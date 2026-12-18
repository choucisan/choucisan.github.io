---
title: "SlideHTML-100"
description: "Ein kuratierter multimodaler Datensatz mit 100 eigenständigen HTML-Präsentationsvorlagen und 934 pixelgenau gerenderten 1080p-PNG-Folien – entwickelt für Modell-Post-Training, KI-Agenten und Code-zu-Folien-Generierung."
pubDate: 2026-12-14
platform: "Hugging Face"
tags: ["Datensatz", "HTML", "Multimodal", "KI-Agenten", "Post-Training", "Design-to-Code"]
image: /assets/collections/slidehtml-100/cover.png
githubUrl: "https://github.com/choucisan/SlideHTML-100"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/SlideHTML-100"
modelscopeUrl: "https://modelscope.cn/datasets/choucisan/SlideHTML-100"
---

# SlideHTML-100: 100 eigenständige HTML-Folienvorlagen & 934 gerenderte Folien

**SlideHTML-100** ist ein quelloffener multimodaler Datensatz aus **100 eigenständigen, offline lauffähigen HTML-Präsentationsvorlagen**, gepaart mit **934 pixelgenau gerenderten Folienbildern** (`1920×1080` für 16:9-Decks; `810×1080` für 3:4-Social-Cards). Veröffentlicht unter der **MIT-Lizenz**, schlägt der Datensatz eine Brücke zwischen ausführbarem Frontend-Code und anspruchsvollem visuellem Präsentationsdesign für **Modell-Post-Training**, **KI-Agenten** und **Design-to-Code**-Forschung.

![SlideHTML-100 Vorschau-Showcase](/assets/collections/slidehtml-100/preview.gif)

## Warum es SlideHTML-100 gibt

Die Erstellung von Präsentationen verlagert sich rapide von anfälligem binärem `.pptx`-XML hin zu **ausführbarem HTML/CSS/SVG** – wo visuelle Layouts ausdrucksstark, menschenlesbar, versionierbar und direkt im Browser verifizierbar sind. Saubere, vielfältige und eigenständige HTML-Präsentationskorpora mit zugehörigen gerenderten Ground-Truth-Folien sind bislang jedoch rar.

**SlideHTML-100** schließt diese Lücke, indem **100 kuratierte Folienvorlagen** aus **6 klar abgegrenzten visuellen Kategorien** in eigenständigen, offline öffnungsfähigen Ordnern (`templates/<template_id>/`) organisiert werden. Jede Vorlage bündelt ihre eigenen Stylesheets, Skripte, lokalen Assets, quelloffene metrikkompatible Typografie (SIL-OFL Carlito, wo benötigt), standardisierte `template.json`-Metadaten sowie seitenweise gerenderte PNG-Screenshots (`slides/slide_01.png`, …).

## Ausgewählte Beispiele

### [Kaiming He · NeurIPS 2024](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-neurips)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-1.jpg" alt="Kaiming He NeurIPS 2024 — Folie 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-5.jpg" alt="Kaiming He NeurIPS 2024 — Folie 5" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-7.jpg" alt="Kaiming He NeurIPS 2024 — Folie 7" loading="lazy" />
</div>

> Originalgetreue HTML-Nachbildung von Kaiming Hes NeurIPS-2024-Workshop-Vortrag – klare akademische Typografie, 3D-Visualisierungen von ResNet-Verlustlandschaften und maßgeschneiderte Forschungs-Zeitstrahl-Diagramme.

### [Kaiming He · CVPR 2025](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-cvpr)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-1.jpg" alt="Kaiming He CVPR 2025 — Folie 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-4.jpg" alt="Kaiming He CVPR 2025 — Folie 4" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-5.jpg" alt="Kaiming He CVPR 2025 — Folie 5" loading="lazy" />
</div>

> Minimalistische MIT/CVPR-2025-Präsentation mit End-to-End-Pipelines zu Erkennung vs. Generierung sowie einem inline gezeichneten isometrischen Vektor-Embedding-Würfel.

### [Mean Flows · One-step Generative Modeling](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-flow)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-1.jpg" alt="Mean Flows — Folie 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-2.jpg" alt="Mean Flows — Folie 2" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-3.jpg" alt="Mean Flows — Folie 3" loading="lazy" />
</div>

> Prägnante fünfseitige Paper-Präsentation, die CMU/MIT-Titeltypografie mit annotierten Geschwindigkeitsfeld-Gleichungen und qualitativen 1-NFE-Generierungsrastern verbindet.

### [InternVideo3 · Paper-Präsentation](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__internvideo3)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-1.jpg" alt="InternVideo3 — Folie 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-9.jpg" alt="InternVideo3 — Folie 9" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-21.jpg" alt="InternVideo3 — Folie 21" loading="lazy" />
</div>

> 25-seitiger multimodaler Video-Agenten-Vortrag zur Veranschaulichung von KV-Cache-Next-Token-Vorhersage, M²LA-Attention-Konvertierung und Langkontext-Durchsatz-Benchmarks.

### [WebGym · Paper-Präsentation](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__webgym)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/webgym-1.jpg" alt="WebGym — Folie 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-10.jpg" alt="WebGym — Folie 10" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-20.jpg" alt="WebGym — Folie 20" loading="lazy" />
</div>

> 24-seitige visuelle Web-Agenten-Präsentation, die Sunburst-Diagramme zur Benchmark-Abdeckung mit Online-RL-Trainingskurven und übersichtlichen Ablationstabellen kombiniert.

### [OneThree · Vorlesung zu Langkontext-Agenten](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__onethree-lecture)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-1.jpg" alt="OneThree Vorlesung — Folie 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-4.jpg" alt="OneThree Vorlesung — Folie 4" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-38.jpg" alt="OneThree Vorlesung — Folie 38" loading="lazy" />
</div>

> 54-seitiger universitärer Vorlesungsfoliensatz mit blauen OneThree-Kapitelakzenten, editierbaren Vektorbalken zur Token-Zusammensetzung und schrittweisen KV-Caching-Diagrammen.

## Überblick über den Datensatz

| Kategorie | Stilfamilie | Vorlagen | Gerenderte Folien | Typische Abdeckung |
| --- | --- | ---: | ---: | --- |
| `bht` | Editorial & Design | 34 | 351 | Editorial-, Brutalismus-, Retro-, Minimalismus- & Agentur-Decks |
| `full-decks` | Szenario-Decks | 15 | 119 | Pitch-Decks, Tech-Sharing, Produktlaunches, Wochenberichte & Social Cards |
| `academic` | Wissenschaft & Forschung | 13 | 231 | Konferenzvorträge, Lab-Meetings, Paper-Präsentationen & 54-seitige Vorlesungen |
| `gen` | Kreative Themen | 10 | 106 | Business-, Lifestyle-, Arcade-, Festival-, Reise- & Storytelling-Themen |
| `presentation` | Bühne & Vortrag | 5 | 104 | Chinesische Tusche, Griechische Akademie, Staatsunternehmen, sonnige Karten & TED-Talk |
| `single-page` | Einzelseiten-Layouts | 23 | 23 | Architektur, Diagramme (Balken/Linie/Kreis/Radar), Code, Diff, Gantt, KPI & Mindmap |
| **Gesamt** | **6 Kategorien** | **100** | **934** | **52 EN · 21 ZH · 27 Zweisprachig** |

### Zentrale Highlights

- **100 % eigenständig und offline nutzbar:** Jede Vorlage löst sämtliche Assets lokal auf – einfach `index.html` doppelklicken oder deterministisch in Headless Chrome ohne defekte Links rendern.
- **Strikte Übereinstimmung von Code und Visualisierung:** Alle 934 Folien werden in ihren exakten nativen Designproportionen gerendert, wobei Eingangsanimationen und Datendiagramme vollständig in ihrem sichtbaren Endzustand ausgerendert sind.
- **Mehrstufige Granularität:** Reicht von einzelnen Diagramm- und Grafik-Primitiven bis zu 54-seitigen akademischen Vorlesungen in englischer (`52`), chinesischer (`21`) und zweisprachiger (`27`) Typografie.
- **Sofort kompatibel mit dem Dataset Viewer:** Enthält im Wurzelverzeichnis `metadata.jsonl` (934 Zeilen auf Folienebene, kompatibel mit Hugging Face `imagefolder`) sowie `templates.jsonl` (100 Datensätze auf Vorlagenebene).

## Forschungs- und Engineering-Anwendungsfälle

### 1. Modell-Post-Training (SFT, RLVR & Präferenzoptimierung)
- **Visual-to-Code-SFT:** Training von Vision-Language-Modellen (VLMs) und multimodalen Code-Modellen auf gepaarten 1080p-Folienbildern und sauberem, eigenständigem HTML/CSS/SVG-Code.
- **Verifizierbares visuelles RL (RLVR / GRPO):** Da jedes Deck deterministisch in Headless Chrome gerendert wird, lassen sich Modelle gegen automatisierte visuelle und DOM-basierte Verifikatoren optimieren (perzeptuelle Ähnlichkeit, Bounding-Box-Überlaufprüfungen, Audits auf Textüberlappung und -abschneidung sowie Kontrastbewertung).
- **Ästhetische Reward-Modellierung & DPO:** Vergleich mehrerer stilistischer Umsetzungen desselben Themas (etwa 5 visuelle Interpretationen in `presentation/*` und 34 kuratierte Designsysteme in `bht/*`) zur Konstruktion von Präferenzpaaren und ästhetischen Bewertungsmodellen.

### 2. KI-Agenten & Browser-in-the-Loop-Foliensynthese
- **Stil-Retrieval & Skill-Banken:** Einbindung der 100-Vorlagen-Sammlung und der strukturierten `template.json`-Metadaten direkt in Präsentations-Agenten für Stil-Retrieval, Layoutplanung und Few-Shot-Grounding.
- **Edit-Render-Inspect-Repair-Schleifen:** Benchmarking von Coding- und Computer-Use-Agenten im geschlossenen visuellen Debugging-Kreislauf – HTML-Decks bearbeiten, Browser-Screenshots prüfen, Überläufe oder Ausrichtungsfehler diagnostizieren und CSS korrigieren.
- **Langfristige Deck-Kohärenz:** Bewertung von erzählerischem Fluss und stilistischer Konsistenz über vollständige Decks mit 10–54 Folien statt isolierter Einzelfolien-Prompts.

### 3. Codegenerierung & Design-to-Code
- **Folien-zu-HTML-Rekonstruktion:** Deckt reale Frontend-Primitive ab, darunter CSS Grid/Flexbox, absolut positionierte Forschungslayouts, Inline-SVG-Diagramme (Balken, Linien, Kreise, Radar, Gantt, Mindmap) sowie deklarative Folien-Engines (`<deck-stage>`).
- **Stilübergreifender Transfer & Refactoring:** Übertragung strukturierter Inhalte zwischen visuellen Designsystemen unter Wahrung von Informationshierarchie und 16:9-Canvas-Grenzen.
- **Zweisprachiges Typografie-Grounding:** Bewertet CJK-/Latein-Zeilenumbrüche, Schriftmetrik-Treue und ausgewogene gemischtsprachige Typografie über englische, chinesische und zweisprachige Decks hinweg.

## Schnellstart

### Laden mit Hugging Face `datasets`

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

### Gesamten Datensatz herunterladen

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
- **Vollständiges 1080p-Showcase-Video:** [`media/promo.mp4`](https://github.com/choucisan/SlideHTML-100/blob/main/media/promo.mp4)

## Urheberschaft & Lizenz

Veröffentlicht unter der **MIT-Lizenz**. Zahlreiche Vorlagen, visuelle Systeme und Designgrundlagen in **SlideHTML-100** stammen aus der Open-Source-Community oder sind von ihr inspiriert – darunter [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates), [html-ppt-skill](https://github.com/lewislulu/html-ppt-skill), Googles SIL-OFL-Schriftart Carlito sowie öffentliche Nachbildungen wissenschaftlicher Vorträge. Herzlicher Dank gilt allen Open-Source-Autorinnen und -Autoren, Designern, Forschenden und Entwicklerinnen und Entwicklern, deren Arbeit diese Sammlung ermöglicht hat.

## Kontakt

Für Fragen, Korrekturen oder Kooperationsanfragen:
[choucisan@gmail.com](mailto:choucisan@gmail.com)
