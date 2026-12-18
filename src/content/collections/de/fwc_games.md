---
title: "FIFA World Cup Games"
description: "Ein Videometadaten-Datensatz vollständiger FIFA-Weltmeisterschaftsspiele mit 40 YouTube-Partien, verknüpft mit strukturierten Spielstatistiken, Aufstellungen, Ereignis-Timelines, Formationen, Spielorten und Tipp-Umfragen."
pubDate: 2026-06-09
platform: "Hugging Face"
tags: ["Datensatz", "FIFA-Weltmeisterschaft", "Fußball", "Sport", "Langvideo-Verständnis", "Multimodal"]
image: /assets/collections/fwc_games/poster.jpeg
githubUrl: "https://github.com/choucisan/fwc_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games"
---

# FIFA World Cup Games: Ein Fußballvideo-Datensatz mit vollständigen Spielen

**FIFA World Cup Games** ist ein quelloffener Datensatz für das Verständnis langer Fußballvideos. Er umfasst **40 YouTube-Referenzen vollständiger Spiele** klassischer FIFA-Weltmeisterschaften und verknüpft jede Partie mit strukturierten Fußball-Annotationen – darunter Spielmetadaten, Teamstatistiken, Aufstellungen, Formationen, textuelle Ereignis-Timelines, Spielortinformationen, Schiedsrichter, Zuschauerzahlen sowie Tipp-Umfragen vor Spielbeginn.

Statt Videodateien selbst weiterzuverbreiten, speichert der Datensatz YouTube-Video-IDs und URLs, sodass Nutzerinnen und Nutzer die Videos eigenständig abrufen können, sofern Anwendungsfall, Urheberrecht, die YouTube-Nutzungsbedingungen und lokale Forschungsrichtlinien dies erlauben. Damit bildet der Datensatz eine strukturierte Brücke zwischen vollständigen Fußballübertragungen, Spielstatistiken, Ereignisverläufen und Turnierkontext.

## Warum es FIFA World Cup Games gibt

Vollständige Fußballübertragungen sind lang, taktisch anspruchsvoll und stark kontextabhängig. Ein einziges WM-Spiel kann über 90 Minuten ununterbrochenen Spielbetriebs sowie Auswechslungen, Karten, Tore, taktische Umstellungen, Nachspielzeit, Verlängerung, Elfmeterschießen und wechselndes Momentum umfassen.

FIFA World Cup Games bündelt diese Herausforderung in einem kompakten, strukturierten Datensatz, in dem jede enthaltene Partie mit spielbezogenen Belegen verknüpft ist. Dieses Setting ist wertvoll, weil Fußballübertragungen von Natur aus vielfältige multimodale Signale liefern:

- Langvideos mit durchgehendem taktischem und zeitlichem Kontext;
- Teamstatistiken wie Schüsse, Ballbesitz, Fouls, Ecken, Pässe und Karten;
- Startaufstellungen, Ersatzspieler und Formationen;
- aus Quellen abgeleitete textuelle Ereignis-Timelines zu Toren, Karten, Auswechslungen, Angriffen und Spielverlauf;
- Metadaten zu Stadion, Zuschauerzahl, Schiedsrichtern, Wetter und Turnierphase;
- Tipp-Umfragen vor Spielbeginn, die sich mit den tatsächlichen Endergebnissen vergleichen lassen;
- YouTube-Metadaten zum Auffinden und Abrufen der ursprünglichen vollständigen Spielübertragungen.

Durch die Verbindung vollständiger Spielvideos mit strukturierten Fußball-Annotationen unterstützt FIFA World Cup Games Forschung zu Langvideo-Schlussfolgern, Sportanalytik, multimodalem Retrieval, zeitlicher Vorhersage, spielbezogenem Question Answering und Fußball-Agentensystemen.

## Überblick über den Datensatz

FIFA World Cup Games enthält eine übergeordnete Datei `meta.jsonl` sowie einen Ordner pro strukturiertem Spiel. Jeder Spielordner umfasst Metadaten, Statistiken, Ereignis-Timelines, Aufstellungen und Tipp-Umfragen.

### Zentrale Kennzahlen

