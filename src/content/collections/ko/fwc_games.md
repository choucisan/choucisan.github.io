---
title: "FIFA World Cup Games"
description: "40개의 FIFA 월드컵 풀매치 YouTube 영상을 구조화된 경기 통계, 라인업, 이벤트 타임라인, 포메이션, 경기장 정보 및 승부 예측 투표와 연결한 풀매치 축구 영상 메타데이터 데이터셋입니다."
pubDate: 2026-06-09
platform: "Hugging Face"
tags: ["데이터셋", "FIFA 월드컵", "축구", "스포츠", "장시간 영상 이해", "멀티모달"]
image: /assets/collections/fwc_games/poster.jpeg
githubUrl: "https://github.com/choucisan/fwc_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games"
---

# FIFA World Cup Games: 풀매치 축구 영상 데이터셋

**FIFA World Cup Games**는 장시간 축구 영상 이해(long-form football video understanding)를 위한 오픈소스 데이터셋입니다. 역대 FIFA 월드컵 명경기 **40개의 풀매치 YouTube 레퍼런스**를 제공하며, 각 경기를 경기 메타데이터, 팀 통계, 라인업, 포메이션, 텍스트 이벤트 타임라인, 경기장 정보, 심판진, 관중 수, 경기 전 승부 예측 투표 등 구조화된 축구 주석 데이터와 연결했습니다.

영상 파일을 직접 재배포하는 대신 YouTube 영상 ID와 URL을 저장하므로, 사용자는 본인의 활용 목적, 저작권 규정, YouTube 서비스 약관, 그리고 현지 연구 정책이 허용하는 범위 내에서 영상을 직접 내려받을 수 있습니다. 이를 통해 이 데이터셋은 풀매치 축구 중계, 경기 단위 통계, 이벤트 서사, 토너먼트 맥락을 잇는 구조화된 가교 역할을 합니다.

## FIFA World Cup Games를 만든 이유

풀매치 축구 중계는 길고 전술적이며 맥락 의존성이 매우 높습니다. 단 한 번의 월드컵 경기에도 90분 이상 이어지는 연속 플레이, 선수 교체, 카드, 득점, 전술 대형 변화, 추가 시간, 연장전, 승부차기, 그리고 시시각각 바뀌는 경기 흐름이 모두 담겨 있습니다.

FIFA World Cup Games는 이 과제를 각 경기가 경기 단위 근거 데이터와 긴밀히 연결된 간결하고 구조화된 데이터셋으로 정리했습니다. 축구 중계는 본래 다음과 같은 풍부한 멀티모달 신호를 담고 있어 연구 가치가 높습니다.

- 연속적인 전술적·시간적 맥락을 담은 장시간 영상
- 슈팅, 점유율, 파울, 코너킥, 패스, 카드 등 팀 통계
- 선발 라인업, 교체 선수 명단 및 포메이션
- 득점, 카드, 교체, 공격 전개 및 경기 흐름을 담은 원본 기반 텍스트 이벤트 타임라인
- 경기장, 관중 수, 심판진, 날씨, 토너먼트 단계 메타데이터
- 최종 경기 결과와 비교할 수 있는 경기 전 승부 예측 투표
- 원본 풀매치 중계를 찾고 수집하는 데 도움이 되는 YouTube 메타데이터

풀매치 영상과 구조화된 축구 주석을 연결함으로써 FIFA World Cup Games는 장시간 영상 추론, 스포츠 애널리틱스, 멀티모달 검색, 시계열 예측, 경기 질의응답(QA), 축구 에이전트 시스템 연구를 지원합니다.

## 데이터셋 개요

FIFA World Cup Games는 최상위 `meta.jsonl` 파일과 구조화된 경기별 폴더로 이루어져 있습니다. 각 경기 폴더에는 메타데이터, 통계, 이벤트 타임라인, 라인업, 예측 투표 파일이 들어 있습니다.

### 주요 통계

