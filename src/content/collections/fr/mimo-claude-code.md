---
title: "MIMO Claude Code Traces 1K"
description: "Un jeu de données de traces d'agent de codage de type Claude Code regroupant 1 017 trajectoires complètes générées par MiMo-V2.5-Pro, couvrant l'utilisation d'outils, les champs de raisonnement, le débogage, la refactorisation, les flux shell et des tâches d'ingénierie logicielle."
pubDate: 2026-06-22
platform: "Hugging Face"
tags: ["Jeu de données", "Agent de code", "Traces d'agents", "Ingénierie logicielle", "Apprentissage par renforcement", "Claude Code"]
image: /assets/collections/mimo-claude-code/claude-code.webp
githubUrl: "https://github.com/choucisan/mimo-claude-code-traces-1k"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k"
---

# MIMO Claude Code Traces 1K : un jeu de données de trajectoires d'agents de codage

**MIMO Claude Code Traces 1K** est un jeu de données open source de trajectoires d'agents de codage au format Claude Code. Il rassemble **1 017 traces complètes** générées avec **MiMo-V2.5-Pro**, couvrant les tâches de programmation des utilisateurs, les échanges multi-tours, les schémas d'outils, les champs de raisonnement de l'assistant, les appels d'outils, leurs sorties, ainsi que des métadonnées telles que le nom du modèle, la catégorie, la durée, le coût, la consommation de jetons et l'utilisation effective d'outils.

Ce jeu de données est conçu pour la recherche sur les agents de code : imitation d'usage d'outils, distillation d'agents de codage, ajustement supervisé (SFT), modélisation de trajectoires, alignement entre raisonnement et appels d'outils, et évaluation des comportements en ingénierie logicielle.

![Résultats de benchmark de MiMo-V2.5-Pro](/assets/collections/mimo-claude-code/bench.png)

## Pourquoi MIMO Claude Code Traces existe

Les agents de codage modernes ne sont pas de simples générateurs de code. Ils inspectent des fichiers, exécutent des commandes shell, modifient le code, se relèvent d'erreurs d'outils, raisonnent sur de longs contextes et affinent progressivement une solution au fil de nombreux tours. Entraîner et évaluer ce comportement exige bien plus que des paires requête-réponse isolées.

MIMO Claude Code Traces recentre ce problème sur des trajectoires complètes d'agents collectées dans un environnement de style Claude Code. Ce cadre est particulièrement pertinent car les agents d'ingénierie logicielle font naturellement appel à :

- la décomposition de tâches multi-tours et l'implémentation itérative ;
- la lecture, l'édition, la recherche de fichiers et l'exécution shell ;
- la planification d'appels d'outils et la reprise après des commandes en échec ;
- le débogage, la refactorisation, l'intégration d'API et les flux DevOps ;
- le raisonnement en contexte long sur du code, des journaux et des observations intermédiaires ;
- des métadonnées de jetons, de coût et de durée pour une analyse soucieuse d'efficacité.

En conservant l'intégralité des flux d'événements plutôt que les seules réponses finales, ce jeu de données soutient la recherche sur le comportement réel des agents de code durant la résolution de tâches.

## Modèle et configuration de génération

Les traces ont été générées avec **`mimo-v2.5-pro`**, le modèle le plus performant de MiMo au moment de sa sortie. MiMo-V2.5-Pro est un **modèle Mixture-of-Experts de 1,02 trillion de paramètres** dont **42 milliards de paramètres actifs**, doté d'une architecture à attention hybride et d'une **fenêtre de contexte d'un million de jetons**.

Il est conçu pour les charges de travail agentiques, l'ingénierie logicielle complexe et les tâches à horizon long, avec un meilleur suivi d'instructions et une cohérence accrue sur des contextes ultra-longs. Dans des environnements dotés d'outils, il peut soutenir des trajectoires complexes s'étendant sur plusieurs centaines, voire plus d'un millier d'appels d'outils.

![Efficacité en jetons de MiMo-V2.5-Pro](/assets/collections/mimo-claude-code/efficiency.png)

