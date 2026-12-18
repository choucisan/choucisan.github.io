---
title: "MIMO Claude Code Traces 1K"
description: "Ein Datensatz aus Coding-Agenten-Trajektorien im Claude-Code-Stil mit 1.017 vollständigen von MiMo-V2.5-Pro erzeugten Traces – einschließlich Werkzeugnutzung, Reasoning-Feldern, Debugging, Refactoring, Shell-Workflows und Software-Engineering-Aufgaben."
pubDate: 2026-06-22
platform: "Hugging Face"
tags: ["Datensatz", "Code-Agent", "Agenten-Traces", "Software Engineering", "Reinforcement Learning", "Claude Code"]
image: /assets/collections/mimo-claude-code/claude-code.webp
githubUrl: "https://github.com/choucisan/mimo-claude-code-traces-1k"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k"
---

# MIMO Claude Code Traces 1K: Ein Trajektorien-Datensatz für Coding-Agenten

**MIMO Claude Code Traces 1K** ist ein quelloffener Datensatz aus Coding-Agenten-Trajektorien im Stil von Claude Code. Er umfasst **1.017 vollständige Traces**, die mit **MiMo-V2.5-Pro** erzeugt wurden, und enthält Programmieraufgaben der Nutzer, mehrstufige Konversationsnachrichten, Werkzeugschemata, Reasoning-Felder des Assistenten, Werkzeugaufrufe, Werkzeugausgaben sowie Metadaten wie Modellname, Kategorie, Laufzeit, Kosten, Token-Verbrauch und die Angabe, ob Werkzeuge eingesetzt wurden.

Der Datensatz richtet sich an die Forschung rund um Code-Agenten: Imitation von Werkzeugnutzung, Destillation von Code-Agenten, überwachtes Feintuning (*Supervised Fine-Tuning*), Trajektorienmodellierung, Alignment zwischen Reasoning und Werkzeugaufrufen sowie die Evaluation von Software-Engineering-Verhalten.

![MiMo-V2.5-Pro Benchmark-Ergebnisse](/assets/collections/mimo-claude-code/bench.png)

## Warum es MIMO Claude Code Traces gibt

Moderne Coding-Agenten sind weit mehr als reine Code-Generatoren. Sie inspizieren Dateien, führen Shell-Befehle aus, bearbeiten Quellcode, erholen sich von Werkzeugfehlern, schließen über lange Kontexte hinweg und verfeinern eine Lösung schrittweise über viele Interaktionsrunden. Um dieses Verhalten zu trainieren und zu bewerten, genügen isolierte Prompt-Antwort-Paare nicht.

MIMO Claude Code Traces bündelt dieses Problem in vollständigen Agenten-Trajektorien, die in einer Umgebung im Claude-Code-Stil aufgezeichnet wurden. Dieses Setting ist besonders aufschlussreich, weil Software-Engineering-Agenten typischerweise Folgendes umfassen:

- mehrstufige Aufgabenzerlegung und iterative Implementierung;
- Lesen, Bearbeiten und Durchsuchen von Dateien sowie Shell-Ausführung;
- Planung von Werkzeugaufrufen und Fehlerbehebung nach gescheiterten Befehlen;
- Debugging, Refactoring, API-Integration und DevOps-Workflows;
- Langkontext-Schlussfolgern über Code, Logs und Zwischenbeobachtungen;
- Metadaten zu Token, Kosten und Dauer für effizienzbewusste Analysen.

Indem der Datensatz vollständige Ereignisströme statt nur der finalen Antworten bewahrt, ermöglicht er Forschung darüber, wie Code-Agenten bei der Problemlösung tatsächlich vorgehen.

## Modell und Generierungs-Setup

Die Traces wurden mit **`mimo-v2.5-pro`** erzeugt, dem leistungsstärksten Modell von MiMo zum Zeitpunkt der Veröffentlichung. MiMo-V2.5-Pro ist ein **Mixture-of-Experts-Modell mit 1,02 Billionen Parametern** und **42 Milliarden aktiven Parametern**, einer Hybrid-Attention-Architektur sowie einem **Kontextfenster von 1 Million Token**.

