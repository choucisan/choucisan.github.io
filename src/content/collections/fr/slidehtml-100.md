---
title: "SlideHTML-100"
description: "Un jeu de données multimodal soigneusement sélectionné comprenant 100 modèles de présentations HTML autonomes et 934 diapositives PNG rendues en 1080p au pixel près, conçu pour le post-entraînement de modèles, les agents IA et la génération de diapositives à partir de code."
pubDate: 2026-12-14
platform: "Hugging Face"
tags: ["Jeu de données", "HTML", "Multimodal", "Agents IA", "Post-entraînement", "Design-to-Code"]
image: /assets/collections/slidehtml-100/cover.png
githubUrl: "https://github.com/choucisan/SlideHTML-100"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/SlideHTML-100"
modelscopeUrl: "https://modelscope.cn/datasets/choucisan/SlideHTML-100"
---

# SlideHTML-100 : 100 modèles de diapositives HTML autonomes et 934 diapositives rendues

**SlideHTML-100** est un jeu de données multimodal open source réunissant **100 modèles de présentations HTML autonomes et exécutables hors ligne**, associés à **934 images de diapositives rendues au pixel près** (`1920×1080` pour les présentations 16:9 ; `810×1080` pour les cartes sociales 3:4). Publié sous **licence MIT**, ce jeu de données est conçu pour relier code front-end exécutable et design de présentation haut de gamme au service du **post-entraînement de modèles**, des **agents IA** et de la recherche en **Design-to-Code**.

![Aperçu de SlideHTML-100](/assets/collections/slidehtml-100/preview.gif)

## Pourquoi SlideHTML-100 existe

La génération de présentations évolue rapidement des fichiers XML binaires `.pptx` fragiles vers du **HTML/CSS/SVG exécutable** — où les mises en page visuelles sont expressives, lisibles par l'humain, versionnables et directement vérifiables dans un navigateur. Pourtant, les corpus propres, variés et autonomes de présentations HTML accompagnés de leurs diapositives rendues de référence demeurent rares.

**SlideHTML-100** comble cette lacune en organisant **100 modèles de diapositives sélectionnés** répartis en **6 catégories visuelles distinctes** au sein de dossiers indépendants ouvrables hors ligne (`templates/<template_id>/`). Chaque modèle embarque ses propres feuilles de style, scripts, ressources locales, polices open source métriquement compatibles (police Carlito sous licence SIL-OFL lorsque nécessaire), métadonnées normalisées `template.json` et captures PNG page par page (`slides/slide_01.png`, ...).

## Exemples phares

### [Kaiming He · NeurIPS 2024](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-neurips)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-1.jpg" alt="Kaiming He NeurIPS 2024 — diapositive 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-5.jpg" alt="Kaiming He NeurIPS 2024 — diapositive 5" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-7.jpg" alt="Kaiming He NeurIPS 2024 — diapositive 7" loading="lazy" />
</div>

> Reproduction HTML fidèle de l'exposé de Kaiming He lors du workshop NeurIPS 2024 — typographie académique épurée, visualisations 3D du paysage de perte de ResNet et frises chronologiques de recherche sur mesure.

### [Kaiming He · CVPR 2025](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-cvpr)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-1.jpg" alt="Kaiming He CVPR 2025 — diapositive 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-4.jpg" alt="Kaiming He CVPR 2025 — diapositive 4" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-5.jpg" alt="Kaiming He CVPR 2025 — diapositive 5" loading="lazy" />
</div>

> Présentation minimaliste MIT/CVPR 2025 mettant en scène des pipelines de bout en bout comparant reconnaissance et génération ainsi qu'un cube d'enchâssement isométrique vectoriel intégré.

### [Mean Flows · One-step Generative Modeling](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-flow)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-1.jpg" alt="Mean Flows — diapositive 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-2.jpg" alt="Mean Flows — diapositive 2" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-3.jpg" alt="Mean Flows — diapositive 3" loading="lazy" />
</div>

