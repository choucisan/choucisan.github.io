---
title: "Dog100K"
description: "Ein großskaliger, hochwertiger Bild-Text-Alignment-Datensatz rund um Hunde mit 103.508 Bild-Text-Paaren für multimodales Lernen, Retrieval, Bildbeschreibung und bedingte Generierung."
pubDate: 2026-05-10
platform: "Hugging Face"
tags: ["Datensatz", "Multimodal", "Vision-Language", "Text-zu-Bild", "Bild-Text-Retrieval"]
image: /assets/collections/dog100k/dog100k.jpeg
githubUrl: "https://github.com/choucisan/Dog100K"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/Dog100K"
---

# Dog100K: Ein großskaliger Bild-Text-Alignment-Datensatz für Hunde

**Dog100K** ist ein quelloffener Bild-Text-Alignment-Datensatz mit Fokus auf Hunde. Er umfasst **103.508 Bild-Text-Paare** und wurde für Bild-Text-Retrieval, multimodales Repräsentationslernen, Bildbeschreibung (*Image Captioning*) und bedingte Bildgenerierung entwickelt.

Der Datensatz entstand, um eine fokussierte, umfangreiche und semantisch reichhaltige Ressource bereitzustellen, mit der sich untersuchen lässt, wie Vision-Language-Modelle Hunde über verschiedene Rassen, Posen, Szenen, Lichtverhältnisse, Perspektiven und menschliche Interaktionskontexte hinweg verstehen.



## Warum es Dog100K gibt

Allgemeine Bild-Text-Datensätze sind zwar mächtig, erschweren jedoch oft die vertiefte Untersuchung einer einzelnen visuellen Domäne. Dog100K grenzt den Fokus auf eine klar erkennbare und zugleich visuell äußerst vielfältige Kategorie ein: Hunde.

Dieses domänenspezifische Setting ist besonders aufschlussreich, weil Hundebilder von Natur aus große Variation bieten:

- verschiedene Rassen, Farben, Größen und Fellstrukturen;
- Innen- und Außenszenen;
- Aufnahmen mit einem einzelnen Hund und mit mehreren Hunden;
- Bilder mit oder ohne Menschen;
- Nahaufnahmen, Action-Fotos und Umgebungsszenen;
- natürlichsprachliche Beschreibungen mit feingranularen semantischen Details.

Durch die Konzentration auf eine einzige Kategorie ermöglicht Dog100K kontrolliertere Experimente zu multimodalem Alignment, Retrieval, Beschreibungsqualität und bedingter Generierung.

## Überblick über den Datensatz

Dog100K besteht aus Bilddateien und Annotationen im JSONL-Format. Jede Zeile der Annotationsdatei entspricht einem Bild samt seinen strukturierten Metadaten.

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `filename` | string | Dateiname des Bildes, z. B. `00000001.jpg` |
| `has_human` | boolean | Gibt an, ob ein Mensch im Bild zu sehen ist |
| `multiple_dogs` | boolean | Gibt an, ob mehrere Hunde im Bild zu sehen sind |
| `scene` | string | Kurze Szenenbeschreibung |
| `description` | string | Ausführliche natürlichsprachliche Beschreibung |

Eine repräsentative Annotation sieht wie folgt aus:

```json
{
  "filename": "00000001.jpg",
  "has_human": false,
  "multiple_dogs": false,
  "scene": "bed with colorful blanket",
  "description": "A small dog with light-colored fur is sitting on a colorful blanket, wearing a light blue shirt. The dog has its mouth open and ears perked up, appearing alert and happy."
}
```

## Erstellungs-Pipeline

Der Datensatz wird in einem mehrstufigen Prozess erstellt, der auf Umfang, Qualität und semantische Konsistenz ausgelegt ist.

![Dog100K-Erstellungs-Pipeline](/assets/collections/dog100k/dog100k-pipeline.png)

### 1. Datenerfassung

Hundebilder werden aus vielfältigen Quellen zusammengetragen, um eine breite Abdeckung über Rassen, Szenen, Posen, Bildstile und Umgebungsbedingungen hinweg zu erreichen. Ziel ist es, eine zu enge visuelle Verteilung zu vermeiden und den Datensatz für robustes Training und fundierte Evaluation nutzbar zu machen.

### 2. Qualitätsfilterung

Die Bilder werden nach Relevanz, Auflösung, visueller Qualität und Vielfalt gefiltert. Minderwertige oder irrelevante Beispiele werden aussortiert, damit der Datensatz für Vision-Language-Modellierung und generatives Lernen geeignet bleibt.

### 3. Feingranulare Annotation

Jedes Bild wird mit natürlichsprachlichen Angaben verknüpft – einschließlich rassebezogener visueller Merkmale (sofern erkennbar), Handlung, Szene, Anzahl der Hunde und Anwesenheit von Menschen. Dadurch entsteht ein deutlich reichhaltigeres Trainingssignal als bei einem einzelnen Klassenlabel.

### 4. Validierung

Die Annotationen werden auf Konsistenz geprüft und validiert. Dieser Schritt ist entscheidend, weil Bild-Text-Alignment-Datensätze empfindlich auf verrauschte Bildunterschriften und unpassende Beschreibungen reagieren.

## Highlights

- **Großer Umfang:** 103.508 Bild-Text-Paare.
- **Klarer Domänenfokus:** Ein konzentrierter Datensatz für hundeorientierte multimodale Forschung.
- **Feingranulare Beschreibungen:** Natürlichsprachliche Annotationen erfassen Szene, Handlung, Erscheinungsbild und Kontext.
- **Hohe Vielfalt:** Der Datensatz deckt unterschiedliche Lichtverhältnisse, Hintergründe, Perspektiven und Bildkompositionen ab.
- **Offener Zugang:** Der Datensatz steht über GitHub und Hugging Face für Forschung und Community zur Verfügung.

## Schnellstart

Laden Sie den Datensatz direkt von Hugging Face:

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

Sie können außerdem die JSONL-Annotationsdatei laden:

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

## Anwendungsbereiche

Dog100K lässt sich in verschiedenen Forschungs- und Entwicklungsbereichen einsetzen.

| Anwendung | Wie Dog100K hilft |
| --- | --- |
| Bild-Text-Retrieval | Unterstützt crossmodale Suche zwischen Hundebildern und Textbeschreibungen |
| Bildbeschreibung (*Image Captioning*) | Liefert feingranulare Beschreibungen zum Trainieren oder Evaluieren von Captioning-Systemen |
| Bedingte Bildgenerierung | Stellt gepaarte Text-Prompts und Hundebilder für Text-zu-Bild-Modelle bereit |
| Multimodales kontrastives Lernen | Ermöglicht fokussierte Experimente zum Vision-Language-Alignment im CLIP-Stil |
| Datensatzanalyse | Erlaubt Untersuchungen zu Verteilungen von Rassen, Szenen, menschlicher Präsenz und mehreren Hunden |

## Links

- **GitHub:** [github.com/choucisan/Dog100K](https://github.com/choucisan/Dog100K)
- **Hugging Face:** [huggingface.co/datasets/choucsan/Dog100K](https://huggingface.co/datasets/choucsan/Dog100K)
- **Quark Netdisk:** [Download-Link](https://pan.quark.cn/s/847c986bb883)

## Zitation und Kontakt

Wenn Dog100K Ihre Arbeit unterstützt, verlinken Sie gerne auf das Repository oder die Datensatzseite. Für Fragen, Anregungen oder Zusammenarbeit wenden Sie sich an [choucisan@gmail.com](mailto:choucisan@gmail.com).
