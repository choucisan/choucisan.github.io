---
title: "ICCV Papers"
description: "Ein umfassender ICCV-Paper-Datensatz von 2013 bis heute mit Metadaten, Abstracts, BibTeX-Einträgen, Download-Links und vollständigen PDF-Dateien für die Computer-Vision-Forschung."
pubDate: 2026-05-17
platform: "Hugging Face"
tags: ["Datensatz", "Computer Vision", "Forschungspapiere", "ICCV", "OCR"]
image: /assets/collections/iccv_paper/iccv.jpeg
githubUrl: "https://github.com/choucisan/CVpaper"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/ICCV_Papers"
---

# ICCV Papers: Ein umfassender Datensatz für Computer-Vision-Literatur

**ICCV Papers** ist ein quelloffener Datensatz, der Beiträge der IEEE/CVF International Conference on Computer Vision von **ICCV 2013 bis heute** zusammenführt. Er umfasst Paper-Metadaten, Abstracts, BibTeX-Einträge, originale PDF-Download-Links sowie strukturiert abgelegte Volltext-PDFs.

Die ICCV zählt zu den renommiertesten Konferenzen im Bereich Computer Vision. Gemeinsam mit CVPR und ECCV bildet sie einen zentralen Schauplatz, um Fortschritte bei Objekterkennung, Bildsegmentierung, 3D-Rekonstruktion, Videoverständnis, visueller Erkennung, multimodalem Lernen und generativen Vision-Systemen zu verfolgen.

## Warum es ICCV Papers gibt

Die Computer-Vision-Literatur wächst rapide, und auf der ICCV hat sich über mehr als ein Jahrzehnt moderner Deep-Learning-Forschung eine Vielzahl einflussreicher Arbeiten angesammelt. Wer diese Literatur im großen Maßstab auswerten möchte, steht oft vor wiederholtem Scraping, Metadatenbereinigung, Zitations-Parsing und PDF-Verwaltung.

ICCV Papers bietet eine strukturierte Ressource für Forschende, Studierende sowie Entwicklerinnen und Entwickler, die ICCV-Literatur programmatisch verarbeiten möchten. Der Datensatz eignet sich unter anderem für:

- den Aufbau von Werkzeugen für Literaturrecherche und Papersuche;
- die Analyse von Thementrends über einzelne ICCV-Jahrgänge hinweg;
- den Aufbau von Zitations-, Autoren- und Institutionsnetzwerken;
- die Extraktion von Text, Abbildungen, Tabellen oder Gleichungen aus PDFs;
- das Training von Retrieval-, Zusammenfassungs- und Question-Answering-Systemen;
- den Vergleich von Forschungsrichtungen über CVPR, ICCV und ECCV hinweg.

## Überblick über den Datensatz

Der Datensatz umfasst **9.145 Paper** von **ICCV 2013 bis heute** und wird fortlaufend aktualisiert, sobald neue ICCV-Tagungsbände erscheinen. Die Daten sind nach Jahrgängen gegliedert, wobei jeder Jahrgang Metadaten und PDF-Dateien enthält.

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `title` | string | Titel des Papers |
| `authors` | string | Kommagetrennte Liste der Autorinnen und Autoren |
| `abstract` | string | Abstract des Papers |
| `pdf_path` | string | Relativer Pfad zur heruntergeladenen PDF-Datei |
| `download_url` | string | Direkte CVF-Open-Access-PDF-URL |
| `bibtex` | string | BibTeX-Zitationsstring |

Ein typischer Metadateneintrag sieht wie folgt aus:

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

## Datensatzstruktur

Jeder ICCV-Jahrgang ist als eigener Ordner abgelegt. Metadaten liegen im JSONL-Format vor, und die PDFs befinden sich im jeweiligen Jahresordner.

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

## Erstellungs-Pipeline

Der Datensatz entsteht über eine systematische Pipeline, die CVF-Open-Access-Tagungsbände in strukturierte Metadaten und herunterladbare Paper-Dateien überführt.

### 1. Web-Scraping