Le jeu de données a été produit dans un environnement de codage agentique équipé d'outils tels que `Bash`, `Read`, `Write`, `Edit`, `Glob`, `Grep`, `TodoWrite` et des utilitaires de planification. Le processus global de construction du jeu de données a consommé environ **400 millions de jetons**, tandis que les métadonnées des traces publiées consignent environ **127,2 millions de jetons journalisés** répartis entre les champs d'entrée, de lecture de cache et de sortie.

## Aperçu du jeu de données

Chaque fichier `.jsonl` contient un flux complet d'événements de style Claude Code. La publication est organisée par catégorie de tâche sous `session/`.

### Statistiques clés

| Statistique | Valeur |
| --- | ---: |
| Nombre total de traces | 1 017 |
| Nombre total de fichiers JSONL | 1 017 |
| Modèle | `mimo-v2.5-pro` |
| Budget de génération | ~400 M de jetons |
| Jetons d'utilisation journalisés | 127 236 485 |
| Lignes d'événements au format Claude Code | 15 046 |
| Messages de conversation | 11 995 |
| Appels d'outils par l'assistant | 5 271 |
| Messages de résultats d'outils | 5 271 |
| Traces contenant des appels d'outils | 859 |
| Traces contenant des champs de raisonnement | 1 017 |
| Tours enregistrés | 4 932 |
| Durée totale enregistrée | ~20,5 heures |
| Total du champ coût API enregistré | 163,89 $ |

### Jetons d'utilisation journalisés

| Champ de jetons | Nombre |
| --- | ---: |
| `input_tokens` | 8 033 778 |
| `cache_read_input_tokens` | 117 286 784 |
| `cache_creation_input_tokens` | 0 |
| `output_tokens` | 1 915 923 |
| **Total des jetons d'utilisation journalisés** | **127 236 485** |

## Structure du jeu de données

Le jeu de données est organisé autour d'un README à la racine et de dossiers par catégorie. Chaque dossier de catégorie regroupe les traces JSONL d'un type donné de tâche d'agent de codage.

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

## Répartition par catégorie

Le jeu de données couvre les tâches algorithmiques, la génération de code, le débogage, la refactorisation, le shell/DevOps, les traces Hugging Face, le traitement de données et des tâches de programmation exigeantes en raisonnement.

| Catégorie | Traces | Messages | Appels d'outils | Traces avec outils | Tours |
| --- | ---: | ---: | ---: | ---: | ---: |
| `algorithms` | 157 | 1 853 | 722 | 148 | 854 |
| `api_integration` | 23 | 1 300 | 984 | 23 | 214 |
| `code_generation` | 213 | 3 246 | 1 429 | 213 | 1 448 |
| `data_processing` | 58 | 885 | 442 | 58 | 345 |
| `debugging` | 162 | 941 | 252 | 96 | 380 |
| `hf_trace` | 57 | 637 | 316 | 36 | 225 |
| `math_problems` | 76 | 745 | 260 | 76 | 332 |
| `refactoring` | 126 | 796 | 216 | 64 | 339 |
| `shell_devops` | 70 | 901 | 416 | 70 | 486 |
| `supplement` | 75 | 691 | 234 | 75 | 309 |
| **Total** | **1 017** | **11 995** | **5 271** | **859** | **4 932** |

### Jetons et coûts par catégorie

| Catégorie | Jetons journalisés | Jetons de sortie | Durée (ms) | Coût (USD) |
| --- | ---: | ---: | ---: | ---: |
| `algorithms` | 23 302 782 | 335 330 | 12 891 693 | 29.179555 |
| `api_integration` | 5 273 760 | 52 907 | 3 989 450 | 14.793162 |
| `code_generation` | 41 079 654 | 771 091 | 24 428 456 | 51.162873 |
| `data_processing` | 8 638 826 | 112 405 | 4 548 507 | 10.566932 |
| `debugging` | 9 390 091 | 133 225 | 6 306 098 | 11.999537 |
| `hf_trace` | 4 365 211 | 82 627 | 4 164 129 | 10.435188 |
| `math_problems` | 8 867 295 | 128 300 | 5 003 409 | 9.130514 |
| `refactoring` | 8 571 921 | 101 568 | 5 166 704 | 10.012703 |
| `shell_devops` | 9 940 490 | 126 358 | 4 455 335 | 10.254762 |
| `supplement` | 7 806 455 | 72 112 | 2 985 143 | 6.351987 |

## Utilisation des outils

