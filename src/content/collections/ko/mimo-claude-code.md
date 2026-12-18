---
title: "MIMO Claude Code Traces 1K"
description: "MiMo-V2.5-Pro가 생성한 1,017개의 완전한 실행 궤적(trajectory)을 담은 Claude Code 스타일 코딩 에이전트 트레이스 데이터셋으로, 도구 사용, 추론 필드, 디버깅, 리팩터링, 셸 워크플로 및 소프트웨어 엔지니어링 작업을 포괄합니다."
pubDate: 2026-06-22
platform: "Hugging Face"
tags: ["데이터셋", "코드 에이전트", "에이전트 트레이스", "소프트웨어 엔지니어링", "강화학습", "Claude Code"]
image: /assets/collections/mimo-claude-code/claude-code.webp
githubUrl: "https://github.com/choucisan/mimo-claude-code-traces-1k"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k"
---

# MIMO Claude Code Traces 1K: 코딩 에이전트 궤적 데이터셋

**MIMO Claude Code Traces 1K**는 Claude Code 스타일의 코딩 에이전트 궤적(trajectory)을 수록한 오픈소스 데이터셋입니다. **MiMo-V2.5-Pro**로 생성한 **1,017개의 완전한 트레이스**를 포함하며, 사용자 코딩 과제, 멀티턴 대화 메시지, 도구 스키마, 어시스턴트 추론(reasoning) 필드, 도구 호출, 도구 실행 결과와 함께 모델명, 카테고리, 소요 시간, 비용, 토큰 사용량, 도구 사용 여부 등의 메타데이터를 담고 있습니다.

이 데이터셋은 도구 사용 모방, 코드 에이전트 증류(distillation), 지도 미세조정(SFT), 궤적 모델링, 추론/도구 호출 정렬, 소프트웨어 엔지니어링 행동 평가 등 코드 에이전트 연구를 위해 설계되었습니다.

![MiMo-V2.5-Pro 벤치마크 결과](/assets/collections/mimo-claude-code/bench.png)

## MIMO Claude Code Traces를 만든 이유

현대의 코딩 에이전트는 단순한 코드 생성기가 아닙니다. 파일을 살펴보고, 셸 명령어를 실행하고, 코드를 편집하고, 도구 오류로부터 복구하며, 긴 컨텍스트에 걸쳐 추론하고 여러 턴에 걸쳐 해결책을 점진적으로 다듬어 나갑니다. 이러한 행동을 학습하고 평가하려면 단편적인 프롬프트-응답 쌍만으로는 부족합니다.

MIMO Claude Code Traces는 이 문제를 Claude Code 스타일 환경에서 수집한 완전한 에이전트 궤적 데이터로 구체화했습니다. 소프트웨어 엔지니어링 에이전트는 본래 다음과 같은 요소를 포함하기 때문에 이러한 구성이 특히 유용합니다.

- 멀티턴 과제 분해 및 반복적 구현
- 파일 읽기, 편집, 검색 및 셸 실행
- 도구 호출 계획 수립 및 실패한 명령어로부터의 복구
- 디버깅, 리팩터링, API 연동 및 DevOps 워크플로
- 코드, 로그, 중간 관측 결과 전반에 걸친 롱컨텍스트 추론
- 효율성 중심 분석을 위한 토큰, 비용, 소요 시간 메타데이터

최종 답변만 남기는 대신 전체 이벤트 스트림을 보존함으로써, 이 데이터셋은 코드 에이전트가 과제를 해결하는 과정에서 실제로 어떻게 행동하는지 연구할 수 있도록 돕습니다.

## 모델 및 생성 환경

트레이스는 공개 시점 기준 MiMo의 최상위 모델인 **`mimo-v2.5-pro`**로 생성되었습니다. MiMo-V2.5-Pro는 **활성 파라미터 42B**를 갖춘 **1.02T 파라미터 규모의 Mixture-of-Experts(MoE) 모델**로, 하이브리드 어텐션 아키텍처와 **1M 토큰 컨텍스트 윈도우**를 지원합니다.

에이전트 워크로드, 복잡한 소프트웨어 엔지니어링, 장기(long-horizon) 과제에 최적화되어 있으며, 초장문 컨텍스트 전반에서 향상된 지시 이행 능력과 일관성을 보여 줍니다. 도구 사용 하네스(harness) 환경에서는 수백 회에서 천 회 이상에 이르는 도구 호출을 포함한 복잡한 궤적을 안정적으로 수행할 수 있습니다.

![MiMo-V2.5-Pro 토큰 효율성](/assets/collections/mimo-claude-code/efficiency.png)

