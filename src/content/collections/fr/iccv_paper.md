---
title: "Articles ICCV"
description: "Un jeu de données complet d'articles de la conférence ICCV de 2013 à aujourd'hui, incluant métadonnées, résumés, notices BibTeX, liens de téléchargement et PDF intégraux pour la recherche en vision par ordinateur."
pubDate: 2026-05-17
platform: "Hugging Face"
tags: ["Jeu de données", "Vision par ordinateur", "Articles de recherche", "ICCV", "OCR"]
image: /assets/collections/iccv_paper/iccv.jpeg
githubUrl: "https://github.com/choucisan/CVpaper"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/ICCV_Papers"
---

# Articles ICCV : un jeu de données complet pour la littérature en vision par ordinateur

**ICCV Papers** est un jeu de données open source rassemblant les articles de la conférence IEEE/CVF International Conference on Computer Vision, d'**ICCV 2013 à aujourd'hui**. Il inclut les métadonnées des articles, les résumés, les entrées BibTeX, les liens de téléchargement PDF d'origine et les fichiers PDF complets organisés par année.

ICCV est l'une des conférences les plus prestigieuses en vision par ordinateur. Aux côtés de CVPR et d'ECCV, elle constitue un rendez-vous central pour suivre les avancées en détection d'objets, segmentation d'images, reconstruction 3D, compréhension vidéo, reconnaissance visuelle, apprentissage multimodal et systèmes visuels génératifs.

## Pourquoi ICCV Papers existe

La littérature en vision par ordinateur croît rapidement, et ICCV a accumulé de nombreux articles majeurs sur plus d'une décennie de recherche moderne en apprentissage profond. Exploiter cette littérature à grande échelle impose souvent de répéter des tâches de collecte web, de nettoyage des métadonnées, d'analyse des citations et d'organisation de PDF.

ICCV Papers met à disposition une ressource structurée pour les chercheurs, étudiants et développeurs qui souhaitent travailler par programme sur la littérature ICCV. Il est utile pour :

- concevoir des outils de revue de littérature et de recherche d'articles ;
- analyser les tendances thématiques au fil des éditions d'ICCV ;
- construire des réseaux de citations, d'auteurs et d'institutions ;
- extraire du texte, des figures, des tableaux ou des équations depuis des PDF ;
- entraîner des systèmes de recherche d'information, de résumé automatique et de question-réponse ;
- comparer les orientations de recherche entre CVPR, ICCV et ECCV.

## Aperçu du jeu de données

Le jeu de données contient **9 145 articles** d'**ICCV 2013 à aujourd'hui** et est continuellement mis à jour à mesure que de nouveaux actes ICCV deviennent disponibles. Les données sont organisées par année, chaque année comprenant ses métadonnées et ses fichiers PDF.

| Champ | Type | Description |
| --- | --- | --- |
| `title` | string | Titre de l'article |
| `authors` | string | Liste des auteurs séparés par des virgules |
| `abstract` | string | Résumé de l'article |
| `pdf_path` | string | Chemin relatif vers le fichier PDF téléchargé |
| `download_url` | string | URL directe du PDF sur CVF Open Access |
| `bibtex` | string | Chaîne de citation BibTeX |

Voici un exemple représentatif d'entrée de métadonnées :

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

## Structure du jeu de données

Chaque édition d'ICCV est stockée dans un dossier indépendant. Les métadonnées sont fournies au format JSONL et les PDF sont rangés sous l'année correspondante.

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

## Pipeline de construction

Le jeu de données est élaboré grâce à un pipeline systématique qui convertit les actes de CVF Open Access en métadonnées structurées et en fichiers d'articles téléchargeables.

### 1. Collecte web

Les listes d'articles sont collectées depuis le dépôt [CVF Open Access](https://openaccess.thecvf.com). Cette étape recense les pages de détail de chaque article et les liens PDF d'origine pour chaque édition d'ICCV.

### 2. Extraction des métadonnées

Le pipeline analyse les pages des articles afin d'en extraire les titres, les listes d'auteurs, les liens PDF et les notices de citation BibTeX. Les informations extraites sont normalisées dans des fichiers JSONL organisés par année.

### 3. Récupération des résumés

Les résumés sont récupérés depuis les pages individuelles des articles et rattachés aux entrées de métadonnées correspondantes. Le jeu de données devient ainsi exploitable pour la recherche sémantique, le résumé et l'analyse thématique sans nécessiter au préalable une analyse complète des PDF.

### 4. Génération des URL et accès aux PDF

Les URL directes de téléchargement PDF sont générées à partir des pages d'origine de CVF Open Access. Chaque entrée de métadonnées conserve à la fois le chemin local `pdf_path` et l'URL d'origine `download_url`, ce qui facilite la récupération ou la vérification du PDF source.

### 5. Validation des données

La dernière étape vérifie l'intégrité des données, la cohérence des champs et l'organisation des fichiers afin que chaque édition d'ICCV suive la même structure et puisse être chargée par programme.

## Démarrage rapide

Installez les dépendances de base :

```bash
pip install huggingface_hub requests
```

Téléchargez les métadonnées d'une édition précise d'ICCV depuis Hugging Face :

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

Téléchargez le PDF d'un article à l'aide de son URL d'origine sur CVF Open Access :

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

## Applications

ICCV Papers peut soutenir aussi bien les flux de travail académiques que les systèmes d'apprentissage automatique appliqués.

| Application | Apport d'ICCV Papers |
| --- | --- |
| Revue de littérature | Permet la découverte et le filtrage à grande échelle dans l'ensemble des articles ICCV |
| Analyse des tendances | Facilite l'étude année par année des thématiques et méthodes en vision par ordinateur |
| Recherche textuelle | Fournit titres, résumés et PDF pour les systèmes de recherche sémantique |
| Résumé automatique | Met à disposition les résumés et PDF complets pour les pipelines de synthèse |
| Analyse des citations | Inclut les notices BibTeX pour la construction de graphes de citations |
| Graphes de connaissances | Aide à relier articles, auteurs, thématiques, conférences et méthodes |
| Traitement de PDF | Prend en charge l'extraction plein texte, l'OCR, l'extraction de figures et l'analyse de mise en page |
| Systèmes de recommandation | Permet la recommandation d'articles à partir du titre, du résumé ou du contenu PDF |

## Source des données

Le jeu de données provient des actes officiels de [CVF Open Access](https://openaccess.thecvf.com). CVF Open Access fournit les pages d'articles, résumés, liens PDF et informations de citation utilisés pour structurer cette collection.

## Liens

- **GitHub :** [github.com/choucisan/CVpaper](https://github.com/choucisan/CVpaper)
- **Hugging Face :** [huggingface.co/datasets/choucsan/ICCV_Papers](https://huggingface.co/datasets/choucsan/ICCV_Papers)
- **CVF Open Access :** [openaccess.thecvf.com](https://openaccess.thecvf.com)

## Citation et contact

Si ICCV Papers vous aide dans vos travaux, pensez à inclure un lien vers le dépôt ou la page du jeu de données. Pour toute question, suggestion ou collaboration, contactez [choucisan@gmail.com](mailto:choucisan@gmail.com).