Es wurde für agentische Workloads, komplexes Software Engineering und langfristige Aufgaben entwickelt und zeichnet sich durch verbesserte Anweisungsbefolgung und Kohärenz über extrem lange Kontexte hinweg aus. In werkzeuggestützten Umgebungen kann es komplexe Trajektorien mit Hunderten bis über tausend Werkzeugaufrufen stabil durchhalten.

![MiMo-V2.5-Pro Token-Effizienz](/assets/collections/mimo-claude-code/efficiency.png)

Der Datensatz entstand in einem agentischen Coding-Setup mit Werkzeugen wie `Bash`, `Read`, `Write`, `Edit`, `Glob`, `Grep`, `TodoWrite` und Planungsfunktionen. Der Erstellungsprozess verbrauchte insgesamt rund **400 Millionen Token**, während die veröffentlichten Trace-Metadaten rund **127,2 Millionen protokollierte Nutzungs-Token** über Eingabe-, Cache-Read- und Ausgabe-Token-Felder hinweg ausweisen.

## Überblick über den Datensatz

Jede `.jsonl`-Datei enthält einen vollständigen Ereignisstrom im Stil von Claude Code. Die Veröffentlichung ist nach Aufgabenkategorien unter `session/` gegliedert.

### Zentrale Kennzahlen

| Kennzahl | Wert |
| --- | ---: |
| Traces insgesamt | 1.017 |
| JSONL-Dateien insgesamt | 1.017 |
| Modell | `mimo-v2.5-pro` |
| Generierungsbudget | ~400 Mio. Token |
| Protokollierte Nutzungs-Token | 127.236.485 |
| Ereigniszeilen im Claude-Code-Stil | 15.046 |
| Konversationsnachrichten | 11.995 |
| Werkzeugaufrufe des Assistenten | 5.271 |
| Werkzeugergebnis-Nachrichten | 5.271 |
| Traces mit Werkzeugaufrufen | 859 |
| Traces mit Reasoning-Feldern | 1.017 |
| Aufgezeichnete Interaktionsrunden (Turns) | 4.932 |
| Aufgezeichnete Gesamtdauer | ~20,5 Stunden |
| Summe der protokollierten API-Kosten | 163,89 USD |

### Protokollierte Nutzungs-Token

| Token-Feld | Anzahl |
| --- | ---: |
| `input_tokens` | 8.033.778 |
| `cache_read_input_tokens` | 117.286.784 |
| `cache_creation_input_tokens` | 0 |
| `output_tokens` | 1.915.923 |
| **Protokollierte Nutzungs-Token gesamt** | **127.236.485** |

## Datensatzstruktur

Der Datensatz besteht aus einer übergeordneten README-Datei sowie Kategorieordnern. Jeder Kategorieordner enthält JSONL-Traces für eine bestimmte Art von Coding-Agenten-Aufgaben.

```text
mimo-claude-code-traces-1k/
├── README.md
└── session/
    ├── algorithms/
    │   └── *.jsonl
    ├── api_integration/
    │   └── *.jsonl
    ├── code_generation/
    │   └── *.jsonl
    ├── data_processing/
    │   └── *.jsonl
    ├── debugging/
    │   └── *.jsonl
    ├── hf_trace/
    │   └── *.jsonl
    ├── math_problems/
    │   └── *.jsonl
    ├── refactoring/
    │   └── *.jsonl
    ├── shell_devops/
    │   └── *.jsonl
    └── supplement/
        └── *.jsonl
```

## Verteilung nach Kategorien

Der Datensatz deckt algorithmische Aufgaben, Codegenerierung, Debugging, Refactoring, Shell/DevOps, Hugging-Face-Traces, Datenverarbeitung und reasoning-intensive Programmieraufgaben ab.

