---
title: "Articles CVPR"
description: "Un jeu de données complet d'articles de la conférence CVPR de 2013 à aujourd'hui, incluant métadonnées, résumés, notices BibTeX, liens de téléchargement et PDF intégraux pour la recherche en vision par ordinateur."
pubDate: 2026-05-06
platform: "Hugging Face"
tags: ["Jeu de données", "Vision par ordinateur", "Articles de recherche", "CVPR", "OCR"]
image: /assets/collections/cvpr_paper/cvpr.jpeg
githubUrl: "https://github.com/choucisan/CVpaper"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/CVPR_Papers"
---

# Articles CVPR : un jeu de données complet pour la littérature en vision par ordinateur

**CVPR Papers** est un jeu de données open source rassemblant les articles de la conférence IEEE/CVF Conference on Computer Vision and Pattern Recognition, de **CVPR 2013 à aujourd'hui**. Il inclut les métadonnées des articles, les résumés, les entrées BibTeX, les liens de téléchargement PDF d'origine et les fichiers PDF complets organisés par année.

CVPR a documenté bon nombre des tournants majeurs de la vision par ordinateur moderne, de l'ère de l'apprentissage profond après AlexNet jusqu'à l'essor de l'apprentissage de représentations à grande échelle, des Vision Transformers, des modèles multimodaux et des systèmes génératifs. Ce jeu de données est conçu pour rendre cette histoire scientifique plus facile à explorer, analyser et réutiliser.

## Pourquoi CVPR Papers existe

La recherche en vision par ordinateur évolue rapidement, et CVPR constitue l'une des principales conférences pour suivre ces avancées. Cependant, travailler sur des milliers d'articles répartis sur de nombreuses années impose souvent de répéter les mêmes opérations de collecte web, de téléchargement de PDF, de nettoyage des métadonnées et d'analyse des citations.

CVPR Papers offre une ressource structurée aux chercheurs, étudiants et développeurs ayant besoin d'exploiter la littérature CVPR à grande échelle. Il est utile pour :

- concevoir des outils de revue de littérature et de recherche d'articles ;
- analyser les tendances de recherche au fil des années ;
- construire des réseaux de citations et d'auteurs ;
- extraire du texte, des figures, des tableaux ou des équations depuis des PDF ;
- entraîner des systèmes de recherche d'information, de résumé automatique et de question-réponse ;
- étudier l'évolution des thématiques en vision par ordinateur dans le temps.

## Aperçu du jeu de données

Le jeu de données contient **18 452 articles** couvrant la période de **CVPR 2013 à aujourd'hui**, et il est continuellement mis à jour à mesure que de nouveaux actes CVPR sont publiés. Les données sont organisées par année, chaque année regroupant ses métadonnées et ses fichiers PDF.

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
  "title": "Deformable Spatial Pyramid Matching for Fast Dense Correspondences",
  "authors": "Jaechul Kim, Ce Liu, Fei Sha, Kristen Grauman",
  "abstract": "We introduce a fast deformable spatial pyramid (DSP) matching algorithm for computing dense pixel correspondences...",
  "pdf_path": "2013/pdf/Kim_Deformable_Spatial_Pyramid_2013_CVPR_paper.pdf",
  "download_url": "https://openaccess.thecvf.com/content_cvpr_2013/papers/Kim_Deformable_Spatial_Pyramid_2013_CVPR_paper.pdf",
  "bibtex": "@InProceedings{Kim_2013_CVPR,author = {Kim, Jaechul and Liu, Ce and Sha, Fei and Grauman, Kristen},title = {Deformable Spatial Pyramid Matching for Fast Dense Correspondences},booktitle = {Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)},month = {June},year = {2013}}"
}
```

## Structure du jeu de données

Chaque édition de CVPR est stockée dans un dossier indépendant. Les métadonnées sont fournies au format JSONL et les PDF sont rangés sous l'année correspondante.

```text
CVPR_Papers/
├── 2013/
│   ├── pdf/
│   │   ├── paper1.pdf
│   │   ├── paper2.pdf
│   │   └── ...
│   └── meta.jsonl
├── 2014/
│   ├── pdf/
│   └── meta.jsonl
└── ...
```

## Pipeline de construction

Le jeu de données est construit au moyen d'un pipeline systématique qui transforme les actes de CVF Open Access en métadonnées structurées et en fichiers d'articles téléchargeables.

### 1. Collecte web

Les listes d'articles sont collectées depuis le dépôt [CVF Open Access](https://openaccess.thecvf.com). Cette étape identifie les pages de détail de chaque article et les liens PDF d'origine pour chaque édition de CVPR.

### 2. Extraction des métadonnées

Le pipeline analyse les pages des articles afin d'en extraire les titres, les listes d'auteurs, les liens PDF et les notices de citation BibTeX. Les informations extraites sont normalisées dans des fichiers JSONL organisés par année.

### 3. Récupération des résumés

Les résumés sont récupérés sur les pages individuelles de chaque article et associés aux entrées de métadonnées correspondantes. Le jeu de données devient ainsi directement exploitable pour la recherche sémantique, le résumé et l'analyse thématique, sans nécessiter d'analyser d'abord l'intégralité des PDF.

### 4. Téléchargement des PDF

Les PDF complets sont téléchargés en parallèle depuis les URL d'origine de CVF Open Access et stockés par année. Chaque entrée de métadonnées conserve à la fois le chemin local `pdf_path` et l'URL d'origine `download_url`.

### 5. Validation des données

La dernière étape vérifie l'intégrité des données, la cohérence des champs et l'organisation des fichiers afin que chaque année suive la même structure et puisse être chargée par programme.

## Démarrage rapide

Installez les dépendances de base :

```bash
pip install huggingface_hub requests
```

Téléchargez les métadonnées d'une année précise de CVPR depuis Hugging Face :

```python
from huggingface_hub import hf_hub_download
import json