| 항목 | 수치 |
| --- | --- |
| 색인된 YouTube 영상 레코드 | 40 |
| 구조화된 경기 폴더 | 40 |
| 수록 월드컵 대회 | 1998 프랑스 ~ 2022 카타르, 총 7개 대회 |
| 고유 국가대표팀 수 | 25 |
| 전체 이벤트 타임라인 행 수 | 3,543 |
| 경기당 이벤트 행 수 | 4 ~ 465개 (평균 88.6개) |
| 수록 토너먼트 단계 | 조별리그, 16강, 8강, 준결승, 결승 |
| 관측된 통계 필드 | 팀 단위 지표 22종 |
| 영상 배포 방식 | 영상 파일 미포함; YouTube ID 및 URL 제공 |

### 대회별 분포

| 대회 | 색인된 영상 | 구조화된 경기 |
| --- | ---: | ---: |
| 2022 Qatar | 8 | 8 |
| 2018 Russia | 10 | 10 |
| 2014 Brazil | 8 | 8 |
| 2010 South Africa | 3 | 3 |
| 2006 Germany | 5 | 5 |
| 2002 Korea/Japan | 4 | 4 |
| 1998 France | 2 | 2 |

### 토너먼트 단계별 분포

| 단계 | 구조화된 경기 |
| --- | ---: |
| 조별리그 (Group stage) | 20 |
| 16강 (8th finals) | 8 |
| 8강 (Quarter-finals) | 5 |
| 준결승 (Semi-finals) | 2 |
| 결승 (Final) | 5 |

## `meta.jsonl`

`meta.jsonl`은 최상위 영상 및 출처 링크 인덱스입니다. 각 줄은 수록된 YouTube 경기 하나를 설명합니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `video_id` | string | YouTube 영상 ID |
| `url` | string | YouTube 시청 URL |
| `title` | string | 원본 또는 가볍게 정제된 YouTube 영상 제목 |
| `teams` | list[string] | 경기에서 파싱된 출전 팀 목록 |
| `world_cup` | string | 월드컵 대회명 (예: `2022 Qatar`) |
| `match_info_url` | string | 연결된 Soccer365 경기 페이지 |

대표적인 메타데이터 항목 예시는 다음과 같습니다.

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

## 데이터셋 구조

각 구조화된 경기는 `games/` 아래에 정리됩니다. 폴더 이름은 대회 연도, 토너먼트 단계, 출전 팀을 기준으로 안정적이고 사람이 읽기 쉬운 명명 규칙을 따릅니다.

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

폴더 명명 규칙은 다음과 같습니다.

```text
YYYY-stage-TeamA-vs-TeamB
```

예시:

```text
2022-final-Argentina-vs-France
2014-semi-finals-Brazil-vs-Germany
2018-group-stage-Germany-vs-Mexico
```

저장소에는 다운로드된 영상 파일이 포함되어 있지 않습니다. 사용자는 허용된 환경에서 `video_id` 또는 `url` 필드를 이용해 영상을 직접 내려받을 수 있습니다.

## 경기 메타데이터

각 `metadata.json` 파일은 원본 YouTube 영상과 정규화된 경기 맥락을 연결합니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `source_video.id` | string | YouTube 영상 ID |
| `source_video.url` | string | YouTube 시청 URL |
| `source_video.title` | string | 정제된 경기 제목 |
| `source_video.date` | string | 경기 날짜 (`YYYY-MM-DD` 형식, 제공되는 경우) |
| `match_info.home_team` | string | 출처 페이지 기준 홈/선표기 팀 |
| `match_info.away_team` | string | 출처 페이지 기준 원정/후표기 팀 |
| `match_info.stage` | string | 토너먼트 단계 |
| `match_info.datetime` | string | 출처 기준 일시 문자열 |
| `match_info.stadium` | string | 경기장 이름 |
| `match_info.location` | string | 경기장 소재 도시 및 국가 |
| `match_info.temperature` | string | 출처 기준 기온 문자열 (제공되는 경우) |
| `match_info.weather` | string | 날씨 텍스트 (제공되는 경우) |
| `match_info.viewers` | string | 관중 수 |
| `match_info.referees` | list[string] | 심판진 목록 (제공되는 경우) |
| `soccer365_url` | string | 출처 경기 페이지 |