이 데이터셋은 `Bash`, `Read`, `Write`, `Edit`, `Glob`, `Grep`, `TodoWrite` 및 플래닝 유틸리티와 같은 도구를 갖춘 에이전트 코딩 환경에서 제작되었습니다. 데이터셋 구축 과정 전체에는 약 **4억(400M) 토큰**이 사용되었으며, 공개된 트레이스 메타데이터에는 입력, 캐시 읽기, 출력 토큰 필드를 합산해 약 **1억 2,720만(127.2M) 기록 사용 토큰**이 수록되어 있습니다.

## 데이터셋 개요

각 `.jsonl` 파일에는 하나의 완전한 Claude Code 스타일 이벤트 스트림이 담겨 있습니다. 배포본은 `session/` 아래에 과제 카테고리별로 정리되어 있습니다.

### 주요 통계

| 항목 | 수치 |
| --- | ---: |
| 총 트레이스 수 | 1,017 |
| 총 JSONL 파일 수 | 1,017 |
| 모델 | `mimo-v2.5-pro` |
| 생성 총 예산 | ~400M 토큰 |
| 기록된 사용 토큰 | 127,236,485 |
| Claude Code 스타일 이벤트 행 수 | 15,046 |
| 대화 메시지 수 | 11,995 |
| 어시스턴트 도구 호출 수 | 5,271 |
| 도구 결과 메시지 수 | 5,271 |
| 도구 호출 포함 트레이스 | 859 |
| 추론 필드 포함 트레이스 | 1,017 |
| 기록된 턴 수 | 4,932 |
| 기록된 총 소요 시간 | ~20.5시간 |
| 기록된 API 비용 필드 합계 | $163.89 |

### 기록된 사용 토큰

| 토큰 필드 | 개수 |
| --- | ---: |
| `input_tokens` | 8,033,778 |
| `cache_read_input_tokens` | 117,286,784 |
| `cache_creation_input_tokens` | 0 |
| `output_tokens` | 1,915,923 |
| **총 기록 사용 토큰** | **127,236,485** |

## 데이터셋 구조

이 데이터셋은 최상위 README와 카테고리별 폴더로 구성됩니다. 각 카테고리 폴더에는 해당 유형의 코딩 에이전트 과제에 대한 JSONL 트레이스가 들어 있습니다.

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

## 카테고리 분포

이 데이터셋은 알고리즘 과제, 코드 생성, 디버깅, 리팩터링, 셸/DevOps, Hugging Face 트레이스, 데이터 처리, 고난도 추론 코딩 프롬프트를 폭넓게 다룹니다.

| 카테고리 | 트레이스 | 메시지 | 도구 호출 | 도구 포함 트레이스 | 턴 수 |
| --- | ---: | ---: | ---: | ---: | ---: |
| `algorithms` | 157 | 1,853 | 722 | 148 | 854 |
| `api_integration` | 23 | 1,300 | 984 | 23 | 214 |
| `code_generation` | 213 | 3,246 | 1,429 | 213 | 1,448 |
| `data_processing` | 58 | 885 | 442 | 58 | 345 |
| `debugging` | 162 | 941 | 252 | 96 | 380 |
| `hf_trace` | 57 | 637 | 316 | 36 | 225 |
| `math_problems` | 76 | 745 | 260 | 76 | 332 |
| `refactoring` | 126 | 796 | 216 | 64 | 339 |
| `shell_devops` | 70 | 901 | 416 | 70 | 486 |
| `supplement` | 75 | 691 | 234 | 75 | 309 |
| **합계** | **1,017** | **11,995** | **5,271** | **859** | **4,932** |

### 카테고리별 토큰 및 비용

| 카테고리 | 기록 토큰 | 출력 토큰 | 소요 시간 (ms) | 비용 (USD) |
| --- | ---: | ---: | ---: | ---: |
| `algorithms` | 23,302,782 | 335,330 | 12,891,693 | 29.179555 |
| `api_integration` | 5,273,760 | 52,907 | 3,989,450 | 14.793162 |
| `code_generation` | 41,079,654 | 771,091 | 24,428,456 | 51.162873 |
| `data_processing` | 8,638,826 | 112,405 | 4,548,507 | 10.566932 |
| `debugging` | 9,390,091 | 133,225 | 6,306,098 | 11.999537 |
| `hf_trace` | 4,365,211 | 82,627 | 4,164,129 | 10.435188 |
| `math_problems` | 8,867,295 | 128,300 | 5,003,409 | 9.130514 |
| `refactoring` | 8,571,921 | 101,568 | 5,166,704 | 10.012703 |
| `shell_devops` | 9,940,490 | 126,358 | 4,455,335 | 10.254762 |
| `supplement` | 7,806,455 | 72,112 | 2,985,143 | 6.351987 |

## 도구 사용 현황

