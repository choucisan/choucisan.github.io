---
title: "NBA Games"
description: "Ein Videometadaten-Datensatz vollständiger NBA-Spiele mit 189 verifizierten YouTube-Partien, verknüpft mit offiziellen Box Scores und Play-by-Play-Annotationen von NBA.com für Langvideo- und multimodale Sportforschung."
pubDate: 2026-05-19
platform: "Hugging Face"
tags: ["Datensatz", "NBA", "Sport", "Langvideo-Verständnis", "Multimodal", "Computer Vision"]
image: /assets/collections/nba_games/nba.jpeg
githubUrl: "https://github.com/choucisan/nba_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/NBA_Games"
---

# NBA Games: Ein Basketballvideo-Datensatz mit vollständigen Spielen

**NBA Games** ist ein quelloffener Datensatz für das Verständnis langer Basketballvideos. Er umfasst **189 verifizierte NBA-Spiele in voller Länge** von YouTube, verknüpft mit offiziellen Box Scores von NBA.com sowie – sofern verfügbar – offiziellen Play-by-Play-Ereignisannotationen.

Statt Videodateien selbst weiterzuverbreiten, stellt der Datensatz YouTube-Video-IDs und URLs bereit, sodass Nutzerinnen und Nutzer die Videos eigenständig herunterladen können, sofern Anwendungsfall, Urheberrecht, die YouTube-Nutzungsbedingungen und lokale Forschungsrichtlinien dies gestatten. Damit dient der Datensatz als strukturierte Brücke zwischen langen Sportübertragungen, offiziellen Statistiken und ereignisbezogenen Spielannotationen.

## Warum es NBA Games gibt

Vollständige Sportvideos sind anspruchsvolle Forschungsgegenstände: Sie sind lang, ereignisdicht, zeitlich stark strukturiert und eng an externe Statistiken gekoppelt. Ein einziges NBA-Spiel kann mehr als zwei Stunden dauern und Hunderte Würfe, Fouls, Rebounds, Ballverluste, Auswechslungen, Führungswechsel und taktische Anpassungen enthalten.

NBA Games fasst diese Herausforderung in einem verifizierten Datensatz zusammen, in dem jedes enthaltene Video mit strukturierten offiziellen Spieldaten verknüpft ist. Dieses Setting ist wertvoll, weil Basketballübertragungen von Natur aus vielfältige multimodale Signale enthalten:

- Langvideos mit durchgehendem zeitlichem Kontext;
- offizielle Play-by-Play-Beschreibungen für Ereignisabfolgen;
- Box-Score-Statistiken für Spieler und Teams;
- Punktestandsverläufe, Verlängerungen, Momentum-Wechsel und spielentscheidende Momente (*Clutch Moments*);
- Team- und Spieleridentitäten, verknüpft mit offiziellen NBA.com-Metadaten;
- YouTube-Metadaten zum Auffinden und Abrufen der ursprünglichen Übertragung.

Durch die Verbindung vollständiger Spielvideos mit offiziellen strukturierten Annotationen unterstützt NBA Games Forschung zu Langvideo-Schlussfolgern, Sportanalytik, multimodalem Retrieval, zeitlicher Vorhersage und Video Question Answering.

## Überblick über den Datensatz

NBA Games umfasst eine übergeordnete Datei `nba_games.jsonl` sowie einen Ordner pro verifiziertem Spiel. Jeder Spielordner enthält offizielle Statistiken, Play-by-Play-Annotationen, Verknüpfungsmetadaten und ein leeres Verzeichnis `video/`, in dem Nutzerinnen und Nutzer eigenständig heruntergeladene Videodateien ablegen können.

### Zentrale Kennzahlen

| Kennzahl | Wert |
| --- | --- |
| Verifizierte Spiele | 189 |
| Gesamtdauer im Datensatz | ~347 Stunden / 1.249.758 Sekunden |
| Rohe Playlist-Einträge | 595 |
| Gültige Vollspiel-Kandidaten vor der NBA.com-Verifizierung | 217 |
| Spiele mit nicht-leerem Play-by-Play | 166 |
| Ältere Spiele mit leeren Play-by-Play-Dateien | 23 |
| Box-Score-Zeilen insgesamt | 5.194 |
| Play-by-Play-Zeilen insgesamt | 81.355 |
| Videoverteilung | Videodateien sind nicht enthalten; YouTube-IDs und URLs werden bereitgestellt |

### `nba_games.jsonl`

Jede Zeile in `nba_games.jsonl` beschreibt ein aufgenommenes YouTube-Spiel.

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `id` | string | YouTube-Video-ID |
| `url` | string | YouTube-Watch-URL |
| `title` | string | Bereinigte Begegnung im Format `Team A vs. Team B` |
| `date` | string | Verifiziertes Spieldatum im Format `YYYY-MM-DD` |
| `duration` | integer | YouTube-Videodauer in Sekunden |
| `description` | string | YouTube-Beschreibung oder der Titel als Fallback, falls keine Beschreibung vorliegt |

Ein repräsentativer Metadateneintrag sieht wie folgt aus:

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