대표적인 메타데이터 파일 예시는 다음과 같습니다.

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

## 경기 통계

각 `stats.json` 파일은 팀 단위의 경기 통계를 저장합니다. 과거 대회 출처 페이지에는 최근 경기보다 적은 필드가 공개되어 있으므로, 실제 포함된 통계 항목은 경기마다 다를 수 있습니다.

주요 통계 항목은 다음과 같습니다.

| 통계 항목 | 설명 |
| --- | --- |
| `Expected Goals (xG)` | 기대 득점 (주로 최근 경기에서 제공) |
| `Shots` | 총 슈팅 수 |
| `Shots on Target` | 유효 슈팅 수 |
| `Saves` | 골키퍼 선방 수 |
| `Possession %` | 팀 점유율(%) |
| `Corners` | 코너킥 수 |
| `Fouls` | 파울 수 |
| `Offsides` | 오프사이드 횟수 |
| `Yellow Cards` | 옐로카드 수 |
| `Red cards` | 레드카드 수 |
| `Attacks` | 출처 페이지 기준 공격 전개 수 |
| `Dangerous Attacks` | 출처 페이지 기준 위험 공격 수 |
| `Passes` | 총 패스 수 |
| `Pass Accuracy %` | 패스 성공률(%) |
| `Free Kicks` | 프리킥 수 |
| `Throw-ins` | 스로인 수 |
| `Crosses` | 크로스 수 |
| `Tackles` | 태클 수 |

대표적인 통계 파일 예시는 다음과 같습니다.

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

## 이벤트 타임라인

각 `events.json` 파일은 출처 기반의 텍스트 타임라인을 저장합니다. 출처가 상세 리포트를 제공하는 경우 행은 시간순으로 정렬됩니다. 오래된 경기에는 주요 경기 이벤트만 간략하게 수록되어 있을 수 있습니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `minute` | string | 경기 시간(분) 또는 출처 표식 |
| `type` | string | 출처 이벤트 타입 코드 (`whistle`, `goal`, `subst`, `yc`, `rc` 등) |
| `description` | string | 사람이 읽을 수 있는 이벤트 설명 텍스트 |

대표적인 이벤트 시퀀스 예시는 다음과 같습니다.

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

이 필드는 프레임 단위로 정밀한 공식 트래킹 피드가 아니라 텍스트 기반 이벤트 타임라인으로 취급해야 합니다.

## 라인업 및 승부 예측 투표

각 `lineups.json` 파일은 선발 출전 선수, 교체 선수, 포메이션을 저장합니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `<team>.starting` | list[object] | 선발 11명 선수 목록 |
| `<team>.substitutes` | list[object] | 교체 명단 선수 목록 |
| `number` | string | 등번호 |
| `name` | string | 선수 이름 |
| `formation.<team>` | string | 포메이션 (예: `4-3-3`) |

각 `prediction.json` 파일은 출처 페이지의 경기 전 사용자 승부 예측 투표 결과를 저장하며, 각 팀의 승리 및 무승부에 대한 득표율과 투표 수를 포함합니다.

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

## 구축 파이프라인

이 데이터셋은 출처 추적 가능성과 경기 단위 정확성을 강조하는 다단계 크롤링 및 정제 파이프라인을 통해 구축되었습니다.

### 1. 재생목록 추출

YouTube FIFA 월드컵 풀매치 재생목록 `PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y`에서 시작하여 영상 ID, URL, 제목 및 팀/연도 신호를 추출합니다.

### 2. 경기 정보 정규화

YouTube 제목에서 팀 이름과 월드컵 대회를 파싱합니다. `Korea Republic` 같은 별칭은 `South Korea`로 정규화하고, `2022 Qatar`, `2018 Russia`, `2002 Korea/Japan` 등의 대회명을 일관된 라벨로 매핑합니다.

### 3. 외부 경기 페이지 연결