> Présentation d'article concise en cinq diapositives associant une typographie de couverture CMU/MIT, des équations de champ de vitesse annotées et des grilles qualitatives de génération en 1-NFE.

### [InternVideo3 · Présentation d'article](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__internvideo3)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-1.jpg" alt="InternVideo3 — diapositive 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-9.jpg" alt="InternVideo3 — diapositive 9" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-21.jpg" alt="InternVideo3 — diapositive 21" loading="lazy" />
</div>

> Exposé de 25 diapositives sur les agents vidéo multimodaux illustrant les mécanismes de prédiction du jeton suivant avec cache KV, la conversion d'attention M²LA et des benchmarks de débit en contexte long.

### [WebGym · Présentation d'article](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__webgym)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/webgym-1.jpg" alt="WebGym — diapositive 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-10.jpg" alt="WebGym — diapositive 10" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-20.jpg" alt="WebGym — diapositive 20" loading="lazy" />
</div>

> Présentation de 24 diapositives consacrée aux agents web visuels, combinant graphiques en rayons de soleil (*sunburst*) sur la couverture des benchmarks, courbes d'entraînement RL en ligne et tableaux d'ablation soignés.

### [OneThree · Cours sur les agents en contexte long](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__onethree-lecture)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-1.jpg" alt="Cours OneThree — diapositive 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-4.jpg" alt="Cours OneThree — diapositive 4" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-38.jpg" alt="Cours OneThree — diapositive 38" loading="lazy" />
</div>

> Support de cours universitaire de 54 diapositives avec accents de chapitre bleu OneThree, barres vectorielles éditables de composition des jetons et schémas pas à pas du cache KV.

## Aperçu du jeu de données

| Catégorie | Famille de styles | Modèles | Diapositives rendues | Couverture représentative |
| --- | --- | ---: | ---: | --- |
| `bht` | Éditorial et design | 34 | 351 | Présentations éditoriales, brutalistes, rétro, minimalistes et d'agence |
| `full-decks` | Présentations par scénario | 15 | 119 | Pitch decks, partages techniques, lancements produit, rapports hebdomadaires et cartes sociales |
| `academic` | Académique et recherche | 13 | 231 | Exposés de conférence, réunions de laboratoire, présentations d'articles et cours de 54 diapositives |
| `gen` | Thèmes créatifs | 10 | 106 | Thèmes business, lifestyle, arcade, festival, voyage et narration |
| `presentation` | Scène et discours | 5 | 104 | Encre de Chine, académie grecque, entreprise publique, cartes ensoleillées et conférence TED |
| `single-page` | Mises en page monopage | 23 | 23 | Architecture, graphiques (barres/lignes/secteurs/radar), code, diff, Gantt, KPI et carte mentale |
| **Total** | **6 catégories** | **100** | **934** | **52 EN · 21 ZH · 27 bilingues** |

### Points forts

- **100 % autonome et prêt hors ligne :** chaque modèle résout toutes ses ressources localement — double-cliquez sur `index.html` ou effectuez un rendu déterministe dans Chrome sans interface graphique, sans aucun lien cassé.
- **Alignement strict code-visuel :** les 934 diapositives sont rendues dans leurs proportions natives exactes, avec animations d'entrée et graphiques de données stabilisés dans leur état visible final.
- **Structure multi-granularité :** couvre aussi bien des primitives monopages de graphiques et diagrammes que des cours académiques de 54 diapositives, en typographie anglaise (`52`), chinoise (`21`) et bilingue (`27`).
- **Prêt pour le Dataset Viewer :** livré avec `metadata.jsonl` à la racine (934 lignes au niveau diapositive compatibles avec `imagefolder` de Hugging Face) et `templates.jsonl` (100 entrées au niveau modèle).

## Cas d'usage en recherche et ingénierie