year = "2013"
meta_path = hf_hub_download(
    repo_id="choucsan/CVPR_Papers",
    filename=f"{year}/meta.jsonl",
    repo_type="dataset",
)

papers = []
with open(meta_path, "r", encoding="utf-8") as f:
    for line in f:
        papers.append(json.loads(line))

print(f"Loaded {len(papers)} CVPR {year} papers")
```

Téléchargez le PDF d'un article à l'aide de son URL d'origine sur CVF Open Access :

```python
import os
import requests

os.makedirs(f"cvpr_{year}_pdfs", exist_ok=True)

paper = papers[0]
response = requests.get(paper["download_url"])
response.raise_for_status()

filename = os.path.basename(paper["pdf_path"])
with open(f"cvpr_{year}_pdfs/{filename}", "wb") as f:
    f.write(response.content)

print(f"Downloaded: {filename}")
```

## Applications

CVPR Papers peut alimenter aussi bien des flux de recherche académique que des systèmes d'apprentissage automatique appliqués.

| Application | Apport de CVPR Papers |
| --- | --- |
| Revue de littérature | Permet la découverte et le filtrage à grande échelle dans l'ensemble des articles CVPR |
| Analyse des tendances | Facilite l'étude année par année des thématiques et méthodes en vision par ordinateur |
| Recherche textuelle | Fournit titres, résumés et PDF pour les moteurs de recherche sémantique |
| Résumé automatique | Met à disposition les résumés et PDF complets pour les pipelines de synthèse |
| Analyse des citations | Inclut les notices BibTeX pour la construction de graphes de citations |
| Graphes de connaissances | Permet de relier articles, auteurs, thématiques, conférences et méthodes |
| Traitement de PDF | Prend en charge l'extraction plein texte, l'OCR, l'extraction de figures et l'analyse de mise en page |
| Systèmes de recommandation | Permet de recommander des articles à partir du titre, du résumé ou du contenu PDF |

## Source des données

Le jeu de données est issu des actes officiels de [CVF Open Access](https://openaccess.thecvf.com). CVF Open Access fournit les pages d'articles, les résumés, les liens PDF et les informations de citation utilisés pour constituer cette collection.

## Liens

- **GitHub :** [github.com/paperAbstract/CVPR_Papers](https://github.com/paperAbstract/CVPR_Papers)
- **Hugging Face :** [huggingface.co/datasets/choucsan/CVPR_Papers](https://huggingface.co/datasets/choucsan/CVPR_Papers)
- **CVF Open Access :** [openaccess.thecvf.com](https://openaccess.thecvf.com)

## Citation et contact

Si CVPR Papers vous aide dans vos travaux, pensez à inclure un lien vers le dépôt ou la page du jeu de données. Pour toute question, suggestion ou collaboration, contactez [choucisan@gmail.com](mailto:choucisan@gmail.com).