| Kategorie | Traces | Nachrichten | Werkzeugaufrufe | Traces mit Werkzeugen | Turns |
| --- | ---: | ---: | ---: | ---: | ---: |
| `algorithms` | 157 | 1.853 | 722 | 148 | 854 |
| `api_integration` | 23 | 1.300 | 984 | 23 | 214 |
| `code_generation` | 213 | 3.246 | 1.429 | 213 | 1.448 |
| `data_processing` | 58 | 885 | 442 | 58 | 345 |
| `debugging` | 162 | 941 | 252 | 96 | 380 |
| `hf_trace` | 57 | 637 | 316 | 36 | 225 |
| `math_problems` | 76 | 745 | 260 | 76 | 332 |
| `refactoring` | 126 | 796 | 216 | 64 | 339 |
| `shell_devops` | 70 | 901 | 416 | 70 | 486 |
| `supplement` | 75 | 691 | 234 | 75 | 309 |
| **Gesamt** | **1.017** | **11.995** | **5.271** | **859** | **4.932** |

### Token und Kosten nach Kategorie

| Kategorie | Protokollierte Token | Ausgabe-Token | Dauer (ms) | Kosten (USD) |
| --- | ---: | ---: | ---: | ---: |
| `algorithms` | 23.302.782 | 335.330 | 12.891.693 | 29,179555 |
| `api_integration` | 5.273.760 | 52.907 | 3.989.450 | 14,793162 |
| `code_generation` | 41.079.654 | 771.091 | 24.428.456 | 51,162873 |
| `data_processing` | 8.638.826 | 112.405 | 4.548.507 | 10,566932 |
| `debugging` | 9.390.091 | 133.225 | 6.306.098 | 11,999537 |
| `hf_trace` | 4.365.211 | 82.627 | 4.164.129 | 10,435188 |
| `math_problems` | 8.867.295 | 128.300 | 5.003.409 | 9,130514 |
| `refactoring` | 8.571.921 | 101.568 | 5.166.704 | 10,012703 |
| `shell_devops` | 9.940.490 | 126.358 | 4.455.335 | 10,254762 |
| `supplement` | 7.806.455 | 72.112 | 2.985.143 | 6,351987 |

## Werkzeugnutzung

MIMO Claude Code Traces erfasst explizites Werkzeugaufruf-Verhalten – einschließlich erfolgreicher Aufrufe sowie Werkzeug-Fehlermeldungen. Dadurch eignet sich der Datensatz besonders dafür zu lernen, wann Werkzeuge aufgerufen werden sollten, wie man sich von fehlgeschlagenen Aufrufen erholt und wie Shell- und Dateioperationen mit natürlichsprachlichem Schlussfolgern kombiniert werden.

| Werkzeug | Aufrufe |
| --- | ---: |
| `Bash` | 1.805 |
| `Read` | 1.480 |
| `Write` | 919 |
| `Glob` | 381 |
| `Edit` | 339 |
| `Grep` | 163 |
| `Agent` | 53 |
| `EnterPlanMode` | 38 |
| `ExitPlanMode` | 36 |
| `AskUserQuestion` | 28 |
| `TodoWrite` | 25 |
| `TaskOutput` | 2 |
| `WebFetch` | 1 |
| `TaskStop` | 1 |
| **Gesamt** | **5.271** |

Die verfügbaren Werkzeugschemata sind in jedem Trace enthalten. Das typische Werkzeuginventar im Claude-Code-Stil umfasst:

```text
Task, AskUserQuestion, Bash, CronCreate, CronDelete, CronList, Edit,
EnterPlanMode, EnterWorktree, ExitPlanMode, ExitWorktree, Glob, Grep,
NotebookEdit, Read, ScheduleWakeup, Skill, TaskOutput, TaskStop,
TodoWrite, WebFetch, WebSearch, Write
```

## Ereignisstrom-Schema

Jede `.jsonl`-Datei unter `session/<category>/` ist ein Ereignisstrom im Claude-Code-Stil. Jede Zeile entspricht einem einzelnen Ereignis.

Zu den üblichen Feldern auf oberster Ebene gehören:

| Feld | Typ | Beschreibung |
| --- | --- | --- |
| `type` | string | Ereignistyp, z. B. `mode`, `permission-mode`, `user`, `assistant`, `last-prompt` oder `system` |
| `sessionId` | string | Sitzungskennung |
| `uuid` | string | Ereignis-UUID. Fehlende Original-UUIDs werden bei der Konvertierung deterministisch erzeugt |
| `parentUuid` | string/null | UUID des übergeordneten Ereignisses zur Rekonstruktion der Nachrichtenkette |
| `timestamp` | string | Zeitstempel des Ereignisses |
| `cwd` | string | Für den Trace aufgezeichnetes oder normalisiertes Arbeitsverzeichnis |
| `version` | string | Konvertierungs-/Versionsmarkierung des Datensatzes |
| `message` | object | Nutzlast der Benutzer-, Assistenten- oder Werkzeugergebnis-Nachricht |

