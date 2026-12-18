---
title: "NBA Games"
description: "장시간 영상 및 멀티모달 스포츠 연구를 위해 검증된 189개의 풀게임 NBA YouTube 영상을 공식 NBA.com 박스스코어 및 플레이-바이-플레이 주석과 연결한 영상 메타데이터 데이터셋입니다."
pubDate: 2026-05-19
platform: "Hugging Face"
tags: ["데이터셋", "NBA", "스포츠", "장시간 영상 이해", "멀티모달", "컴퓨터 비전"]
image: /assets/collections/nba_games/nba.jpeg
githubUrl: "https://github.com/choucisan/nba_games"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/NBA_Games"
---

# NBA Games: 풀게임 농구 영상 데이터셋

**NBA Games**는 장시간 농구 영상 이해(long-form basketball video understanding)를 위한 오픈소스 데이터셋입니다. YouTube에서 수집하여 검증한 **189개의 풀게임 NBA 경기**를 공식 NBA.com 박스스코어(box score) 및 이용 가능한 경우 공식 플레이-바이-플레이(play-by-play) 이벤트 주석과 연결했습니다.

영상 파일을 직접 재배포하는 대신 YouTube 영상 ID와 URL을 제공하므로, 사용자는 활용 목적, 저작권 규정, YouTube 서비스 약관 및 현지 연구 정책이 허용하는 범위 내에서 영상을 직접 다운로드할 수 있습니다. 이를 통해 이 데이터셋은 장시간 스포츠 중계, 공식 통계, 이벤트 단위 경기 주석을 잇는 구조화된 가교 역할을 합니다.

## NBA Games를 만든 이유

풀게임 스포츠 영상은 길고 이벤트가 밀집되어 있으며 시간적 구조가 뚜렷하고 외부 통계와 긴밀히 맞물려 있어 매우 도전적인 연구 대상입니다. NBA 한 경기는 2시간 이상 이어질 수 있으며, 수백 번의 슛, 파울, 리바운드, 턴오버, 선수 교체, 득점 변화 및 전술 전환이 포함됩니다.

NBA Games는 이 과제를 수록된 모든 영상이 공식 구조화 경기 데이터와 연결된 검증된 데이터셋으로 정제했습니다. 농구 중계는 본래 다음과 같은 풍부한 멀티모달 신호를 담고 있어 연구 가치가 높습니다.

- 연속적인 시간적 맥락을 지닌 장시간 영상
- 이벤트 시퀀스에 대한 공식 플레이-바이-플레이 설명
- 선수 및 팀별 박스스코어 통계
- 스코어 추이, 연장전, 흐름 변화 및 클러치 순간
- 공식 NBA.com 메타데이터와 연결된 팀 및 선수 식별 정보
- 원본 중계를 찾고 수집하는 데 도움이 되는 YouTube 메타데이터

풀게임 영상과 공식 구조화 주석을 연결함으로써 NBA Games는 장시간 영상 추론, 스포츠 애널리틱스, 멀티모달 검색, 시계열 예측, 비디오 질의응답(QA) 연구를 지원합니다.

## 데이터셋 개요

NBA Games는 최상위 `nba_games.jsonl` 파일과 검증된 경기별 폴더로 구성됩니다. 각 경기 폴더에는 공식 통계, 플레이-바이-플레이 주석, 연결 메타데이터, 그리고 사용자가 직접 내려받은 영상 파일을 보관할 수 있는 빈 `video/` 디렉터리가 들어 있습니다.

### 주요 통계

| 항목 | 수치 |
| --- | --- |
| 검증된 경기 수 | 189 |
| 데이터셋 총 재생 시간 | 약 347시간 / 1,249,758초 |
| 원본 재생목록 항목 수 | 595 |
| NBA.com 검증 전 유효 풀게임 후보 | 217 |
| 플레이-바이-플레이가 채워진 경기 | 166 |
| 플레이-바이-플레이 파일이 비어 있는 오래된 경기 | 23 |
| 전체 박스스코어 행 수 | 5,194 |
| 전체 플레이-바이-플레이 행 수 | 81,355 |
| 영상 배포 방식 | 영상 파일 미포함; YouTube ID 및 URL 제공 |

### `nba_games.jsonl`

`nba_games.jsonl`의 각 줄은 수록된 YouTube 경기 하나를 설명합니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `id` | string | YouTube 영상 ID |
| `url` | string | YouTube 시청 URL |
| `title` | string | `Team A vs. Team B` 형식으로 정제된 대진표 제목 |
| `date` | string | 검증된 경기 날짜 (`YYYY-MM-DD` 형식) |
| `duration` | integer | YouTube 영상 길이(초) |
| `description` | string | YouTube 영상 설명 (설명이 없는 경우 제목으로 대체) |

대표적인 메타데이터 항목 예시는 다음과 같습니다.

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

## 데이터셋 구조

