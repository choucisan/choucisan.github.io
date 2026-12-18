---
title: "Matchs de la Coupe du Monde FIFA"
description: "Un jeu de données de métadonnées vidéo de matchs complets de la Coupe du Monde FIFA regroupant 40 matchs YouTube reliés à des statistiques structurées, compositions d'équipes, chronologies d'événements, formations, stades et sondages de pronostics."
pubDate: 2026-06-09
platform: "Hugging Face"
tags: ["Jeu de données", "Coupe du Monde FIFA", "Football", "Sports", "Compréhension de vidéos longues", "Multimodal"]
image: /assets/collections/fwc_games/poster.jpeg
githubUrl: "https://github.com/choucisan/fwc_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games"
---

# Matchs de la Coupe du Monde FIFA : un jeu de données vidéo de matchs de football complets

**FIFA World Cup Games** est un jeu de données open source consacré à la compréhension de vidéos longues de football. Il fournit **40 références YouTube de matchs complets** issus de rencontres emblématiques de la Coupe du Monde FIFA, et relie chaque match à des annotations footballistiques structurées : métadonnées de la rencontre, statistiques d'équipes, compositions, formations tactiques, chronologies textuelles d'événements, informations sur le stade, arbitres, affluence et sondages de pronostics d'avant-match.

Au lieu de redistribuer les fichiers vidéo, le jeu de données stocke les identifiants et URL YouTube afin que les utilisateurs puissent récupérer les vidéos de manière indépendante lorsque leur cas d'usage, les règles de droit d'auteur, les conditions d'utilisation de YouTube et leurs politiques locales de recherche le permettent. L'ensemble forme ainsi un pont structuré entre les retransmissions intégrales de football, les statistiques de match, les récits d'événements et le contexte du tournoi.

## Pourquoi FIFA World Cup Games existe

Les retransmissions intégrales de matchs de football sont longues, tactiques et fortement contextualisées. Une seule rencontre de Coupe du Monde peut dépasser 90 minutes de jeu continu et comporter des remplacements, des cartons, des buts, des ajustements tactiques, du temps additionnel, des prolongations, une séance de tirs au but et de multiples renversements de dynamique.

FIFA World Cup Games concentre ce défi dans un jeu de données compact mais rigoureusement structuré, où chaque match retenu est associé à des données probantes à l'échelle de la rencontre. Ce cadre est précieux car les retransmissions de football recèlent naturellement de riches signaux multimodaux :

- des vidéos longues offrant un contexte tactique et temporel continu ;
- des statistiques d'équipe telles que les tirs, la possession, les fautes, les corners, les passes et les cartons ;
- les onze de départ, les remplaçants et les dispositifs tactiques ;
- des chronologies textuelles d'événements issues de la source pour les buts, cartons, remplacements, attaques et temps forts ;
- des métadonnées sur le stade, l'affluence, le corps arbitral, la météo et le tour de la compétition ;
- des sondages de pronostics d'avant-match comparables au résultat final ;
- des métadonnées YouTube permettant de localiser et récupérer les retransmissions intégrales d'origine.

En reliant des vidéos de matchs complets à des annotations footballistiques structurées, FIFA World Cup Games soutient la recherche en raisonnement sur vidéos longues, analyse sportive, recherche multimodale, prédiction temporelle, question-réponse sur des matchs et systèmes d'agents spécialisés en football.

## Aperçu du jeu de données

FIFA World Cup Games comprend un fichier `meta.jsonl` à la racine ainsi qu'un dossier dédié à chaque match structuré. Chaque dossier de match contient les métadonnées, statistiques, chronologies d'événements, compositions et sondages de pronostics.

### Statistiques clés

| Statistique | Valeur |
| --- | --- |
| Enregistrements vidéo YouTube indexés | 40 |
| Dossiers de matchs structurés | 40 |
| Éditions de la Coupe du Monde couvertes | 7 éditions, de France 1998 à Qatar 2022 |
| Sélections nationales distinctes | 25 |
| Nombre total d'entrées de chronologie d'événements | 3 543 |
| Entrées d'événements par match | de 4 à 465, moyenne de 88,6 |
| Tours couverts | Phase de groupes, huitièmes de finale, quarts de finale, demi-finales, finale |
| Champs statistiques observés | 22 indicateurs au niveau des équipes |
| Distribution vidéo | Les fichiers vidéo ne sont pas inclus ; seuls les identifiants et URL YouTube sont fournis |

### Couverture par édition

