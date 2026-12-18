---
title: "Dog100K"
description: "Un jeu de données à grande échelle et de haute qualité pour l'alignement image-texte centré sur les chiens, comprenant 103 508 paires image-texte destinées à l'apprentissage multimodal, la recherche, le légendage et la génération conditionnelle."
pubDate: 2026-05-10
platform: "Hugging Face"
tags: ["Jeu de données", "Multimodal", "Vision-Langage", "Texte vers image", "Recherche image-texte"]
image: /assets/collections/dog100k/dog100k.jpeg
githubUrl: "https://github.com/choucisan/Dog100K"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/Dog100K"
---

# Dog100K : un jeu de données à grande échelle pour l'alignement image-texte de chiens

**Dog100K** est un jeu de données open source d'alignement image-texte centré sur les chiens. Il rassemble **103 508 paires image-texte** conçues pour la recherche image-texte, l'apprentissage de représentations multimodales, le légendage d'images et la génération conditionnelle d'images.

Ce jeu de données a été créé pour offrir une ressource ciblée, volumineuse et riche sur le plan sémantique afin d'étudier la manière dont les modèles vision-langage comprennent les chiens à travers les races, les postures, les scènes, les conditions d'éclairage, les points de vue et les contextes d'interaction avec les humains.



## Pourquoi Dog100K existe

Les jeux de données image-texte généralistes sont puissants, mais ils rendent souvent difficile l'étude approfondie d'un domaine visuel unique. Dog100K recentre le périmètre sur une catégorie immédiatement reconnaissable et visuellement très diverse : les chiens.

Ce cadre spécialisé est particulièrement pertinent car les images de chiens présentent naturellement de riches variations :

- différentes races, couleurs, tailles et textures de pelage ;
- scènes intérieures et extérieures ;
- situations avec un seul chien ou plusieurs chiens ;
- images avec ou sans présence humaine ;
- portraits en gros plan, prises de vue en action et scènes d'environnement ;
- descriptions en langage naturel comportant des détails sémantiques fins.

En se concentrant sur une seule catégorie, Dog100K permet des expériences plus maîtrisées en alignement multimodal, recherche cross-modale, qualité des légendes et génération conditionnelle.

## Aperçu du jeu de données

Dog100K comprend des fichiers image et des annotations au format JSONL. Chaque ligne du fichier d'annotations correspond à une image et à ses métadonnées structurées.

| Champ | Type | Description |
| --- | --- | --- |
| `filename` | string | Nom du fichier image, par exemple `00000001.jpg` |
| `has_human` | boolean | Indique si un humain apparaît sur l'image |
| `multiple_dogs` | boolean | Indique si plusieurs chiens apparaissent sur l'image |
| `scene` | string | Courte description de la scène |
| `description` | string | Description détaillée en langage naturel |

Voici un exemple représentatif d'annotation :

```json
{
  "filename": "00000001.jpg",
  "has_human": false,
  "multiple_dogs": false,
  "scene": "bed with colorful blanket",
  "description": "A small dog with light-colored fur is sitting on a colorful blanket, wearing a light blue shirt. The dog has its mouth open and ears perked up, appearing alert and happy."
}
```

## Pipeline de construction

Le jeu de données est élaboré selon un processus en plusieurs étapes qui met l'accent sur l'échelle, la qualité et la cohérence sémantique.

![Pipeline de construction de Dog100K](/assets/collections/dog100k/dog100k-pipeline.png)

### 1. Collecte des données

Les images de chiens sont réunies à partir de sources variées afin d'élargir la couverture des races, scènes, postures, styles d'images et conditions environnementales. L'objectif est d'éviter une distribution visuelle trop étroite et de rendre le jeu de données utile pour un entraînement et une évaluation robustes.

### 2. Filtrage qualité

Les images sont filtrées selon leur pertinence, leur résolution, leur qualité visuelle et leur diversité. Les échantillons de faible qualité ou hors sujet sont écartés afin que le jeu de données reste adapté à la modélisation vision-langage et à l'apprentissage génératif.

### 3. Annotation fine

Chaque image est associée à des informations en langage naturel incluant, lorsque cela est pertinent, des indices visuels liés à la race, l'action, la scène, le nombre de chiens et la présence éventuelle d'humains. Cela produit un signal de supervision bien plus riche qu'une simple étiquette de classe.

### 4. Validation

Les annotations sont relues et validées afin d'en vérifier la cohérence. Cette étape est essentielle car les jeux de données d'alignement image-texte sont particulièrement sensibles aux légendes bruitées et aux descriptions inexactes.

## Points forts

- **Grande échelle :** 103 508 paires image-texte.
- **Spécialisation thématique :** un jeu de données ciblé pour la recherche multimodale autour du chien.
- **Descriptions fines :** des annotations en langage naturel incluant la scène, l'action, l'apparence et le contexte.
- **Grande diversité :** couverture étendue d'éclairages, d'arrière-plans, de points de vue et de compositions visuelles.
- **Accès ouvert :** mis à disposition pour la recherche et la communauté via GitHub et Hugging Face.

## Démarrage rapide

Chargez le jeu de données directement depuis Hugging Face :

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

Vous pouvez également charger le fichier d'annotations JSONL :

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

## Applications

Dog100K peut être mobilisé dans plusieurs contextes de recherche et de développement.

| Application | Apport de Dog100K |
| --- | --- |
| Recherche image-texte | Permet la recherche cross-modale entre images de chiens et descriptions textuelles |
| Légendage d'images | Fournit des descriptions fines pour entraîner ou évaluer des systèmes de légendage |
| Génération conditionnelle d'images | Offre des paires invites textuelles / images de chiens pour les modèles texte-vers-image |
| Apprentissage contrastif multimodal | Permet des expériences ciblées d'alignement vision-langage de type CLIP |
| Analyse de jeu de données | Permet d'étudier les distributions de races, de scènes, de présence humaine et de scènes multi-chiens |

## Liens

- **GitHub :** [github.com/choucisan/Dog100K](https://github.com/choucisan/Dog100K)
- **Hugging Face :** [huggingface.co/datasets/choucsan/Dog100K](https://huggingface.co/datasets/choucsan/Dog100K)
- **Quark Netdisk :** [Lien de téléchargement](https://pan.quark.cn/s/847c986bb883)

## Citation et contact

Si Dog100K vous aide dans vos travaux, pensez à inclure un lien vers le dépôt ou la page du jeu de données. Pour toute question, suggestion ou collaboration, contactez [choucisan@gmail.com](mailto:choucisan@gmail.com).