Assistenten-Ereignisse speichern Inhaltsblöcke im Claude-Stil:

| Inhaltsblock | Beschreibung |
| --- | --- |
| `text` | Natürlichsprachliche Antwort des Assistenten |
| `thinking` | Reasoning-Inhalt aus dem ursprünglichen Trace |
| `tool_use` | Werkzeugaufruf mit `id`, `name` und `input` |

Werkzeugausgaben werden als `user`-Ereignisse abgebildet, deren `message.content` über `tool_use_id` verknüpfte `tool_result`-Blöcke enthält.

### Häufigkeit der Ereignistypen

| Ereignistyp | Anzahl |
| --- | ---: |
| `mode` | 1.017 |
| `permission-mode` | 1.017 |
| `user` | 6.288 |
| `assistant` | 4.690 |
| `last-prompt` | 1.017 |
| `system` | 1.017 |
| **Gesamt** | **15.046** |

### Beispielhafte Ereigniszeilen

```json
{"type":"mode","mode":"normal","sessionId":"7469deea-7e45-4732-8f06-9666d52052d4"}
{"type":"user","message":{"role":"user","content":"Implement Kahn's algorithm for topological sort..."},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":null}
{"type":"assistant","message":{"model":"mimo-v2.5-pro","role":"assistant","content":[{"type":"thinking","thinking":"..."},{"type":"text","text":"Let me explore the codebase."},{"type":"tool_use","id":"call_...","name":"Bash","input":{"command":"ls /data/agent/choucisan"}}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
{"type":"user","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"call_...","content":"...","is_error":false}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
```

Einige Felder sind normalisiert, da die ursprünglich erfassten Daten nicht den vollständigen Claude-Code-Laufzeit-Umschlag enthielten. Insbesondere `uuid`, `parentUuid`, `requestId`, `cwd`, `version` und `gitBranch` sind deterministisch erzeugte Konvertierungsfelder und keine rohen Claude-Code-Laufzeitfelder.

## Highlights

- **Vollständige Trajektorien:** Jede Datei enthält einen kompletten Ereignisstrom eines Coding-Agenten, nicht bloß eine Endantwort.
- **Reasoning-Felder:** Alle 1.017 Traces enthalten Reasoning-Felder des Assistenten.
- **Werkzeugintensives Verhalten:** 859 Traces enthalten Werkzeugaufrufe, insgesamt 5.271 Assistenten-Werkzeugaufrufe.
- **Format im Claude-Code-Stil:** Ereignisse folgen einem vertrauten Agenten-Trace-Format mit `assistant`-, `user`-, `tool_use`- und `tool_result`-Blöcken.
- **Breite Aufgabenabdeckung:** Die Kategorien umfassen Algorithmen, Debugging, Refactoring, Shell/DevOps, API-Integration, Datenverarbeitung und mathematiklastige Programmieraufgaben.
- **Effizienz-Metadaten:** Angaben zu Token-Verbrauch, Dauer und protokollierten Kosten ermöglichen kosten- und latenzbewusste Analysen.
- **Fehlerbehebungsverhalten:** Werkzeugfehler, fehlgeschlagene Edits, fehlende Dateien und Shell-Diagnosen bleiben erhalten, um die Robustheit von Agenten zu untersuchen.

## Schnellstart

Laden Sie den Datensatz direkt von Hugging Face:

```python
from datasets import load_dataset

repo_id = "choucsan/mimo-claude-code-traces-1k"
dataset = load_dataset(repo_id, data_files="session/**/*.jsonl")

print(dataset["train"][0])
```

Lokale JSONL-Dateien einlesen:

```python
import json
from pathlib import Path

root = Path("mimo-claude-code-traces-1k")
files = sorted((root / "session").glob("*/*.jsonl"))

events = []
for path in files:
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            if line.strip():
                events.append(json.loads(line))

print(len(events))
print(events[0])
```

