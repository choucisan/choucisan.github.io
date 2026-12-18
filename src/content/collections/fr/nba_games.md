---
title: "Matchs NBA"
description: "Un jeu de données de métadonnées vidéo de matchs NBA complets regroupant 189 rencontres YouTube vérifiées, reliées aux feuilles de match officielles (box scores) et aux annotations action par action (play-by-play) de NBA.com pour la recherche multimodale et sur vidéos longues."
pubDate: 2026-05-19
platform: "Hugging Face"
tags: ["Jeu de données", "NBA", "Sports", "Compréhension de vidéos longues", "Multimodal", "Vision par ordinateur"]
image: /assets/collections/nba_games/nba.jpeg
githubUrl: "https://github.com/choucisan/nba_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/NBA_Games"
---

# Matchs NBA : un jeu de données vidéo de matchs de basket-ball complets

**NBA Games** est un jeu de données open source dédié à la compréhension de vidéos longues de basket-ball. Il rassemble **189 matchs NBA complets vérifiés** sur YouTube, reliés aux feuilles de match officielles (*box scores*) de NBA.com et, lorsqu'elles sont disponibles, aux annotations officielles action par action (*play-by-play*).

Plutôt que de redistribuer les fichiers vidéo, le jeu de données fournit les identifiants et URL YouTube afin que les utilisateurs puissent télécharger les vidéos de manière indépendante lorsque leur cas d'usage, les règles de droit d'auteur, les conditions d'utilisation de YouTube et leurs politiques locales de recherche le permettent. Le jeu de données joue ainsi le rôle de passerelle structurée entre retransmissions sportives longues, statistiques officielles et annotations événementielles de match.

## Pourquoi NBA Games existe

Les vidéos de matchs sportifs complets représentent des objets d'étude exigeants : elles sont longues, denses en événements, fortement structurées dans le temps et étroitement liées à des statistiques externes. Une seule rencontre NBA peut durer plus de deux heures et comporter des centaines de tirs, fautes, rebonds, pertes de balle, changements, évolutions de score et ajustements tactiques.

NBA Games condense ce défi dans un jeu de données vérifié où chaque vidéo retenue est rattachée à des données officielles structurées. Ce cadre est précieux car les retransmissions de basket-ball comportent naturellement de riches signaux multimodaux :

- des vidéos longues offrant un contexte temporel continu ;
- des descriptions officielles action par action (*play-by-play*) pour chaque séquence d'événements ;
- des statistiques détaillées (*box scores*) pour les joueurs et les équipes ;
- l'évolution du score, les prolongations, les renversements de dynamique et les moments décisifs (*clutch*) ;
- les identités des équipes et des joueurs reliées aux métadonnées officielles de NBA.com ;
- des métadonnées YouTube facilitant la localisation et la récupération de la retransmission d'origine.

En associant des vidéos de matchs complets à des annotations officielles structurées, NBA Games soutient la recherche en raisonnement sur vidéos longues, analyse sportive, recherche multimodale, prédiction temporelle et question-réponse sur vidéo.

## Aperçu du jeu de données

NBA Games inclut un fichier racine `nba_games.jsonl` ainsi qu'un dossier dédié à chaque match vérifié. Chaque dossier de match contient les statistiques officielles, les annotations *play-by-play*, les métadonnées d'appariement et un répertoire `video/` vide dans lequel les utilisateurs peuvent placer les fichiers vidéo téléchargés par leurs soins.

### Statistiques clés

| Statistique | Valeur |
| --- | --- |
| Matchs vérifiés | 189 |
| Durée totale du jeu de données | ~347 heures / 1 249 758 secondes |
| Entrées brutes de la playlist | 595 |
| Candidats valides de matchs complets avant vérification NBA.com | 217 |
| Matchs avec *play-by-play* non vide | 166 |
| Matchs plus anciens avec fichier *play-by-play* vide | 23 |
| Nombre total de lignes *box-score* | 5 194 |
| Nombre total de lignes *play-by-play* | 81 355 |
| Distribution vidéo | Les fichiers vidéo ne sont pas inclus ; seuls les identifiants et URL YouTube sont fournis |

### `nba_games.jsonl`

Chaque ligne de `nba_games.jsonl` décrit un match YouTube retenu.