MIMO Claude Code Traces는 성공적인 호출뿐만 아니라 도구 오류 메시지까지 명시적인 도구 호출 행동을 모두 기록합니다. 덕분에 언제 도구를 호출해야 하는지, 실패한 호출에서 어떻게 복구하는지, 셸/파일 작업을 자연어 추론과 어떻게 결합하는지 학습하는 데 매우 유용합니다.

| 도구 | 호출 횟수 |
| --- | ---: |
| `Bash` | 1,805 |
| `Read` | 1,480 |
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
| **합계** | **5,271** |

사용 가능한 도구 스키마는 모든 트레이스에 포함되어 있습니다. 공통 Claude Code 스타일 도구 목록은 다음과 같습니다.

```text
Task, AskUserQuestion, Bash, CronCreate, CronDelete, CronList, Edit,
EnterPlanMode, EnterWorktree, ExitPlanMode, ExitWorktree, Glob, Grep,
NotebookEdit, Read, ScheduleWakeup, Skill, TaskOutput, TaskStop,
TodoWrite, WebFetch, WebSearch, Write
```

## 이벤트 스트림 스키마

`session/<category>/` 아래의 각 `.jsonl` 파일은 하나의 Claude Code 스타일 이벤트 스트림이며, 각 줄은 하나의 이벤트를 나타냅니다.

주요 최상위 필드는 다음과 같습니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `type` | string | 이벤트 유형 (`mode`, `permission-mode`, `user`, `assistant`, `last-prompt`, `system` 등) |
| `sessionId` | string | 세션 식별자 |
| `uuid` | string | 이벤트 UUID (원본에 누락된 UUID는 변환 시 결정론적으로 생성됨) |
| `parentUuid` | string/null | 메시지 체인 복원을 위한 상위 이벤트 UUID |
| `timestamp` | string | 이벤트 타임스탬프 |
| `cwd` | string | 트레이스에 기록되거나 정규화된 작업 디렉터리 |
| `version` | string | 데이터셋 변환/버전 마커 |
| `message` | object | 사용자, 어시스턴트 또는 도구 결과 메시지 페이로드 |

어시스턴트 이벤트는 Claude 스타일의 메시지 콘텐츠 블록을 저장합니다.

| 콘텐츠 블록 | 설명 |
| --- | --- |
| `text` | 어시스턴트의 자연어 응답 |
| `thinking` | 원본 트레이스의 추론 내용 |
| `tool_use` | `id`, `name`, `input`을 포함한 도구 호출 |

도구 출력은 `message.content` 안에 `tool_use_id`로 연결된 `tool_result` 블록을 포함하는 `user` 이벤트로 표현됩니다.

### 이벤트 유형별 개수

| 이벤트 유형 | 개수 |
| --- | ---: |
| `mode` | 1,017 |
| `permission-mode` | 1,017 |
| `user` | 6,288 |
| `assistant` | 4,690 |
| `last-prompt` | 1,017 |
| `system` | 1,017 |
| **합계** | **15,046** |

### 이벤트 행 예시

```json
{"type":"mode","mode":"normal","sessionId":"7469deea-7e45-4732-8f06-9666d52052d4"}
{"type":"user","message":{"role":"user","content":"Implement Kahn's algorithm for topological sort..."},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":null}
{"type":"assistant","message":{"model":"mimo-v2.5-pro","role":"assistant","content":[{"type":"thinking","thinking":"..."},{"type":"text","text":"Let me explore the codebase."},{"type":"tool_use","id":"call_...","name":"Bash","input":{"command":"ls /data/agent/choucisan"}}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
{"type":"user","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"call_...","content":"...","is_error":false}]},"sessionId":"7469deea-7e45-4732-8f06-9666d52052d4","uuid":"...","parentUuid":"..."}
```

원본 수집 데이터에 전체 Claude Code 런타임 엔벨로프(envelope)가 포함되어 있지 않았기 때문에 일부 필드는 정규화되었습니다. 특히 `uuid`, `parentUuid`, `requestId`, `cwd`, `version`, `gitBranch`는 원시 Claude Code 런타임 필드가 아니라 결정론적 변환 필드입니다.

## 핵심 특징

- **완전한 실행 궤적:** 최종 답변만이 아니라 파일마다 전체 코딩 에이전트 이벤트 스트림을 담고 있습니다.
- **추론 필드 포함:** 1,017개 트레이스 전체에 어시스턴트 추론 필드가 포함되어 있습니다.
- **풍부한 도구 활용:** 859개 트레이스에 도구 호출이 포함되어 있으며, 총 5,271회의 어시스턴트 도구 호출을 기록합니다.
- **Claude Code 스타일 포맷:** `assistant`, `user`, `tool_use`, `tool_result` 블록으로 구성된 익숙한 에이전트 트레이스 형식을 따릅니다.
- **폭넓은 과제 범위:** 알고리즘, 디버깅, 리팩터링, 셸/DevOps, API 연동, 데이터 처리, 수학 비중이 높은 코딩 프롬프트를 아우릅니다.
- **효율성 메타데이터:** 토큰 사용량, 소요 시간, 기록된 비용 필드를 통해 비용 및 지연 시간 인식 분석을 지원합니다.
- **복구 행동 보존:** 에이전트 강건성 연구를 위해 도구 오류, 실패한 편집, 누락된 파일, 셸 진단 결과를 그대로 유지했습니다.