MIMO Claude Code Traces capture de manière explicite le comportement d'appel d'outils, y compris les appels réussis comme les messages d'erreur renvoyés par les outils. Cela le rend précieux pour apprendre quand invoquer un outil, comment se remettre d'appels en échec et comment combiner des opérations shell/fichiers avec un raisonnement en langage naturel.

| Outil | Appels |
| --- | ---: |
| `Bash` | 1 805 |
| `Read` | 1 480 |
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
| **Total** | **5 271** |

Les schémas d'outils disponibles sont inclus dans chaque trace. L'inventaire commun des outils de style Claude Code comprend :

```text
Task, AskUserQuestion, Bash, CronCreate, CronDelete, CronList, Edit,
EnterPlanMode, EnterWorktree, ExitPlanMode, ExitWorktree, Glob, Grep,
NotebookEdit, Read, ScheduleWakeup, Skill, TaskOutput, TaskStop,
TodoWrite, WebFetch, WebSearch, Write
```

## Schéma du flux d'événements

Chaque fichier `.jsonl` dans `session/<category>/` constitue un flux d'événements de type Claude Code. Chaque ligne correspond à un événement.

Les champs racine courants comprennent :

| Champ | Type | Description |
| --- | --- | --- |
| `type` | string | Type d'événement, par exemple `mode`, `permission-mode`, `user`, `assistant`, `last-prompt` ou `system` |
| `sessionId` | string | Identifiant de session |
| `uuid` | string | UUID de l'événement. Les UUID d'origine manquants sont générés de façon déterministe lors de la conversion |
| `parentUuid` | string/null | UUID de l'événement parent pour la reconstruction de la chaîne de messages |
| `timestamp` | string | Horodatage de l'événement |
| `cwd` | string | Répertoire de travail enregistré ou normalisé pour la trace |
| `version` | string | Marqueur de version/conversion du jeu de données |
| `message` | object | Charge utile du message utilisateur, assistant ou résultat d'outil |

Les événements `assistant` stockent des blocs de contenu au format Claude :

| Bloc de contenu | Description |
| --- | --- |
| `text` | Réponse en langage naturel de l'assistant |
| `thinking` | Contenu de raisonnement issu de la trace originale |
| `tool_use` | Appel d'outil comportant `id`, `name` et `input` |

Les sorties d'outils sont représentées par des événements `user` dont `message.content` contient des blocs `tool_result` reliés par `tool_use_id`.

### Décompte par type d'événement

| Type d'événement | Nombre |
| --- | ---: |
| `mode` | 1 017 |
| `permission-mode` | 1 017 |
| `user` | 6 288 |
| `assistant` | 4 690 |
| `last-prompt` | 1 017 |
| `system` | 1 017 |
| **Total** | **15 046** |

### Exemples de lignes d'événements

```json
{"type":"mode","mode":"normal","sessionId":"7469deea-7e45-4732-8f06-9666d52052d4"}
{"type":"user","message":{"role":"user","content":"Implement Kahn's algorithm for topological sort..."},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":null}
{"type":"assistant","message":{"model":"mimo-v2.5-pro","role":"assistant","content":[{"type":"thinking","thinking":"..."},{"type":"text","text":"Let me explore the codebase."},{"type":"tool_use","id":"call_...","name":"Bash","input":{"command":"ls /data/agent/choucisan"}}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
{"type":"user","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"call_...","content":"...","is_error":false}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
```

Certains champs sont normalisés car les données collectées à l'origine n'incluaient pas l'enveloppe d'exécution complète de Claude Code. En particulier, `uuid`, `parentUuid`, `requestId`, `cwd`, `version` et `gitBranch` sont des champs issus d'une conversion déterministe plutôt que des champs bruts du runtime Claude Code.

## Points forts