| Édition | Vidéos indexées | Matchs structurés |
| --- | ---: | ---: |
| 2022 Qatar | 8 | 8 |
| 2018 Russie | 10 | 10 |
| 2014 Brésil | 8 | 8 |
| 2010 Afrique du Sud | 3 | 3 |
| 2006 Allemagne | 5 | 5 |
| 2002 Corée du Sud / Japon | 4 | 4 |
| 1998 France | 2 | 2 |

### Couverture par tour

| Tour | Matchs structurés |
| --- | ---: |
| Phase de groupes | 20 |
| Huitièmes de finale | 8 |
| Quarts de finale | 5 |
| Demi-finales | 2 |
| Finale | 5 |

## `meta.jsonl`

`meta.jsonl` constitue l'index racine des vidéos et des liens sources. Chaque ligne décrit un match YouTube retenu.

| Champ | Type | Description |
| --- | --- | --- |
| `video_id` | string | Identifiant vidéo YouTube |
| `url` | string | URL de visionnage YouTube |
| `title` | string | Titre YouTube original ou légèrement nettoyé |
| `teams` | list[string] | Équipes extraites pour la rencontre |
| `world_cup` | string | Édition de la Coupe du Monde, par exemple `2022 Qatar` |
| `match_info_url` | string | Page de match Soccer365 associée |

Voici un exemple représentatif d'entrée de métadonnées :

```json
{
  "video_id": "HxBqMbI5kqQ",
  "url": "https://www.youtube.com/watch?v=HxBqMbI5kqQ",
  "title": "FULL MATCH: Brazil v Croatia | Quarter-Finals | FIFA WORLD CUP QATAR 2022",
  "teams": ["Brazil", "Croatia"],
  "world_cup": "2022 Qatar",
  "match_info_url": "https://soccer365.net/games/15292867/"
}
```

## Structure du jeu de données

Chaque match structuré est rangé sous `games/`. Les noms de dossiers suivent une convention stable et lisible par l'humain fondée sur l'année de l'édition, le tour de la compétition et les équipes.

```text
FIFA_World_Cup_Games/
├── meta.jsonl
├── images/
│   └── poster.jpeg
├── games/
│   ├── 2022-final-Argentina-vs-France/
│   │   ├── metadata.json
│   │   ├── stats.json
│   │   ├── events.json
│   │   ├── lineups.json
│   │   └── prediction.json
│   ├── 2018-group-stage-Germany-vs-Mexico/
│   │   ├── metadata.json
│   │   ├── stats.json
│   │   ├── events.json
│   │   ├── lineups.json
│   │   └── prediction.json
│   └── ...
└── poster_assets/
    └── thumbnails/
```

La convention de nommage des dossiers est :

```text
YYYY-stage-TeamA-vs-TeamB
```

Par exemple :

```text
2022-final-Argentina-vs-France
2014-semi-finals-Brazil-vs-Germany
2018-group-stage-Germany-vs-Mexico
```

Le dépôt n'inclut pas de fichiers vidéo téléchargés. Les utilisateurs peuvent utiliser les champs `video_id` ou `url` pour récupérer les vidéos de façon autonome lorsque cela est autorisé.

## Métadonnées des matchs

Chaque fichier `metadata.json` relie la vidéo YouTube source au contexte normalisé de la rencontre.

| Champ | Type | Description |
| --- | --- | --- |
| `source_video.id` | string | Identifiant vidéo YouTube |
| `source_video.url` | string | URL de visionnage YouTube |
| `source_video.title` | string | Titre nettoyé du match |
| `source_video.date` | string | Date du match au format `YYYY-MM-DD` lorsqu'elle est disponible |
| `match_info.home_team` | string | Équipe à domicile / listée en premier dans la source |
| `match_info.away_team` | string | Équipe à l'extérieur / listée en second dans la source |
| `match_info.stage` | string | Tour de la compétition |
| `match_info.datetime` | string | Chaîne date/heure fournie par la source |
| `match_info.stadium` | string | Nom du stade |
| `match_info.location` | string | Ville et pays du stade |
| `match_info.temperature` | string | Température fournie par la source lorsqu'elle est disponible |
| `match_info.weather` | string | Conditions météorologiques lorsqu'elles sont disponibles |
| `match_info.viewers` | string | Affluence |
| `match_info.referees` | list[string] | Corps arbitral lorsqu'il est disponible |
| `soccer365_url` | string | Page source du match |

Voici un exemple représentatif de fichier de métadonnées :