### 1. Post-entraînement de modèles (SFT, RLVR et optimisation de préférences)
- **SFT visuel vers code :** entraîner des modèles Vision-Langage (VLM) et des modèles de code multimodaux sur des paires combinant visuels de diapositives 1080p et code HTML/CSS/SVG propre et autonome.
- **RL visuel vérifiable (RLVR / GRPO) :** comme chaque présentation se rend de façon déterministe dans Chrome headless, les modèles peuvent être optimisés à l'aide de vérificateurs visuels et DOM automatisés (similarité perceptuelle, détection de débordements de boîtes englobantes, audit de chevauchements ou troncatures de texte et évaluation du contraste).
- **Modélisation de récompense esthétique et DPO :** comparer plusieurs interprétations stylistiques d'un même sujet (comme les 5 variations visuelles de `presentation/*` et les 34 systèmes de design de `bht/*`) pour construire des paires de préférences et des critiques esthétiques.

### 2. Agents IA et synthèse de diapositives avec navigateur dans la boucle
- **Recherche de styles et banques de compétences :** intégrer directement la collection de 100 modèles et les métadonnées structurées `template.json` dans des agents de présentation pour la sélection stylistique, la planification de mise en page et l'ancrage *few-shot*.
- **Boucles édition-rendu-inspection-réparation :** évaluer des agents de codage et de manipulation d'ordinateur sur le débogage visuel en boucle fermée — modifier des présentations HTML, inspecter les captures d'écran du navigateur, diagnostiquer les débordements ou défauts d'alignement et corriger le CSS.
- **Cohérence sur présentations à horizon long :** évaluer la continuité narrative et l'harmonie stylistique sur des présentations complètes de 10 à 54 diapositives plutôt que sur des requêtes isolées d'une seule diapositive.

### 3. Génération de code et Design-to-Code
- **Reconstruction diapositive vers HTML :** couvre des primitives front-end concrètes incluant CSS Grid/Flexbox, des mises en page de recherche en positionnement absolu, des graphiques SVG intégrés (barres, lignes, secteurs, radar, Gantt, carte mentale) et des moteurs déclaratifs de diapositives (`<deck-stage>`).
- **Transfert inter-styles et refactorisation :** migrer un contenu structuré d'un système de design visuel à un autre tout en préservant la hiérarchie et les limites du canevas 16:9.
- **Ancrage typographique bilingue :** évalue la coupure de lignes CJK/latin, la fidélité des métriques de polices et l'équilibre des écritures mixtes à travers des présentations anglaises, chinoises et bilingues.

## Démarrage rapide

### Charger avec Hugging Face `datasets`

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

### Télécharger le jeu de données complet

```python
# Hugging Face
from huggingface_hub import snapshot_download
local_dir = snapshot_download(repo_id="choucsan/SlideHTML-100", repo_type="dataset")

# ModelScope
from modelscope.hub.snapshot_download import snapshot_download
local_dir = snapshot_download("choucisan/SlideHTML-100", repo_type="dataset")
```

## Liens

- **GitHub :** [github.com/choucisan/SlideHTML-100](https://github.com/choucisan/SlideHTML-100)
- **Hugging Face :** [huggingface.co/datasets/choucsan/SlideHTML-100](https://huggingface.co/datasets/choucsan/SlideHTML-100)
- **ModelScope :** [modelscope.cn/datasets/choucisan/SlideHTML-100](https://modelscope.cn/datasets/choucisan/SlideHTML-100)
- **Vidéo de présentation complète en 1080p :** [`media/promo.mp4`](https://github.com/choucisan/SlideHTML-100/blob/main/media/promo.mp4)

## Attribution et licence

Publié sous **licence MIT**. De nombreux modèles, systèmes visuels et bases de design de **SlideHTML-100** proviennent ou s'inspirent de la communauté open source — notamment [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates), [html-ppt-skill](https://github.com/lewislulu/html-ppt-skill), la police Carlito de Google sous licence SIL-OFL et des reproductions d'exposés académiques publics. Un sincère merci à tous les auteurs open source, designers, chercheurs et développeurs dont le travail a rendu cette collection possible.

## Contact

Pour toute question, correction ou demande de collaboration :
[choucisan@gmail.com](mailto:choucisan@gmail.com)