| Kennzahl | Wert |
| --- | --- |
| Indexierte YouTube-Videoeinträge | 40 |
| Strukturierte Spielordner | 40 |
| Abgedeckte WM-Turniere | 7 Turniere, von Frankreich 1998 bis Katar 2022 |
| Unterschiedliche Nationalmannschaften | 25 |
| Ereignis-Timeline-Zeilen insgesamt | 3.543 |
| Ereigniszeilen pro Spiel | 4 bis 465, Durchschnitt 88,6 |
| Abgedeckte Turnierphasen | Gruppenphase, Achtelfinale, Viertelfinale, Halbfinale, Finale |
| Beobachtete Statistikfelder | 22 Kennzahlen auf Teamebene |
| Videoverteilung | Videodateien sind nicht enthalten; YouTube-IDs und URLs werden bereitgestellt |

### Abgedeckte Turniere

| Turnier | Indexierte Videos | Strukturierte Spiele |
| --- | ---: | ---: |
| 2022 Katar | 8 | 8 |
| 2018 Russland | 10 | 10 |
| 2014 Brasilien | 8 | 8 |
| 2010 Südafrika | 3 | 3 |
| 2006 Deutschland | 5 | 5 |
| 2002 Südkorea/Japan | 4 | 4 |
| 1998 Frankreich | 2 | 2 |

### Abgedeckte Turnierphasen

| Phase | Strukturierte Spiele |
| --- | ---: |
| Gruppenphase | 20 |
| Achtelfinale | 8 |
| Viertelfinale | 5 |
| Halbfinale | 2 |
| Finale | 5 |

## `meta.jsonl`

`meta.jsonl` ist der übergeordnete Video- und Quellenlink-Index. Jede Zeile beschreibt ein enthaltenes YouTube-Spiel.

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `video_id` | string | YouTube-Video-ID |
| `url` | string | YouTube-Watch-URL |
| `title` | string | Originaler oder leicht bereinigter YouTube-Videotitel |
| `teams` | list[string] | Geparste Mannschaften der Partie |
| `world_cup` | string | WM-Turnier, z. B. `2022 Qatar` |
| `match_info_url` | string | Verknüpfte Soccer365-Spielseite |

Ein repräsentativer Metadateneintrag sieht wie folgt aus:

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

## Datensatzstruktur

Jedes strukturierte Spiel liegt unter `games/`. Die Ordnernamen folgen einer stabilen, menschenlesbaren Konvention aus Turnierjahr, Turnierphase und Mannschaften.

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

Die Namenskonvention für Ordner lautet:

```text
YYYY-stage-TeamA-vs-TeamB
```

Beispiele:

```text
2022-final-Argentina-vs-France
2014-semi-finals-Brazil-vs-Germany
2018-group-stage-Germany-vs-Mexico
```

Das Repository enthält keine heruntergeladenen Videodateien. Nutzerinnen und Nutzer können die Videos bei entsprechender Berechtigung eigenständig über `video_id` oder `url` abrufen.

## Spielmetadaten

Jede Datei `metadata.json` verknüpft das YouTube-Quellvideo mit normalisiertem Spielkontext.

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `source_video.id` | string | YouTube-Video-ID |
| `source_video.url` | string | YouTube-Watch-URL |
| `source_video.title` | string | Bereinigter Spieltitel |
| `source_video.date` | string | Spieldatum im Format `YYYY-MM-DD`, sofern verfügbar |
| `match_info.home_team` | string | Heim- bzw. erstgenannte Mannschaft aus der Spielquelle |
| `match_info.away_team` | string | Auswärts- bzw. zweitgenannte Mannschaft aus der Spielquelle |
| `match_info.stage` | string | Turnierphase |
| `match_info.datetime` | string | Datums- und Zeitangabe der Quelle |
| `match_info.stadium` | string | Stadionname |
| `match_info.location` | string | Stadt und Land des Stadions |
| `match_info.temperature` | string | Temperaturangabe der Quelle, sofern verfügbar |
| `match_info.weather` | string | Wetterbeschreibung, sofern verfügbar |
| `match_info.viewers` | string | Zuschauerzahl |
| `match_info.referees` | list[string] | Schiedsrichtergespann, sofern verfügbar |
| `soccer365_url` | string | Quellseite des Spiels |