- **Trajectoires complètes :** chaque fichier renferme un flux d'événements intégral d'agent de codage, et pas uniquement une réponse finale.
- **Champs de raisonnement :** les 1 017 traces incluent toutes les champs de raisonnement de l'assistant.
- **Comportement riche en outils :** 859 traces contiennent des appels d'outils, pour un total de 5 271 appels d'outils par l'assistant.
- **Format de type Claude Code :** les événements adoptent une structure de trace d'agent familière avec blocs `assistant`, `user`, `tool_use` et `tool_result`.
- **Large couverture de tâches :** les catégories englobent l'algorithmique, le débogage, la refactorisation, le shell/DevOps, l'intégration d'API, le traitement de données et les problèmes de code à forte composante mathématique.
- **Métadonnées d'efficacité :** la consommation de jetons, la durée et les champs de coût enregistrés facilitent les analyses orientées coût et latence.
- **Comportements de reprise :** les erreurs d'outils, éditions échouées, fichiers manquants et diagnostics shell sont conservés pour étudier la robustesse des agents.

## Démarrage rapide

Chargez le jeu de données directement depuis Hugging Face :

```python
from datasets import load_dataset

repo_id = "choucsan/mimo-claude-code-traces-1k"
dataset = load_dataset(repo_id, data_files="session/**/*.jsonl")

print(dataset["train"][0])
```

Lisez les fichiers JSONL en local :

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

Comptez les appels d'outils :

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

## Applications

MIMO Claude Code Traces peut être utilisé dans divers contextes de recherche et de développement.

| Application | Apport de MIMO Claude Code Traces |
| --- | --- |
| Distillation d'agents de code | Distille le comportement d'agent de `mimo-v2.5-pro` vers des modèles de code plus compacts |
| Ajustement supervisé (SFT) | Entraîne des assistants de codage sur des données associant tâches et trajectoires |
| Prédiction d'appels d'outils | Apprend quand invoquer des outils shell, lecture, écriture, édition, grep ou planification |
| Alignement raisonnement/outils | Relie les champs de raisonnement de l'assistant aux décisions ultérieures d'usage d'outils |
| RL hors ligne | Fournit des trajectoires complètes pour l'apprentissage de politiques d'agents de code utilisant des outils |
| Modélisation de récompenses | Permet la modélisation de préférences à l'échelle de la trace ou de l'étape pour le choix d'outil, la qualité d'édition ou la réussite de la tâche |
| Recherche en débogage | Conserve commandes en échec, diagnostics shell, erreurs d'outils et tentatives de reprise |
| Refactorisation et nettoyage | Capture des modifications multi-étapes sur une base de code et des améliorations itératives |
| Flux shell et DevOps | Inclut opérations en ligne de commande, inspection de fichiers et retours d'exécution |
| Agents soucieux des coûts | Exploite les métadonnées de jetons, durée et coût pour une modélisation attentive à l'efficacité |
| Bancs d'évaluation | Évalue les parseurs, politiques d'appel de fonctions et consommateurs de traces au format Claude Code |

## Notes sur la qualité des données

- Chaque fichier dans `session/<category>/` est un flux d'événements JSONL de style Claude Code correspondant à une trace.
- Toutes les traces publiées indiquent `metadata.model = "mimo-v2.5-pro"`.
- Les 1 017 traces comportent toutes des champs de raisonnement.
- 859 traces incluent au moins un appel d'outil.
- Les sorties d'outils peuvent contenir des erreurs, des modifications ratées, des fichiers introuvables ou des diagnostics shell ; elles sont conservées car elles sont précieuses pour entraîner des comportements de reprise.
- Le jeu de données contient des traces générées par un agent de codage, et non des correctifs vérifiés en production. Il convient de valider le code avant d'utiliser ces exemples comme référence de vérité terrain.
- Le flux d'événements est converti à partir d'enregistrements de traces normalisés. Certains champs d'enveloppe Claude Code sont reconstruits de façon déterministe car les enregistrements d'origine ne contenaient pas les UUID bruts du runtime ni les métadonnées locales du harnais.
- La comptabilité des jetons enregistrée dans `message.usage` reflète les métadonnées journalisées des traces et n'inclut pas l'ensemble des jetons consommés lors du processus plus large de construction du jeu de données.

## Liens

- **GitHub :** [github.com/choucisan/mimo-claude-code-traces-1k](https://github.com/choucisan/mimo-claude-code-traces-1k)
- **Hugging Face :** [huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k](https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k)

## Citation et contact

Si MIMO Claude Code Traces vous aide dans vos travaux, pensez à inclure un lien vers la page du jeu de données. Pour toute question, correction ou collaboration, contactez [choucisan@gmail.com](mailto:choucisan@gmail.com).