## Datensatzstruktur

Jedes verifizierte Spiel liegt unter `games/`. Die Ordnernamen folgen nach dem Abgleich der offiziellen Auswärts-/Heim-Reihenfolge von NBA.com.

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

Die Namenskonvention für Ordner lautet:

```text
YYYY-MM-DD-away-vs-home
```

Beispiel:

```text
2016-02-27-gsw-vs-okc
```

Das Verzeichnis `video/` ist bewusst leer. Nutzerinnen und Nutzer können dort lokal heruntergeladene Spielvideos ablegen, sofern ihr Anwendungsfall das Herunterladen und Speichern von Videos zulässt.

## Box-Score-Annotationen

Jede Datei `box-score.jsonl` enthält offizielle Box-Score-Informationen von NBA.com für ein einzelnes Spiel. Das JSON-Lines-Format ermöglicht zeilenweises Streaming, ohne die gesamte Datei in den Arbeitsspeicher laden zu müssen.

Es gibt zwei Haupttypen von Zeilen:

| Zeilentyp | Beschreibung |
| --- | --- |
| `team` | Endergebnis auf Teamebene, Viertelergebnisse und aggregierte Statistiken |
| `player` | Spieleridentität, Teamzuordnung, Status-/Kommentarfelder und individuelle Statistiken |

Zu den gemeinsamen Feldern zählen die offizielle Spielverknüpfung, die YouTube-Verknüpfung, das Spieldatum, die NBA-Spiel-ID, die Teamidentität, der Endstand, die Spielabschnitte sowie ein `statistics`-Objekt. Spielerzeilen enthalten darüber hinaus – sofern verfügbar – Felder wie `person_id`, `first_name`, `family_name`, `player_slug`, `position`, `jersey_num` und `comment`.

Eine repräsentative Teamzeile sieht wie folgt aus:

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

## Play-by-Play-Annotationen

Jede Datei `play-by-play.jsonl` enthält offizielle Ereignisannotationen auf Aktionsebene von NBA.com für ein Spiel. Jede Zeile repräsentiert ein nach Spielzeit geordnetes Ereignis.

Zu den üblichen Feldern gehören:

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `game_id` | string | Offizielle NBA-Spiel-ID |
| `nba_game_url` | string | Offizielle NBA.com-Spiel-URL |
| `youtube_id` | string | Verknüpfte YouTube-Video-ID |
| `game_date` | string | Spieldatum |
| `actionNumber` | integer | Fortlaufende Aktionsnummer von NBA.com |
| `period` | integer | Nummer des Viertels oder der Verlängerung |
| `clock` | string | Spieluhr, z. B. `PT11M50.00S` |
| `teamTricode` | string | Der Aktion zugeordnetes Teamkürzel |
| `personId` | integer | Der Aktion zugeordnete Spieler-ID |
| `playerName` | string | Anzeigename des Spielers |
| `description` | string | Menschenlesbare Beschreibung der Spielaktion |
| `actionType` | string | Ereignistyp, z. B. `Foul`, `Jump Ball` oder `Made Shot` |
| `scoreHome` | string | Punktestand des Heimteams nach der Aktion |
| `scoreAway` | string | Punktestand des Auswärtsteams nach der Aktion |

Eine repräsentative Play-by-Play-Zeile sieht wie folgt aus:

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

## Erstellungs-Pipeline

Der Datensatz wird über einen mehrstufigen Bereinigungs- und Verifizierungsprozess erstellt, bei dem Quellennachvollziehbarkeit und Korrektheit auf Spielebene im Mittelpunkt stehen.

### 1. Playlist-Extraktion

Die Pipeline beginnt mit der YouTube-Playlist vollständiger NBA-Spiele `PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY`, einer viel zitierten Sammlung historischer und klassischer NBA-Partien. Aus der Playlist werden Video-IDs, URLs, Titel, Beschreibungen, Laufzeiten, Upload-Daten und Kanalmetadaten extrahiert.

### 2. Filterung gültiger Videos

Der Roh-Crawl umfasst 595 Playlist-Einträge, darunter auch Platzhalterzeilen ohne nutzbare Metadaten. Einträge mit echten Titeln und Laufzeiten werden beibehalten und ergeben 217 gültige Vollspiel-Kandidaten.

### 3. Metadaten-Normalisierung

Jeder Titel wird in ein kanonisches Begegnungsformat wie `Golden State Warriors vs. Oklahoma City Thunder` bereinigt. Daten werden aus Titeln und Beschreibungen geparst, während fehlende oder mehrdeutige Felder mithilfe LLM-gestützter Inferenz und manueller Prüfung ergänzt werden.

### 4. Lokalisierung offizieller Spiele

Für jeden Kandidaten fragt die Pipeline die Datumsseiten von NBA.com ab und gleicht die bereinigte Begegnung mit der offiziellen Spielliste des jeweiligen Tages ab. Dadurch werden YouTube-Videos mit offiziellen NBA-Spielkennungen verknüpft.

### 5. Umgang mit historischen Teams