신뢰할 수 있는 매칭이 확인된 경우 각 영상 레코드를 Soccer365 경기 페이지와 연결합니다.

### 4. 구조화 데이터 크롤링

연결된 경기에 대해 구조화된 경기 메타데이터, 경기장 정보, 관중 수, 심판진, 라인업, 포메이션, 팀 통계, 텍스트 이벤트 타임라인, 승부 예측 투표 결과를 크롤링합니다.

### 5. 폴더 단위 패키징

구조화된 데이터는 안정적이고 읽기 쉬운 폴더 이름을 사용하여 경기당 하나의 폴더로 저장합니다.

### 6. 최종 검증

각 구조화 경기의 파일 누락 여부를 검증합니다. 수록된 모든 경기 폴더에는 `metadata.json`, `stats.json`, `events.json`, `lineups.json`, `prediction.json`이 모두 포함되어 있습니다.

## 빠른 시작

기본 의존성 패키지를 설치합니다.

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

Hugging Face에서 최상위 메타데이터를 불러옵니다.

```python
from datasets import load_dataset

repo_id = "choucsan/FIFA_World_Cup_Games"
dataset = load_dataset(repo_id, data_files="meta.jsonl")
records = dataset["train"]

print(records[0])
```

로컬에서 구조화된 경기 하나를 읽어옵니다.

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

허용된 범위 내에서 YouTube 영상을 직접 다운로드합니다.

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2022-final-Argentina-vs-France/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=ORzHdV_NVnQ"
```

영상의 다운로드 및 활용 시 YouTube 서비스 약관, 저작권 규정 및 현지 연구 정책을 준수하는지 반드시 확인해 주세요.

## 활용 분야

FIFA World Cup Games는 다양한 연구 및 개발 분야에서 활용할 수 있습니다.

| 활용 분야 | FIFA World Cup Games의 기여 |
| --- | --- |
| 장시간 영상 이해 | 90분 이상의 축구 중계, 연장전, 승부차기 전반에 대한 추론 지원 |
| 이벤트 위치 탐색(Localization) | 텍스트 이벤트 타임라인을 득점, 교체, 카드, 선방, 공격, 경기 국면과 연결 |
| 시각 검색 | 텍스트 쿼리를 통한 득점, 코너킥, 파울, 교체, 전술 장면 검색 지원 |
| 시계열 예측 | 다음 이벤트 예측, 흐름(모멘텀) 모델링, 스코어 추이 및 경기 전 기대치 분석 지원 |
| 멀티모달 QA | 영상 근거, 통계, 라인업, 포메이션, 이벤트 텍스트, 경기장 및 대회 맥락 결합 |
| 축구 에이전트 | 경기를 검색하고 전술 질문에 답하며 이벤트 흐름을 요약하고 스카우팅 리포트를 생성하는 에이전트용 장시간 맥락 제공 |
| AI 심판 연구 | 파울/카드 이해, 상황 검증, 심판 보조 워크플로, 규칙 기반 판정 지원 실험 가능 |
| 자동 하이라이트 | 득점, 레드카드, 극장골, 승부차기, 역전승 및 월드컵 명장면 탐지 지원 |
| 스포츠 애널리틱스 | 포메이션 분석, 팀 단위 통계 비교, 대회별 트렌드 및 역사적 경기 비교 지원 |

## 링크

- **Hugging Face:** [huggingface.co/datasets/choucsan/FIFA_World_Cup_Games](https://huggingface.co/datasets/choucsan/FIFA_World_Cup_Games)
- **YouTube 재생목록:** [PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y](https://www.youtube.com/playlist?list=PLCGIzmTE4d0jq6wHT2TvSspZ_HLiIx4_y)

## 인용 및 문의

FIFA World Cup Games가 연구나 프로젝트에 도움이 되었다면 데이터셋 페이지를 링크해 주시면 감사하겠습니다. 질문, 정정 요청 또는 협업 문의는 [choucisan@gmail.com](mailto:choucisan@gmail.com)으로 연락해 주세요.