| Champ | Type | Description |
| --- | --- | --- |
| `id` | string | Identifiant vidéo YouTube |
| `url` | string | URL de visionnage YouTube |
| `title` | string | Affiche nettoyée au format `Team A vs. Team B` |
| `date` | string | Date vérifiée du match au format `YYYY-MM-DD` |
| `duration` | integer | Durée de la vidéo YouTube en secondes |
| `description` | string | Description YouTube, ou reprise du titre si la description est indisponible |

Voici un exemple représentatif d'entrée de métadonnées :

```json
{
  "id": "I33o9UnUe1A",
  "url": "https://www.youtube.com/watch?v=I33o9UnUe1A",
  "title": "Golden State Warriors vs. Oklahoma City Thunder",
  "date": "2016-02-27",
  "duration": 7357,
  "description": "Steph Curry knocks down 12 threes, including the deep game-winner..."
}
```

## Structure du jeu de données

Chaque match vérifié est organisé sous `games/`. Les noms de dossiers respectent l'ordre officiel extérieur/domicile de NBA.com après appariement.

```text
NBA_Games/
├── nba_games.jsonl
├── games/
│   ├── 2016-02-27-gsw-vs-okc/
│   │   ├── video/
│   │   ├── box-score.jsonl
│   │   ├── play-by-play.jsonl
│   │   └── metadata.json
│   ├── 2011-04-26-noh-vs-lal/
│   │   ├── video/
│   │   ├── box-score.jsonl
│   │   ├── play-by-play.jsonl
│   │   └── metadata.json
│   └── ...
```

La convention de nommage des dossiers est :

```text
YYYY-MM-DD-away-vs-home
```

Par exemple :

```text
2016-02-27-gsw-vs-okc
```

Le répertoire `video/` est volontairement vide. Les utilisateurs peuvent y déposer les vidéos de matchs téléchargées localement si leur cas d'usage autorise le téléchargement et le stockage vidéo.

## Annotations de feuille de match (*Box Score*)

Chaque fichier `box-score.jsonl` renferme les informations officielles de feuille de match de NBA.com pour une rencontre. Le format JSON Lines permet de parcourir les lignes en flux continu sans charger l'intégralité du fichier en mémoire.

Les lignes se répartissent en deux types principaux :

| Type de ligne | Description |
| --- | --- |
| `team` | Score final de l'équipe, scores par quart-temps/période et statistiques agrégées |
| `player` | Identité du joueur, rattachement à l'équipe, champs de statut/commentaire et statistiques |

Les champs communs incluent le lien vers le match officiel, le lien YouTube, la date du match, l'identifiant de match NBA, l'identité de l'équipe, le score final, les périodes et un objet `statistics`. Les lignes joueur comportent en outre des champs tels que `person_id`, `first_name`, `family_name`, `player_slug`, `position`, `jersey_num` et `comment` lorsqu'ils sont disponibles.

Voici un exemple représentatif de ligne `team` :

```json
{
  "source": "nba.com",
  "nba_game_url": "https://www.nba.com/game/gsw-vs-okc-0021500874",
  "youtube_id": "I33o9UnUe1A",
  "game_date": "2016-02-27",
  "row_type": "team",
  "game_id": "0021500874",
  "side": "away",
  "team_tricode": "GSW",
  "score": 121,
  "periods": [
    {"period": 1, "periodType": "REGULAR", "score": 20},
    {"period": 5, "periodType": "OVERTIME", "score": 18}
  ],
  "statistics": {
    "fieldGoalsMade": 45,
    "threePointersMade": 14,
    "reboundsTotal": 32,
    "assists": 25,
    "points": 121
  }
}
```

## Annotations action par action (*Play-by-Play*)

Chaque fichier `play-by-play.jsonl` contient les annotations officielles d'événements à l'échelle de l'action provenant de NBA.com pour un match. Chaque ligne représente un événement ordonné selon le temps de jeu.

Les champs courants incluent :