```json
{
  "source_video": {
    "id": "ORzHdV_NVnQ",
    "url": "https://www.youtube.com/watch?v=ORzHdV_NVnQ",
    "title": "Argentina vs France -- 2022 FIFA World Cup Final",
    "date": "2022-12-18"
  },
  "match_info": {
    "home_team": "Argentina",
    "away_team": "France",
    "stage": "final",
    "datetime": "18.12.2022 23:59",
    "stadium": "Lusail",
    "location": "Lusail, Qatar",
    "temperature": "+35C",
    "viewers": "88,966",
    "referees": []
  },
  "soccer365_url": "https://soccer365.net/games/15292874/"
}
```

## Statistiques des matchs

Chaque fichier `stats.json` stocke les statistiques collectives de la rencontre. L'ensemble exact de statistiques varie selon les matchs, les pages sources plus anciennes exposant moins de champs que les rencontres récentes.

Les statistiques courantes comprennent :

| Statistique | Description |
| --- | --- |
| `Expected Goals (xG)` | Buts attendus (xG) lorsqu'ils sont disponibles, principalement pour les matchs récents |
| `Shots` | Nombre total de tirs |
| `Shots on Target` | Tirs cadrés |
| `Saves` | Arrêts du gardien |
| `Possession %` | Pourcentage de possession de balle |
| `Corners` | Corners |
| `Fouls` | Fautes commises |
| `Offsides` | Hors-jeu signalés |
| `Yellow Cards` | Cartons jaunes |
| `Red cards` | Cartons rouges |
| `Attacks` | Séquences offensives recensées par la page source |
| `Dangerous Attacks` | Attaques dangereuses recensées par la page source |
| `Passes` | Nombre total de passes |
| `Pass Accuracy %` | Pourcentage de passes réussies |
| `Free Kicks` | Coups francs |
| `Throw-ins` | Touches |
| `Crosses` | Centres |
| `Tackles` | Tacles |

Voici un exemple représentatif de fichier de statistiques :

```json
{
  "Expected Goals (xG)": {
    "Argentina": "3.3",
    "France": "2.2"
  },
  "Shots": {
    "Argentina": "21",
    "France": "10"
  },
  "Shots on Target": {
    "Argentina": "9",
    "France": "5"
  }
}
```

## Chronologies d'événements

Chaque fichier `events.json` enregistre une chronologie textuelle extraite de la source. Les lignes sont triées par ordre chronologique lorsque la source propose un compte rendu détaillé. Les rencontres plus anciennes peuvent ne contenir qu'une liste compacte des faits marquants.

| Champ | Type | Description |
| --- | --- | --- |
| `minute` | string | Minute du match ou marqueur issu de la source |
| `type` | string | Code de type d'événement source, par exemple `whistle`, `goal`, `subst`, `yc` ou `rc` |
| `description` | string | Texte descriptif de l'événement lisible par un humain |

Voici un exemple représentatif de séquence d'événements :

```json
[
  {
    "minute": "-",
    "type": "whistle",
    "description": "The referee starts the match"
  },
  {
    "minute": "1",
    "type": "",
    "description": "Mexico kick-off, and the game is underway."
  },
  {
    "minute": "7",
    "type": "",
    "description": "Good effort by Mats Hummels as he directs a shot on target, but the keeper saves it"
  }
]
```

Ce champ doit être considéré comme une chronologie textuelle d'événements et non comme un flux officiel de suivi synchronisé à l'image près.

## Compositions et sondages de pronostics

Chaque fichier `lineups.json` contient les titulaires, les remplaçants et les dispositifs tactiques.

| Champ | Type | Description |
| --- | --- | --- |
| `<team>.starting` | list[object] | Onze de départ |
| `<team>.substitutes` | list[object] | Joueurs sur le banc des remplaçants |
| `number` | string | Numéro de maillot |
| `name` | string | Nom du joueur |
| `formation.<team>` | string | Dispositif tactique, par exemple `4-3-3` |

Chaque fichier `prediction.json` enregistre le sondage de pronostics des utilisateurs avant le match tel qu'il figure sur la page source, incluant les pourcentages et le nombre de votes pour la victoire de chaque équipe et le match nul.

```json
{
  "Argentina win": {
    "percentage": "36",
    "votes": "569"
  },
  "draw": {
    "percentage": "34",
    "votes": "525"
  },
  "France win": {
    "percentage": "30",
    "votes": "472"
  }
}
```

## Pipeline de construction

Le jeu de données est construit au moyen d'un pipeline de collecte et de nettoyage en plusieurs étapes qui met l'accent sur la traçabilité des sources et la fiabilité au niveau de chaque rencontre.

### 1. Extraction de la playlist

Le pipeline part de la playlist YouTube de matchs complets de la Coupe du Monde FIFA `PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y`. Les identifiants vidéo, URL, titres et indices relatifs aux équipes et aux années sont extraits de la playlist.

### 2. Normalisation des matchs