Historische Kürzel und Franchise-Namen werden normalisiert, darunter `PHL/PHI`, `SAN/SAS`, `NJN/BKN`, `NOH/NOP/CHA`, `SEA/OKC` sowie All-Star-Kürzel wie `EST/WST` und `LBN/GNS`.

### 6. Crawling offizieller Daten

Für zugeordnete Spiele werden die auf den NBA.com-Spielseiten eingebetteten strukturierten Daten heruntergeladen – einschließlich offizieller Box-Score-Daten und, sofern vorhanden, Play-by-Play-Aktionen.

### 7. Abschließende Filterung

Kandidaten, deren Datum und Begegnung sich nicht eindeutig auf NBA.com zuordnen lassen, werden entfernt. Die finale Veröffentlichung enthält 189 verifizierte Spiele.

## Highlights

- **Verifizierte Verknüpfung:** YouTube-Referenzen vollständiger Spiele sind mit offiziellen NBA.com-Spielseiten abgeglichen.
- **Langvideo-Umfang:** Der Datensatz umfasst rund 347 Stunden Basketball-Videometadaten.
- **Strukturierte Statistiken:** Jedes aufgenommene Spiel enthält offizielle Box-Score-Zeilen für Teams und Spieler.
- **Ereignis-Annotationen:** 166 Spiele enthalten nicht-leere Play-by-Play-Ereignisfolgen.
- **Urheberrechtsbewusstes Design:** Videodateien werden nicht weiterverbreitet; bereitgestellt werden ausschließlich IDs und URLs.
- **Forschungsfreundliches Format:** JSONL-Dateien lassen sich mühelos streamen, filtern und mit Videodateien zusammenführen.

## Schnellstart

Installieren Sie die grundlegenden Abhängigkeiten:

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

Laden Sie die übergeordneten Metadaten direkt von Hugging Face:

```python
from datasets import load_dataset

repo_id = "choucsan/NBA_Games"
dataset = load_dataset(repo_id, data_files="nba_games.jsonl")
games = dataset["train"]

print(games[0])
```

Alternativ können Sie die Metadatendatei über `huggingface_hub` herunterladen:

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

Box-Score- und Play-by-Play-Dateien für ein bestimmtes Spiel einlesen:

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

Ein YouTube-Video eigenständig herunterladen, sofern zulässig:

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2016-02-27-gsw-vs-okc/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=I33o9UnUe1A"
```

Bitte stellen Sie sicher, dass das Herunterladen und Nutzen der Videos den Nutzungsbedingungen von YouTube, dem Urheberrecht sowie Ihren lokalen Forschungsrichtlinien entspricht.

## Anwendungsbereiche

NBA Games lässt sich in zahlreichen Forschungs- und Entwicklungsfeldern einsetzen.

| Anwendung | Wie NBA Games hilft |
| --- | --- |
| Langvideo-Verständnis | Unterstützt zeitliches Schlussfolgern über 1,5–2,5-stündige Basketballübertragungen |
| Ereignislokalisierung | Verknüpft knappe Textanfragen mit Play-by-Play-Ereignissen und Video-Timelines |
| Visuelles Retrieval | Ermöglicht das Auffinden von Spielzügen, Spielern, Teams und Spielsituationen |
| Zeitliche Vorhersage | Unterstützt Modellierung von Spielstandsverläufen, Folgeaktionen, Momentum und Siegchancen |
| Aktionsverständnis | Liefert Ereignistypen für Treffer, Fouls, Rebounds, Ballverluste, Auswechslungen und mehr |
| Multimodales QA | Kombiniert Videobelege, Spielzugbeschreibungen und Box-Score-Statistiken für Question Answering |
| Basketball-Agenten | Liefert vollständigen Spielkontext für Agenten, die Spiele durchsuchen, taktische Fragen beantworten, Ballbesitze zusammenfassen und Coaching-Berichte erstellen |
| KI-Schiedsrichter-Forschung | Ermöglicht Experimente zu Foulverständnis, Pfiff-Timing, Vorfallsprüfung und regelbasierter Entscheidungsunterstützung mit Video- und Play-by-Play-Signalen |
| Automatisierte Highlights | Unterstützt die Erkennung von Clutch-Würfen, Punkteserien, Verlängerungsmomenten, Star-Sequenzen und spielentscheidenden Ballbesitzen |
| Sportanalytik | Unterstützt Leistungsanalysen von Spielern und Teams über den gesamten Spielverlauf hinweg |

## Links

- **GitHub:** [github.com/choucisan/nba_games](https://github.com/choucisan/nba_games)
- **Hugging Face:** [huggingface.co/datasets/choucsan/NBA_Games](https://huggingface.co/datasets/choucsan/NBA_Games)
- **YouTube-Playlist:** [PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY](https://www.youtube.com/playlist?list=PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY)

## Zitation und Kontakt

Wenn NBA Games Ihre Arbeit unterstützt, verlinken Sie gerne auf das Repository oder die Datensatzseite. Für Fragen, Korrekturen oder Zusammenarbeit wenden Sie sich an [choucisan@gmail.com](mailto:choucisan@gmail.com).
