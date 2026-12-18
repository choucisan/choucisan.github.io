---
title: "Modèle arXiv OneThree"
description: "Un modèle LaTeX réutilisable pour les articles de style arXiv, rapports techniques et manuscrits de projets, avec bloc de titre personnalisé, mise en forme des auteurs, liens de ressources, figure d'accroche, bibliographie et prise en charge des annexes."
pubDate: 2026-06-30
platform: "GitHub"
tags: ["Modèle LaTeX", "arXiv", "Article de recherche", "Rapport technique", "Rédaction académique", "Open Source"]
image: /assets/collections/arxiv_template/arXiv.jpeg
githubUrl: "https://github.com/choucisan/arXiv-Template"
---

# Modèle arXiv OneThree : un modèle LaTeX soigné pour les articles de recherche

**OneThree arXiv Template** est un modèle LaTeX réutilisable conçu pour les **articles de style arXiv, les rapports techniques, les manuscrits de projets et les brouillons de recherche**. Il offre une mise en page soignée incluant un bloc de titre personnalisé, la mise en forme des auteurs et affiliations, un bloc de liens vers les ressources, une figure d'accroche en première page, des sections pré-structurées, une configuration bibliographique et la gestion des annexes.

Ce modèle s'adresse aux chercheurs, étudiants et équipes projet qui souhaitent préparer rapidement un manuscrit clair et moderne sans reconstruire la structure LaTeX de zéro. Le flux de rédaction reste volontairement léger : modifiez `paper.tex`, remplacez les images d'exemple, mettez à jour les fichiers de sections et compilez.

## Pourquoi ce modèle existe

Les projets de recherche nécessitent souvent plus qu'un simple manuscrit brut. Une prépublication ou un rapport technique moderne inclut généralement des liens vers la page du projet, le code et les jeux de données, une figure marquante en première page, une structure de sections lisible ainsi qu'une annexe regroupant des expériences supplémentaires ou des détails d'implémentation.

OneThree arXiv Template réunit ces éléments dans une forme compacte et réutilisable :

- **Structure LaTeX prête à publier** pour les manuscrits et rapports de style arXiv ;
- **Classe de document personnalisée** gérant le titre, l'en-tête, les polices, les légendes, les couleurs et le style du résumé ;
- **Mise en forme des auteurs et affiliations** pour les articles à plusieurs auteurs ;
- **Bloc de liens de ressources** pour la page projet, GitHub, Hugging Face ou d'autres ressources ;
- **Figure d'accroche en première page** pour présenter visuellement le projet ;
- **Édition modulaire par sections** pour faciliter la collaboration et le contrôle de version ;
- **Prise en charge de la bibliographie et des annexes** pour des publications scientifiques complètes.

Il est volontairement simple : remplacez les éléments génériques par votre propre contenu, conservez la structure des fichiers et compilez.

## Fonctionnalités

### Mise en page de l'article

| Fonctionnalité | Description |
|---|---|
| **Bloc de titre personnalisé** | Zone de titre soignée en première page pour les articles de recherche orientés projet |
| **Mise en forme des auteurs** | Prise en charge de plusieurs auteurs et d'indices d'affiliation |
| **Bloc d'affiliations** | Présentation claire des institutions pour les manuscrits académiques |
| **Encadré de résumé** | Zone dédiée au résumé définie via la classe personnalisée |
| **Liens de ressources** | Bloc compact pour les liens projet, GitHub, Hugging Face ou autres |
| **Logo d'en-tête** | Prise en charge d'un logo en haut à gauche via `onethree.cls` |

### Structure de rédaction

| Fonctionnalité | Description |
|---|---|
| **Fichiers de sections** | Les sections de l'article sont réparties dans `sections/` pour faciliter l'édition |
| **Figure d'accroche** | Emplacement de figure de première page dans `pngs/image.png` |
| **Figures d'exemple** | Emplacements d'images pour la méthode, les données, l'entraînement, l'inférence et les expériences |
| **Configuration bibliographique** | Utilise `main.bib` avec les commandes BibTeX standard |
| **Prise en charge des annexes** | Inclut un fichier d'annexe pour les éléments complémentaires |

### Flux de compilation

| Fonctionnalité | Description |
|---|---|
| **Compilation via latexmk** | Se compile en une seule commande `latexmk` |
| **Sortie PDF** | Génère `paper.pdf` |
| **Dépendances légères** | Flux LaTeX standard, sans système de build web requis |
| **Adapté au contrôle de version** | Le contenu est découpé en petits fichiers `.tex` |

## Structure du projet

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

## Démarrage rapide

### Prérequis

- Une distribution LaTeX fonctionnelle
- `latexmk`

### Compiler l'article

Compilez le manuscrit avec :

```bash
latexmk -pdf -interaction=nonstopmode -halt-on-error paper.tex
```