Eine repräsentative Metadatendatei sieht wie folgt aus:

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

## Spielstatistiken

Jede Datei `stats.json` speichert Spielstatistiken auf Teamebene. Der genaue Umfang der Kennzahlen variiert von Spiel zu Spiel, da ältere Quellseiten weniger Felder bereitstellen als neuere Partien.

Zu den gängigen Statistiken zählen:

| Statistik | Beschreibung |
| --- | --- |
| `Expected Goals (xG)` | Expected Goals, sofern verfügbar – vorwiegend bei neueren Spielen |
| `Shots` | Schüsse insgesamt |
| `Shots on Target` | Schüsse aufs Tor |
| `Saves` | Paraden des Torwarts |
| `Possession %` | Ballbesitzanteil in Prozent |
| `Corners` | Eckbälle |
| `Fouls` | Begangene Fouls |
| `Offsides` | Abseitsstellungen |
| `Yellow Cards` | Gelbe Karten |
| `Red cards` | Rote Karten |
| `Attacks` | Angriffssequenzen laut Quellseite |
| `Dangerous Attacks` | Gefährliche Angriffe laut Quellseite |
| `Passes` | Pässe insgesamt |
| `Pass Accuracy %` | Passgenauigkeit in Prozent |
| `Free Kicks` | Freistöße |
| `Throw-ins` | Einwürfe |
| `Crosses` | Flanken |
| `Tackles` | Zweikämpfe / Tacklings |

Eine repräsentative Statistikdatei sieht wie folgt aus:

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

## Ereignis-Timelines

Jede Datei `events.json` enthält eine aus der Quelle abgeleitete textuelle Timeline. Die Einträge sind chronologisch sortiert, sofern die Quelle einen ausführlichen Spielbericht bereitstellt. Ältere Spiele enthalten unter Umständen nur eine kompakte Liste der wichtigsten Spielereignisse.

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `minute` | string | Spielminute oder Quellenmarkierung |
| `type` | string | Ereignistyp-Code der Quelle, z. B. `whistle`, `goal`, `subst`, `yc` oder `rc` |
| `description` | string | Menschenlesbarer Ereignistext |

Eine repräsentative Ereignisfolge sieht wie folgt aus:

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

Dieses Feld sollte als textuelle Ereignis-Timeline verstanden werden und nicht als bildgenauer offizieller Tracking-Feed.

## Aufstellungen und Tipp-Umfragen

Jede Datei `lineups.json` speichert Startelf, Ersatzspieler und Formationen.

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `<team>.starting` | list[object] | Spieler der Startelf |
| `<team>.substitutes` | list[object] | Spieler auf der Ersatzbank |
| `number` | string | Rückennummer |
| `name` | string | Spielername |
| `formation.<team>` | string | Formation, z. B. `4-3-3` |

Jede Datei `prediction.json` enthält die Nutzer-Tipp-Umfrage der Quellseite vor Spielbeginn, einschließlich Prozentanteilen und Stimmenzahlen für den Sieg jeder Mannschaft sowie ein Unentschieden.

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

## Erstellungs-Pipeline

Der Datensatz wird über eine mehrstufige Crawling- und Bereinigungs-Pipeline aufgebaut, die auf Quellennachvollziehbarkeit und Korrektheit auf Spielebene ausgelegt ist.

### 1. Playlist-Extraktion

Die Pipeline startet mit der YouTube-Playlist vollständiger FIFA-WM-Spiele `PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y`. Aus der Playlist werden Video-IDs, URLs, Titel sowie Hinweise auf Mannschaften und Jahrgänge extrahiert.

### 2. Spiel-Normalisierung

Mannschaftsnamen und WM-Turniere werden aus den YouTube-Titeln geparst. Aliasnamen wie `Korea Republic` werden zu `South Korea` normalisiert, und Turniere wie `2022 Qatar`, `2018 Russia` und `2002 Korea/Japan` werden auf einheitliche Bezeichnungen abgebildet.

### 3. Verknüpfung mit externen Spielseiten