Werkzeugaufrufe zählen:

```python
from collections import Counter

tool_counts = Counter()

for event in events:
    message = event.get("message") or {}
    for block in message.get("content", []) or []:
        if isinstance(block, dict) and block.get("type") == "tool_use":
            tool_counts[block.get("name")] += 1

print(tool_counts.most_common())
```

## Anwendungsbereiche

MIMO Claude Code Traces lässt sich in zahlreichen Forschungs- und Entwicklungskontexten einsetzen.

| Anwendung | Wie MIMO Claude Code Traces hilft |
| --- | --- |
| Code-Agenten-Destillation | Destilliert das Agentenverhalten von `mimo-v2.5-pro` in kleinere Code-Modelle |
| Supervised Fine-Tuning | Trainiert Programmierassistenten auf Aufgabe-zu-Trajektorie-Daten |
| Vorhersage von Werkzeugaufrufen | Lernt, wann Shell-, Lese-, Schreib-, Editier-, Grep- oder Planungswerkzeuge aufgerufen werden sollten |
| Reasoning-/Werkzeug-Alignment | Verknüpft Reasoning-Felder des Assistenten mit nachfolgenden Werkzeugentscheidungen |
| Offline-RL | Stellt vollständige Trajektorien für das Policy-Lernen werkzeugnutzender Code-Agenten bereit |
| Reward-Modellierung | Unterstützt Präferenzmodellierung auf Trace- und Schrittebene für Werkzeugwahl, Editierqualität oder Aufgabenerfüllung |
| Debugging-Forschung | Bewahrt fehlgeschlagene Befehle, Shell-Diagnosen, Werkzeugfehler und Wiederherstellungsversuche |
| Refactoring und Bereinigung | Erfasst mehrstufige Codebasis-Änderungen und iterative Verbesserungen |
| Shell- und DevOps-Workflows | Umfasst Kommandozeilen-Operationen, Dateiinspektion und Ausführungsrückmeldungen |
| Kostenbewusste Agenten | Nutzt Metadaten zu Token, Laufzeit und Kosten für effizienzorientierte Modellierung |
| Evaluations-Harnesses | Bewertet Parser, Function-Calling-Policies und Konsumenten von Traces im Claude-Code-Stil |

## Hinweise zur Datenqualität

- Jede Datei unter `session/<category>/` ist ein JSONL-Ereignisstrom im Claude-Code-Stil für einen einzelnen Trace.
- Alle veröffentlichten Traces weisen `metadata.model = "mimo-v2.5-pro"` aus.
- Alle 1.017 Traces enthalten Reasoning-Felder.
- 859 Traces enthalten mindestens einen Werkzeugaufruf.
- Werkzeugausgaben können Fehler, gescheiterte Edits, fehlende Dateien oder Shell-Diagnosen enthalten; diese werden bewusst beibehalten, da sie für das Training von Fehlerbehebungsverhalten wertvoll sind.
- Der Datensatz enthält generierte Coding-Agenten-Traces, keine verifizierten Produktions-Patches. Codebeispiele sollten vor einer Nutzung als Ground Truth validiert werden.
- Der Ereignisstrom wurde aus normalisierten Trace-Aufzeichnungen konvertiert. Einige Claude-Code-Umschlagfelder sind deterministische Rekonstruktionsfelder, weil die ursprünglichen Daten keine rohen Laufzeit-UUIDs oder lokale Harness-Metadaten enthielten.
- Die erfasste Token-Abrechnung in `message.usage` der Assistenten-Nachrichten spiegelt die protokollierten Trace-Metadaten wider und umfasst nicht sämtliche während des gesamten Erstellungsprozesses verbrauchten Token.

## Links

- **GitHub:** [github.com/choucisan/mimo-claude-code-traces-1k](https://github.com/choucisan/mimo-claude-code-traces-1k)
- **Hugging Face:** [huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k](https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k)

## Zitation und Kontakt

Wenn MIMO Claude Code Traces Ihre Arbeit unterstützt, verlinken Sie gerne auf die Datensatzseite. Für Fragen, Korrekturen oder Zusammenarbeit wenden Sie sich an [choucisan@gmail.com](mailto:choucisan@gmail.com).