Paper-Listen werden aus dem Repositorium [CVF Open Access](https://openaccess.thecvf.com) gesammelt. In diesem Schritt werden die Detailseiten der einzelnen Beiträge und die originalen PDF-Links für jeden ICCV-Jahrgang ermittelt.

### 2. Metadaten-Extraktion

Die Pipeline parst die Paper-Seiten, um Titel, Autorenlisten, PDF-Links und BibTeX-Zitationen zu extrahieren. Die gewonnenen Angaben werden in jahresbezogene JSONL-Dateien normalisiert.

### 3. Abruf der Abstracts

Abstracts werden von den jeweiligen Detailseiten abgerufen und den passenden Metadateneinträgen zugeordnet. Dadurch lässt sich der Datensatz für semantische Suche, Zusammenfassung und Themenanalyse nutzen, ohne zuvor alle PDFs vollständig parsen zu müssen.

### 4. URL-Generierung und PDF-Zugriff

Direkte PDF-Download-URLs werden aus den originalen CVF-Open-Access-Seiten erzeugt. Jeder Metadatensatz behält sowohl den lokalen `pdf_path` als auch die originale `download_url`, sodass sich die Quell-PDF jederzeit leicht abrufen oder überprüfen lässt.

### 5. Datenvalidierung

Im abschließenden Schritt werden Datenintegrität, Feldkonsistenz und Dateiorganisation überprüft, damit jeder ICCV-Jahrgang derselben Struktur folgt und sich zuverlässig programmatisch laden lässt.

## Schnellstart

Installieren Sie die grundlegenden Abhängigkeiten:

```bash
pip install huggingface_hub requests
```

Laden Sie die Metadaten für ein bestimmtes ICCV-Jahr von Hugging Face herunter:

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

Laden Sie ein Paper-PDF über die originale CVF-Open-Access-URL herunter:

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

## Anwendungsbereiche

ICCV Papers unterstützt sowohl wissenschaftliche Rechercheabläufe als auch angewandte Machine-Learning-Systeme.

| Anwendung | Wie ICCV Papers hilft |
| --- | --- |
| Literaturrecherche | Ermöglicht großskalige Suche und Filterung über ICCV-Paper hinweg |
| Trendanalyse | Unterstützt jahrgangsweise Analysen von Themen und Methoden in der Computer Vision |
| Text-Retrieval | Liefert Titel, Abstracts und PDFs für semantische Suchsysteme |
| Zusammenfassung | Stellt Abstracts und vollständige PDFs für Zusammenfassungs-Pipelines bereit |
| Zitationsanalyse | Enthält BibTeX-Einträge zum Aufbau von Zitationsgraphen |
| Wissensgraphen | Hilft dabei, Paper, Autorinnen und Autoren, Themen, Konferenzen und Methoden zu verknüpfen |
| PDF-Verarbeitung | Unterstützt Volltextextraktion, OCR, Abbildungsextraktion und Layoutanalyse |
| Empfehlungssysteme | Ermöglicht Paper-Empfehlungen auf Basis von Titel, Abstract oder PDF-Inhalt |

## Datenquelle

Der Datensatz basiert auf den offiziellen Tagungsbänden von [CVF Open Access](https://openaccess.thecvf.com). CVF Open Access stellt die originalen Paper-Seiten, Abstracts, PDF-Links und Zitationsinformationen bereit, aus denen diese Sammlung aufgebaut ist.

## Links

- **GitHub:** [github.com/choucisan/CVpaper](https://github.com/choucisan/CVpaper)
- **Hugging Face:** [huggingface.co/datasets/choucsan/ICCV_Papers](https://huggingface.co/datasets/choucsan/ICCV_Papers)
- **CVF Open Access:** [openaccess.thecvf.com](https://openaccess.thecvf.com)

## Zitation und Kontakt

Wenn ICCV Papers Ihre Arbeit unterstützt, verlinken Sie gerne auf das Repository oder die Datensatzseite. Für Fragen, Anregungen oder Zusammenarbeit wenden Sie sich an [choucisan@gmail.com](mailto:choucisan@gmail.com).