Jeder Videoeintrag wird mit einer Soccer365-Spielseite verknüpft, sofern eine eindeutige Zuordnung möglich ist.

### 4. Crawling strukturierter Daten

Für verknüpfte Partien werden strukturierte Spielmetadaten, Stadionangaben, Zuschauerzahlen, Schiedsrichter, Aufstellungen, Formationen, Teamstatistiken, textuelle Ereignis-Timelines und Ergebnisse der Tipp-Umfragen gecrawlt.

### 5. Paketierung auf Ordnerebene

Die strukturierten Daten werden in einem eigenen Ordner pro Spiel mit stabilen, menschenlesbaren Ordnernamen abgelegt.

### 6. Abschließende Validierung

Jedes strukturierte Spiel wird auf Vollständigkeit der Dateien geprüft. Jeder aufgenommene Spielordner enthält `metadata.json`, `stats.json`, `events.json`, `lineups.json` und `prediction.json`.

## Schnellstart

Installieren Sie die grundlegenden Abhängigkeiten:

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

Laden Sie die übergeordneten Metadaten von Hugging Face:

```python
from datasets import load_dataset

repo_id = "choucsan/FIFA_World_Cup_Games"
dataset = load_dataset(repo_id, data_files="meta.jsonl")
records = dataset["train"]

print(records[0])
```

Lesen Sie ein strukturiertes Spiel lokal ein:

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

Laden Sie ein YouTube-Video eigenständig herunter, sofern zulässig:

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2022-final-Argentina-vs-France/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=ORzHdV_NVnQ"
```

Bitte stellen Sie sicher, dass das Herunterladen und Nutzen der Videos den Nutzungsbedingungen von YouTube, dem Urheberrecht sowie Ihren lokalen Forschungsrichtlinien entspricht.

## Anwendungsbereiche

FIFA World Cup Games eignet sich für vielfältige Forschungs- und Entwicklungszwecke.

| Anwendung | Wie FIFA World Cup Games hilft |
| --- | --- |
| Langvideo-Verständnis | Unterstützt das Schlussfolgern über Fußballübertragungen von über 90 Minuten samt Verlängerung und Elfmeterschießen |
| Ereignislokalisierung | Verknüpft textuelle Ereignis-Timelines mit Toren, Auswechslungen, Karten, Paraden, Angriffen und Spielphasen |
| Visuelles Retrieval | Ermöglicht das Auffinden von Toren, Ecken, Fouls, Auswechslungen und taktischen Sequenzen per Textanfrage |
| Zeitliche Vorhersage | Unterstützt Vorhersagen zum nächsten Ereignis, Momentum-Modellierung, Spielstandsverläufe und Analysen von Vorab-Erwartungen |
| Multimodales QA | Kombiniert Videobelege, Statistiken, Aufstellungen, Formationen, Ereignistexte, Spielorte und Turnierkontext |
| Fußball-Agenten | Liefert vollständigen Spielkontext für Agenten, die Partien durchsuchen, taktische Fragen beantworten, Ereignisverläufe zusammenfassen und Scouting-Berichte erstellen |
| KI-Schiedsrichter-Forschung | Ermöglicht Experimente zum Foul- und Kartenverständnis, zur Vorfallsprüfung, zu Schiedsrichter-Assistenten und regelbasierter Entscheidungsunterstützung |
| Automatisierte Highlights | Unterstützt die Erkennung von Toren, Roten Karten, späten Siegtreffern, Elfmeterschießen, Comebacks und legendären WM-Momenten |
| Sportanalytik | Unterstützt Formationsanalysen, statistische Teamvergleiche, turnierübergreifende Trends und historische Spielvergleiche |

## Links

- **Hugging Face:** [huggingface.co/datasets/choucsan/FIFA_World_Cup_Games](https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games)
- **YouTube-Playlist:** [PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y](https://www.youtube.com/playlist?list=PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y)

## Zitation und Kontakt

Wenn FIFA World Cup Games Ihre Arbeit unterstützt, verlinken Sie gerne auf die Datensatzseite. Für Fragen, Korrekturen oder Zusammenarbeit wenden Sie sich an [choucisan@gmail.com](mailto:choucisan@gmail.com).