Les noms d'équipes et les éditions de la Coupe du Monde sont extraits des titres YouTube. Des variantes telles que `Korea Republic` sont normalisées en `South Korea`, et les éditions telles que `2022 Qatar`, `2018 Russia` ou `2002 Korea/Japan` sont associées à des libellés homogènes.

### 3. Appariement avec une source externe

Chaque enregistrement vidéo est relié à une page de match Soccer365 dès qu'une correspondance fiable peut être établie.

### 4. Collecte des données structurées

Pour les matchs appariés, le pipeline collecte les métadonnées structurées, les informations sur le stade, l'affluence, les arbitres, les compositions, les formations, les statistiques d'équipe, les chronologies textuelles d'événements et les résultats des sondages de pronostics.

### 5. Empaquetage par dossier

Les données structurées sont rangées dans un dossier par match selon des noms de dossiers stables et lisibles par l'humain.

### 6. Validation finale

La couverture documentaire de chaque match structuré est vérifiée. Chaque dossier de match retenu inclut `metadata.json`, `stats.json`, `events.json`, `lineups.json` et `prediction.json`.

## Démarrage rapide

Installez les dépendances de base :

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

Chargez les métadonnées racine depuis Hugging Face :

```python
from datasets import load_dataset

repo_id = "choucsan/FIFA_World_Cup_Games"
dataset = load_dataset(repo_id, data_files="meta.jsonl")
records = dataset["train"]

print(records[0])
```

Lisez un match structuré en local :

```python
import json
from pathlib import Path

game_dir = Path("games/2022-final-Argentina-vs-France")

metadata = json.load(open(game_dir / "metadata.json", encoding="utf-8"))
stats = json.load(open(game_dir / "stats.json", encoding="utf-8"))
events = json.load(open(game_dir / "events.json", encoding="utf-8"))
lineups = json.load(open(game_dir / "lineups.json", encoding="utf-8"))
prediction = json.load(open(game_dir / "prediction.json", encoding="utf-8"))

print(metadata["source_video"]["url"])
print(stats["Shots"])
print(events[:3])
print(lineups["formation"])
print(prediction)
```

Téléchargez une vidéo YouTube de manière autonome lorsque cela est autorisé :

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2022-final-Argentina-vs-France/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=ORzHdV_NVnQ"
```

Veuillez vous assurer que le téléchargement et l'utilisation des vidéos respectent les conditions d'utilisation de YouTube, les règles de droit d'auteur ainsi que vos politiques locales de recherche.

## Applications

FIFA World Cup Games se prête à de nombreux cas d'usage en recherche et développement.

| Application | Apport de FIFA World Cup Games |
| --- | --- |
| Compréhension de vidéos longues | Permet le raisonnement sur des retransmissions de football de plus de 90 minutes, prolongations et tirs au but compris |
| Localisation d'événements | Relie les chronologies textuelles aux buts, remplacements, cartons, arrêts, attaques et phases de jeu |
| Recherche visuelle | Permet de retrouver des buts, corners, fautes, remplacements et séquences tactiques à partir de requêtes textuelles |
| Prédiction temporelle | Soutient la prédiction de l'événement suivant, la modélisation de la dynamique, l'évolution du score et l'analyse des attentes d'avant-match |
| Question-réponse multimodale | Combine preuves vidéo, statistiques, compositions, formations, descriptions d'événements, stades et contexte du tournoi |
| Agents footballistiques | Fournit un contexte sur l'ensemble du match pour des agents capables de rechercher des séquences, répondre à des questions tactiques, résumer le déroulé et rédiger des rapports de type scouting |
| Recherche en arbitrage IA | Permet d'expérimenter sur la compréhension des fautes et cartons, la vérification d'incidents, les flux d'assistance arbitrale et l'aide à la décision fondée sur les lois du jeu |
| Résumés vidéo automatisés | Facilite la détection des buts, cartons rouges, buts décisifs en fin de match, tirs au but, remontées et moments cultes de Coupe du Monde |
| Analyse sportive | Soutient l'analyse des dispositifs tactiques, la comparaison statistique entre équipes, les tendances par édition et la comparaison historique de rencontres |

## Liens

- **Hugging Face :** [huggingface.co/datasets/choucsan/FIFA_World_Cup_Games](https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games)
- **Playlist YouTube :** [PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y](https://www.youtube.com/playlist?list=PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y)

## Citation et contact

Si FIFA World Cup Games vous aide dans vos travaux, pensez à inclure un lien vers la page du jeu de données. Pour toute question, correction ou collaboration, contactez [choucisan@gmail.com](mailto:choucisan@gmail.com).