Le PDF généré est :

```text
paper.pdf
```

## Modifier l'article

La plupart des métadonnées propres au projet se modifient dans `paper.tex`.

### Titre, auteurs et affiliations

```tex
\title{Paper Title: Concise Subtitle Describing the Main Contribution}

\author[1]{First Author}
\author[1,2]{Second Author}
\author[2]{Third Author}

\affiliation[1]{Institution One}
\affiliation[2]{Institution Two}
```

### Résumé

Mettez à jour le bloc de résumé dans `paper.tex` :

```tex
\abstract{
...
}
```

### Liens de ressources

Les liens de ressources par défaut sont des exemples génériques :

| Ressource | Exemple par défaut |
|---|---|
| Projet | `https://choucisan.github.io` |
| GitHub | `https://github.com/choucisan` |
| Hugging Face | `https://huggingface.co/choucsan` |

Remplacez-les dans le bloc `\checkdata[Resources]` de `paper.tex`.

## Images et figures

La figure d'accroche de la première page est :

```text
pngs/image.png
```

Les images d'exemple par défaut pour les sections sont :

```text
pngs/image1.png
pngs/image2.png
pngs/image3.png
pngs/image4.png
```

Vous pouvez remplacer ces fichiers en conservant les mêmes noms, ou mettre à jour les chemins `\includegraphics` correspondants dans `paper.tex` et dans les fichiers situés sous `sections/`.

Par défaut, les images sont insérées en fonction de la largeur :

```tex
\includegraphics[width=0.98\linewidth]{pngs/image.png}
```

Cela préserve le ratio d'aspect d'origine et rend le remplacement des figures immédiat.

## Personnalisation

### Remplacer le logo

Le logo d'en-tête en haut à gauche est :

```text
assets/onethree_logo.jpeg
```

Pour le remplacer, placez votre logo dans `assets/` et mettez à jour l'en-tête `firststyle` dans `onethree.cls` :

```tex
\includegraphics[width=40mm]{assets/your-logo.pdf}
```

Ajustez la largeur si votre logo possède un ratio d'aspect différent.

### Modifier les sections

Le modèle inclut les fichiers de sections suivants :

| Fichier | Rôle |
|---|---|
| `sections/introduction.tex` | Introduction et motivation |
| `sections/modeldesign.tex` | Méthode ou conception du système |
| `sections/data.tex` | Jeu de données ou construction des données |
| `sections/modeltraining.tex` | Configuration de l'entraînement |
| `sections/inference.tex` | Détails d'inférence ou de déploiement |
| `sections/experiments.tex` | Expériences et évaluation |
| `sections/application.tex` | Applications et cas d'usage |
| `sections/conclusion.tex` | Conclusion |
| `sections/appendix.tex` | Matériel complémentaire |

Vous pouvez modifier, renommer, supprimer ou réorganiser ces fichiers depuis `paper.tex` selon vos besoins.

### Bibliographie

Ajoutez vos références dans `main.bib` et citez-les avec les commandes BibTeX standard :

```tex
\cite{sample_reference}
```

Le modèle utilise :

```tex
\bibliographystyle{plainnat}
\bibliography{main}
```

## Points forts

- **Modèle LaTeX réutilisable :** adapté aux articles arXiv, rapports techniques, manuscrits de projets et brouillons de recherche.
- **Première page soignée :** comprend un titre personnalisé, un bloc d'auteurs, un style de résumé, des liens de ressources et une figure d'accroche.
- **Rédaction par sections :** facilite l'édition, la relecture et la maintenance des longs articles.
- **Fichier de classe dédié :** `onethree.cls` centralise la mise en page, les polices, les couleurs, les légendes, le bloc de titre, les en-têtes et le style des annexes.
- **Emplacements de figures :** les images par défaut en première page et dans les sections permettent de prototyper rapidement un manuscrit complet.
- **Bibliographie prête à l'emploi :** `main.bib` et `plainnat` sont déjà intégrés au modèle.
- **Open source :** conçu comme un point de départ pratique pour les équipes de recherche et les auteurs individuels.

## Notes

Ce modèle conserve volontairement un texte et des images d'exemple légers. Remplacez l'ensemble du contenu générique avant toute soumission ou publication publique.

LaTeX peut émettre un avertissement `fancyhdr` concernant `headheight`, car l'en-tête conserve le style d'espacement d'origine du logo et de la page de titre. Cet avertissement n'empêche pas la génération du PDF.

## Liens

- **GitHub :** [github.com/choucisan/arXiv-Template](https://github.com/choucisan/arXiv-Template)
- **arXiv :** [arxiv.org](https://arxiv.org)
- **Référence du modèle :** ByteDance Seed

## Remerciements

Référence du modèle : ByteDance Seed.

Images issues d'[Unsplash](https://unsplash.com).