| Champ | Type | Description |
| --- | --- | --- |
| `game_id` | string | Identifiant officiel du match NBA |
| `nba_game_url` | string | URL officielle du match sur NBA.com |
| `youtube_id` | string | Identifiant de la vidéo YouTube associée |
| `game_date` | string | Date du match |
| `actionNumber` | integer | Numéro de séquence de l'action sur NBA.com |
| `period` | integer | Numéro du quart-temps ou de la prolongation |
| `clock` | string | Chronomètre du match, par exemple `PT11M50.00S` |
| `teamTricode` | string | Abréviation de l'équipe associée à l'action |
| `personId` | integer | Identifiant du joueur associé à l'action |
| `playerName` | string | Nom d'affichage du joueur |
| `description` | string | Description de l'action lisible par un humain |
| `actionType` | string | Type d'événement, par exemple `Foul`, `Jump Ball` ou `Made Shot` |
| `scoreHome` | string | Score de l'équipe à domicile après l'action |
| `scoreAway` | string | Score de l'équipe à l'extérieur après l'action |

Voici un exemple représentatif de ligne *play-by-play* :

```json
{
  "source": "nba.com",
  "game_id": "0021500874",
  "nba_game_url": "https://www.nba.com/game/gsw-vs-okc-0021500874",
  "youtube_id": "I33o9UnUe1A",
  "game_date": "2016-02-27",
  "actionNumber": 2,
  "clock": "PT11M50.00S",
  "period": 1,
  "teamTricode": "GSW",
  "personId": 201939,
  "playerName": "Curry",
  "description": "Curry P.FOUL (P1.T1) (S.Foster)",
  "actionType": "Foul",
  "subType": "Personal",
  "scoreHome": "0",
  "scoreAway": "0"
}
```

## Pipeline de construction

Le jeu de données est construit au moyen d'un processus de nettoyage et de vérification en plusieurs étapes qui privilégie la traçabilité des sources et l'exactitude au niveau de chaque rencontre.

### 1. Extraction de la playlist

Le pipeline part de la playlist YouTube de matchs complets NBA `PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY`, une collection largement citée de matchs NBA historiques et classiques. Les identifiants vidéo, URL, titres, descriptions, durées, dates de mise en ligne et métadonnées de chaîne sont extraits de la playlist.

### 2. Filtrage des vidéos valides

La collecte brute contient 595 entrées de playlist, y compris des lignes vides sans métadonnées exploitables. Les entrées dotées de titres et de durées réels sont conservées, produisant 217 candidats valides de matchs complets.

### 3. Normalisation des métadonnées

Chaque titre est nettoyé selon un format canonique d'affiche, par exemple `Golden State Warriors vs. Oklahoma City Thunder`. Les dates sont extraites des titres et descriptions, tandis que les champs manquants ou ambigus sont complétés par inférence assistée par LLM puis vérification manuelle.

### 4. Localisation officielle des matchs

Pour chaque candidat, le pipeline interroge les pages de dates de NBA.com et confronte l'affiche nettoyée à la liste officielle des matchs de ce jour-là. Cette étape relie les vidéos YouTube aux identifiants officiels des matchs NBA.

### 5. Gestion des franchises historiques

Les abréviations et noms de franchises historiques sont normalisés, notamment `PHL/PHI`, `SAN/SAS`, `NJN/BKN`, `NOH/NOP/CHA`, `SEA/OKC`, ainsi que les abréviations All-Star telles que `EST/WST` et `LBN/GNS`.

### 6. Collecte des données officielles

Pour les matchs appariés, les données structurées intégrées dans les pages de matchs NBA.com sont téléchargées, y compris les feuilles de match officielles et les actions *play-by-play* lorsqu'elles sont disponibles.

### 7. Filtrage final

Les candidats dont la date et l'affiche ne peuvent être rattachées de façon fiable à NBA.com sont écartés. La version finale contient 189 matchs vérifiés.

## Points forts

- **Appariement vérifié :** les références YouTube de matchs complets sont croisées avec les pages officielles de NBA.com.
- **Échelle vidéo longue :** le jeu de données couvre environ 347 heures de métadonnées vidéo de basket-ball.
- **Statistiques structurées :** chaque match retenu comprend les lignes *box-score* officielles pour les équipes et les joueurs.
- **Annotations à l'échelle de l'événement :** 166 matchs incluent des séquences d'événements *play-by-play* non vides.
- **Conception respectueuse du droit d'auteur :** les fichiers vidéo ne sont pas redistribués ; seuls les identifiants et URL sont fournis.
- **Format prêt pour la recherche :** les fichiers JSONL rendent le jeu de données facile à parcourir en flux, filtrer et croiser avec les fichiers vidéo.