## 빠른 시작

Hugging Face에서 데이터셋을 직접 불러옵니다.

```python
from datasets import load_dataset

repo_id = "choucsan/mimo-claude-code-traces-1k"
dataset = load_dataset(repo_id, data_files="session/**/*.jsonl")

print(dataset["train"][0])
```

로컬 JSONL 파일을 읽어옵니다.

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

도구 호출 횟수를 집계합니다.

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

## 활용 분야

MIMO Claude Code Traces는 다양한 연구 및 개발 환경에서 활용할 수 있습니다.

| 활용 분야 | MIMO Claude Code Traces의 기여 |
| --- | --- |
| 코드 에이전트 증류 | `mimo-v2.5-pro`의 에이전트 행동을 더 작은 코드 모델로 증류 |
| 지도 미세조정(SFT) | 과제-궤적(task-to-trajectory) 데이터로 코딩 어시스턴트 학습 |
| 도구 호출 예측 | 셸, 읽기, 쓰기, 편집, 검색(grep) 또는 플래닝 도구를 호출할 시점 학습 |
| 추론/도구 정렬 | 어시스턴트 추론 필드와 후속 도구 사용 결정 간의 연결 학습 |
| 오프라인 강화학습 | 도구 사용 코드 에이전트 정책 학습을 위한 완전한 궤적 제공 |
| 보상 모델링 | 도구 선택, 편집 품질, 과제 완수도에 대한 트레이스/스텝 단위 선호 모델링 지원 |
| 디버깅 연구 | 실패한 명령어, 셸 진단, 도구 오류 및 복구 시도를 온전히 보존 |
| 리팩터링 및 정리 | 다단계 코드베이스 편집과 반복적 개선 과정 포착 |
| 셸 및 DevOps 워크플로 | 커맨드라인 작업, 파일 검사, 실행 피드백 포함 |
| 비용 인식 에이전트 | 효율성 중심 모델링을 위한 토큰, 소요 시간, 비용 메타데이터 활용 |
| 평가 하네스 | 파서, 함수 호출 정책, Claude Code 스타일 트레이스 소비 도구 벤치마킹 |

## 데이터 품질 참고 사항

- `session/<category>/` 내 각 파일은 하나의 트레이스에 대한 Claude Code 스타일 JSONL 이벤트 스트림입니다.
- 공개된 모든 트레이스는 `metadata.model = "mimo-v2.5-pro"`를 기록합니다.
- 1,017개 트레이스 전체에 추론 필드가 포함되어 있습니다.
- 859개 트레이스에 최소 1회 이상의 도구 호출이 포함되어 있습니다.
- 도구 출력에는 오류, 실패한 편집, 누락된 파일 또는 셸 진단 결과가 포함될 수 있으며, 이는 복구 행동 학습에 유용하므로 그대로 유지되었습니다.
- 이 데이터셋은 검증된 프로덕션 패치가 아니라 모델이 생성한 코딩 에이전트 트레이스입니다. 예제를 정답(ground truth)으로 사용하기 전에 코드를 반드시 검증하세요.
- 이벤트 스트림은 정규화된 트레이스 레코드로부터 변환되었습니다. 원본 레코드에 원시 런타임 UUID나 로컬 하네스 메타데이터가 없었기 때문에 일부 Claude Code 엔벨로프 필드는 결정론적으로 재구성된 값입니다.
- 어시스턴트 `message.usage`에 기록된 토큰 수치는 로깅된 트레이스 메타데이터를 반영한 것이며, 더 넓은 데이터셋 구축 과정에서 소모된 모든 토큰을 포함하지는 않습니다.

## 링크

- **GitHub:** [github.com/choucisan/mimo-claude-code-traces-1k](https://github.com/choucisan/mimo-claude-code-traces-1k)
- **Hugging Face:** [huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k](https://huggingface.co/datasets/choucsan/mimo-claude-code-traces-1k)

## 인용 및 문의

MIMO Claude Code Traces가 연구나 프로젝트에 도움이 되었다면 데이터셋 페이지를 링크해 주시면 감사하겠습니다. 질문, 정정 요청 또는 협업 문의는 [choucisan@gmail.com](mailto:choucisan@gmail.com)으로 연락해 주세요.