검증된 각 경기는 `games/` 아래에 정리됩니다. 폴더 이름은 매칭 이후 공식 NBA.com의 원정/홈(away/home) 순서를 따릅니다.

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

폴더 명명 규칙은 다음과 같습니다.

```text
YYYY-MM-DD-away-vs-home
```

예시:

```text
2016-02-27-gsw-vs-okc
```

`video/` 디렉터리는 의도적으로 비워 두었습니다. 활용 환경에서 영상 다운로드 및 저장이 허용되는 경우 로컬에 내려받은 경기 영상을 이곳에 배치하면 됩니다.

## 박스스코어 주석

각 `box-score.jsonl` 파일은 한 경기에 대한 공식 NBA.com 박스스코어 정보를 담고 있습니다. 파일 전체를 메모리에 올리지 않고 스트리밍 방식으로 읽을 수 있도록 JSON Lines 형식을 사용합니다.

행 유형은 크게 두 가지입니다.

| 행 유형 | 설명 |
| --- | --- |
| `team` | 팀 단위 최종 점수, 쿼터별 점수 및 종합 통계 |
| `player` | 선수 단위 식별 정보, 팀 연결 정보, 상태/코멘트 필드 및 개인 통계 |

공통 필드에는 공식 경기 연결 정보, YouTube 연결 정보, 경기 날짜, NBA 경기 ID, 팀 정보, 최종 점수, 피리어드(쿼터) 정보 및 `statistics` 객체가 포함됩니다. 선수 행에는 추가로 `person_id`, `first_name`, `family_name`, `player_slug`, `position`, `jersey_num`과 제공되는 경우 `comment` 필드가 포함됩니다.

대표적인 팀 행 예시는 다음과 같습니다.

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

## 플레이-바이-플레이 주석

각 `play-by-play.jsonl` 파일은 한 경기에 대한 공식 NBA.com 액션 단위 이벤트 주석을 담고 있습니다. 각 줄은 경기 시간순으로 정렬된 하나의 이벤트를 나타냅니다.

주요 필드는 다음과 같습니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `game_id` | string | 공식 NBA 경기 ID |
| `nba_game_url` | string | 공식 NBA.com 경기 URL |
| `youtube_id` | string | 연결된 YouTube 영상 ID |
| `game_date` | string | 경기 날짜 |
| `actionNumber` | integer | NBA.com 액션 순번 |
| `period` | integer | 쿼터 또는 연장전 피리어드 번호 |
| `clock` | string | 경기 시계 (예: `PT11M50.00S`) |
| `teamTricode` | string | 해당 액션과 연관된 팀 약어 |
| `personId` | integer | 해당 액션과 연관된 선수 ID |
| `playerName` | string | 선수 표시 이름 |
| `description` | string | 사람이 읽을 수 있는 플레이 설명 |
| `actionType` | string | 이벤트 유형 (`Foul`, `Jump Ball`, `Made Shot` 등) |
| `scoreHome` | string | 액션 직후 홈 팀 점수 |
| `scoreAway` | string | 액션 직후 원정 팀 점수 |

대표적인 플레이-바이-플레이 행 예시는 다음과 같습니다.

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

## 구축 파이프라인

이 데이터셋은 출처 추적 가능성과 경기 단위 정확성을 중시하는 다단계 정제 및 검증 프로세스를 통해 구축되었습니다.

### 1. 재생목록 추출

역대 NBA 명경기를 폭넓게 모은 YouTube NBA 풀게임 재생목록 `PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY`에서 시작하여 영상 ID, URL, 제목, 설명, 재생 시간, 업로드 날짜, 채널 메타데이터를 추출합니다.

### 2. 유효 영상 필터링

원본 크롤링 결과에는 활용 가능한 메타데이터가 없는 플레이스홀더 행을 포함해 총 595개 항목이 있었습니다. 실제 제목과 재생 시간이 있는 항목만 추려내어 217개의 유효 풀게임 후보를 확보했습니다.

### 3. 메타데이터 정규화

각 제목을 `Golden State Warriors vs. Oklahoma City Thunder`와 같은 표준 대진표 형식으로 정제했습니다. 날짜는 제목과 설명에서 파싱했으며, 누락되거나 모호한 필드는 LLM 보조 추론과 수동 검증을 통해 보완했습니다.

### 4. 공식 경기 매칭

각 후보에 대해 NBA.com의 날짜별 페이지를 조회하고, 정제된 대진표를 해당 날짜의 공식 경기 목록과 대조하여 YouTube 영상을 공식 NBA 경기 식별자에 연결합니다.

### 5. 과거 팀명 및 약어 처리

`PHL/PHI`, `SAN/SAS`, `NJN/BKN`, `NOH/NOP/CHA`, `SEA/OKC` 같은 과거 구단 약어와 프랜차이즈 이름, 그리고 `EST/WST`, `LBN/GNS` 같은 올스타전 약어를 일관되게 정규화했습니다.