## Démarrage rapide

Installez les dépendances de base :

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

Chargez les métadonnées racine directement depuis Hugging Face :

```python
from datasets import load_dataset

repo_id = "choucsan/NBA_Games"
dataset = load_dataset(repo_id, data_files="nba_games.jsonl")
games = dataset["train"]

print(games[0])
```

Vous pouvez également télécharger le fichier de métadonnées avec `huggingface_hub` :

```python
from huggingface_hub import hf_hub_download
import json

repo_id = "choucsan/NBA_Games"
path = hf_hub_download(
    repo_id=repo_id,
    filename="nba_games.jsonl",
    repo_type="dataset",
)

with open(path, "r", encoding="utf-8") as f:
    games = [json.loads(line) for line in f]

print(f"Loaded {len(games)} games")
```

Lisez les fichiers *box-score* et *play-by-play* pour un match donné :

```python
from huggingface_hub import hf_hub_download
import json

repo_id = "choucsan/NBA_Games"
game_dir = "games/2016-02-27-gsw-vs-okc"

box_path = hf_hub_download(repo_id, f"{game_dir}/box-score.jsonl", repo_type="dataset")
pbp_path = hf_hub_download(repo_id, f"{game_dir}/play-by-play.jsonl", repo_type="dataset")

with open(box_path, "r", encoding="utf-8") as f:
    box_score = [json.loads(line) for line in f]

with open(pbp_path, "r", encoding="utf-8") as f:
    play_by_play = [json.loads(line) for line in f]

print(len(box_score), len(play_by_play))
```

Téléchargez une vidéo YouTube de manière autonome lorsque cela est autorisé :

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2016-02-27-gsw-vs-okc/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=I33o9UnUe1A"
```

Veuillez vous assurer que le téléchargement et l'utilisation des vidéos respectent les conditions d'utilisation de YouTube, les règles de droit d'auteur ainsi que vos politiques locales de recherche.

## Applications

NBA Games peut être employé dans divers contextes de recherche et de développement.

| Application | Apport de NBA Games |
| --- | --- |
| Compréhension de vidéos longues | Permet le raisonnement temporel sur des retransmissions de basket-ball de 1 h 30 à 2 h 30 |
| Localisation d'événements | Relie des requêtes textuelles éparses aux événements *play-by-play* et aux chronologies vidéo |
| Recherche visuelle | Permet de retrouver des actions, joueurs, équipes et situations de match |
| Prédiction temporelle | Soutient la modélisation de l'évolution du score, de la prochaine action, de la dynamique et de la probabilité de victoire |
| Compréhension des actions | Fournit des types d'événements pour les tirs réussis, fautes, rebonds, pertes de balle, remplacements, etc. |
| Question-réponse multimodale | Combine preuves vidéo, descriptions d'actions et statistiques *box-score* pour la réponse aux questions |
| Agents de basket-ball | Fournit un contexte sur l'intégralité du match pour des agents capables de rechercher des matchs, répondre à des questions tactiques, résumer des possessions et rédiger des rapports d'entraîneur |
| Recherche en arbitrage IA | Permet d'expérimenter sur la compréhension des fautes, le timing des coups de sifflet, la vérification d'événements et l'aide à la décision fondée sur les règles à partir des signaux vidéo et *play-by-play* |
| Résumés vidéo automatisés | Facilite la détection des tirs décisifs, séries de points, prolongations, séquences de joueurs vedettes et possessions charnières |
| Analyse sportive | Soutient l'analyse des performances individuelles et collectives sur l'ensemble d'un match |

## Liens

- **GitHub :** [github.com/choucisan/nba_games](https://github.com/choucisan/nba_games)
- **Hugging Face :** [huggingface.co/datasets/choucsan/NBA_Games](https://huggingface.co/datasets/choucsan/NBA_Games)
- **Playlist YouTube :** [PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY](https://www.youtube.com/playlist?list=PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY)

## Citation et contact

Si NBA Games vous aide dans vos travaux, pensez à inclure un lien vers le dépôt ou la page du jeu de données. Pour toute question, correction ou collaboration, contactez [choucisan@gmail.com](mailto:choucisan@gmail.com).