### 6. 공식 데이터 크롤링

매칭된 경기에 대해 NBA.com 경기 페이지에 내장된 구조화 데이터(공식 박스스코어 및 제공되는 경우 플레이-바이-플레이 액션)를 다운로드합니다.

### 7. 최종 필터링

날짜와 대진표를 NBA.com과 확실하게 매칭할 수 없는 후보는 제외했습니다. 최종 배포본에는 검증된 189개 경기가 수록되어 있습니다.

## 핵심 특징

- **검증된 연결성:** YouTube 풀게임 레퍼런스를 공식 NBA.com 경기 페이지와 대조해 검증했습니다.
- **장시간 영상 규모:** 약 347시간 분량의 농구 영상 메타데이터를 포괄합니다.
- **구조화된 통계:** 수록된 모든 경기에 팀 및 선수별 공식 박스스코어 행이 포함됩니다.
- **이벤트 단위 주석:** 166개 경기에 비어 있지 않은 플레이-바이-플레이 이벤트 시퀀스가 제공됩니다.
- **저작권 친화적 설계:** 영상 파일을 재배포하지 않고 ID와 URL만 제공합니다.
- **연구 친화적 포맷:** JSONL 형식 덕분에 영상 파일과 스트리밍, 필터링, 조인하기 쉽습니다.

## 빠른 시작

기본 의존성 패키지를 설치합니다.

```bash
pip install datasets huggingface_hub pandas yt-dlp
```

Hugging Face에서 최상위 메타데이터를 직접 불러옵니다.

```python
from datasets import load_dataset

repo_id = "choucsan/NBA_Games"
dataset = load_dataset(repo_id, data_files="nba_games.jsonl")
games = dataset["train"]

print(games[0])
```

`huggingface_hub`로 메타데이터 파일을 직접 다운로드할 수도 있습니다.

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

특정 경기의 박스스코어와 플레이-바이-플레이 파일을 읽어옵니다.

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

허용된 범위 내에서 YouTube 영상을 직접 다운로드합니다.

```bash
yt-dlp -f "bv*+ba/b" \
  -o "games/2016-02-27-gsw-vs-okc/video/%(id)s.%(ext)s" \
  "https://www.youtube.com/watch?v=I33o9UnUe1A"
```

영상의 다운로드 및 활용 시 YouTube 서비스 약관, 저작권 규정 및 현지 연구 정책을 준수하는지 반드시 확인해 주세요.

## 활용 분야

NBA Games는 다양한 연구 및 개발 분야에서 활용할 수 있습니다.

| 활용 분야 | NBA Games의 기여 |
| --- | --- |
| 장시간 영상 이해 | 1.5~2.5시간 길이의 농구 중계 전반에 걸친 시간적 추론 지원 |
| 이벤트 위치 탐색(Localization) | 희소한 텍스트 쿼리를 플레이-바이-플레이 이벤트 및 영상 타임라인과 연결 |
| 시각 검색 | 특정 플레이, 선수, 팀 및 경기 상황 검색 지원 |
| 시계열 예측 | 스코어 추이, 다음 액션, 흐름(모멘텀) 및 승률 모델링 지원 |
| 액션 이해 | 득점 슛, 파울, 리바운드, 턴오버, 교체 등의 세부 이벤트 유형 제공 |
| 멀티모달 QA | 영상 근거, 플레이 설명, 박스스코어 통계를 결합한 질의응답 지원 |
| 농구 에이전트 | 경기를 검색하고 전술 질문에 답하며 포제션을 요약하고 코칭 리포트를 생성하는 에이전트용 장시간 맥락 제공 |
| AI 심판 연구 | 영상과 플레이-바이-플레이 신호를 활용한 파울 이해, 휘슬 타이밍, 이벤트 검증 및 규칙 기반 판정 지원 실험 가능 |
| 자동 하이라이트 | 클러치 슛, 연속 득점, 연장전 순간, 스타 선수 시퀀스 및 승부처 포제션 탐지 지원 |
| 스포츠 애널리틱스 | 풀게임 맥락 전반의 선수/팀 경기력 분석 지원 |

## 링크

- **GitHub:** [github.com/choucisan/nba_games](https://github.com/choucisan/nba_games)
- **Hugging Face:** [huggingface.co/datasets/choucsan/NBA_Games](https://huggingface.co/datasets/choucsan/NBA_Games)
- **YouTube 재생목록:** [PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY](https://www.youtube.com/playlist?list=PLNbBj4TorBWerlzB1A5iM3XjwigqFG8sY)

## 인용 및 문의

NBA Games가 연구나 프로젝트에 도움이 되었다면 저장소 또는 데이터셋 페이지를 링크해 주시면 감사하겠습니다. 질문, 정정 요청 또는 협업 문의는 [choucisan@gmail.com](mailto:choucisan@gmail.com)으로 연락해 주세요.
