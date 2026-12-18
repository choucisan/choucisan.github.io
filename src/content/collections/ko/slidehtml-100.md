---
title: "SlideHTML-100"
description: "모델 사후 학습(post-training), AI 에이전트, 코드-투-슬라이드 생성을 위해 구축된 100개의 독립 실행형 HTML 프레젠테이션 템플릿과 픽셀 단위로 정확하게 렌더링된 934장의 1080p PNG 슬라이드 멀티모달 데이터셋입니다."
pubDate: 2026-12-14
platform: "Hugging Face"
tags: ["데이터셋", "HTML", "멀티모달", "AI 에이전트", "사후 학습", "Design-to-Code"]
image: /assets/collections/slidehtml-100/cover.png
githubUrl: "https://github.com/choucisan/SlideHTML-100"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/SlideHTML-100"
modelscopeUrl: "https://modelscope.cn/datasets/choucisan/SlideHTML-100"
---

# SlideHTML-100: 100개의 독립 실행형 HTML 슬라이드 템플릿과 934장의 렌더링 슬라이드

**SlideHTML-100**은 **오프라인에서도 독립 실행 가능한 100개의 HTML 프레젠테이션 템플릿**과 **픽셀 단위로 정확하게 렌더링된 934장의 슬라이드 이미지**(16:9 덱 기준 `1920×1080`, 3:4 소셜 카드 기준 `810×1080`)를 쌍으로 구성한 오픈소스 멀티모달 데이터셋입니다. **MIT 라이선스**로 공개된 이 데이터셋은 **모델 사후 학습(post-training)**, **AI 에이전트**, **Design-to-Code** 연구를 위해 실행 가능한 프론트엔드 코드와 완성도 높은 시각 프레젠테이션 디자인을 연결하도록 설계되었습니다.

![SlideHTML-100 쇼케이스 미리보기](/assets/collections/slidehtml-100/preview.gif)

## SlideHTML-100을 만든 이유

프레젠테이션 생성 분야는 깨지기 쉬운 바이너리 `.pptx` XML에서 **실행 가능한 HTML/CSS/SVG**로 빠르게 전환되고 있습니다. HTML 기반 슬라이드는 시각적 표현력이 뛰어나고 사람이 읽기 쉬우며 버전 관리가 가능하고 브라우저에서 즉시 검증할 수 있습니다. 그러나 렌더링된 정답(ground-truth) 슬라이드 이미지가 짝지어진 깔끔하고 다양하며 독립 실행 가능한 HTML 프레젠테이션 코퍼스는 여전히 부족합니다.

**SlideHTML-100**은 **6개의 뚜렷한 시각 카테고리**에 걸친 **100개의 선별된 슬라이드 템플릿**을 오프라인에서 바로 열 수 있는 독립 폴더(`templates/<template_id>/`)로 정리하여 이 공백을 채웁니다. 각 템플릿에는 자체 스타일시트, 스크립트, 로컬 에셋, 오픈소스 메트릭 호환 서체(필요 시 SIL-OFL Carlito), 표준화된 `template.json` 메타데이터, 그리고 페이지별 렌더링 PNG 스크린샷(`slides/slide_01.png`, ...)이 모두 함께 패키징되어 있습니다.

## 대표 예시

### [Kaiming He · NeurIPS 2024](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-neurips)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-1.jpg" alt="Kaiming He NeurIPS 2024 — 슬라이드 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-5.jpg" alt="Kaiming He NeurIPS 2024 — 슬라이드 5" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-7.jpg" alt="Kaiming He NeurIPS 2024 — 슬라이드 7" loading="lazy" />
</div>

> Kaiming He의 NeurIPS 2024 워크숍 강연을 충실하게 재현한 HTML 덱으로, 정갈한 학술 타이포그래피, 3D ResNet 손실 지형(loss-landscape) 시각화, 커스텀 연구 타임라인 다이어그램을 담고 있습니다.

### [Kaiming He · CVPR 2025](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-cvpr)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-1.jpg" alt="Kaiming He CVPR 2025 — 슬라이드 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-4.jpg" alt="Kaiming He CVPR 2025 — 슬라이드 4" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-5.jpg" alt="Kaiming He CVPR 2025 — 슬라이드 5" loading="lazy" />
</div>

> 인식(recognition)과 생성(generation)의 종단간(end-to-end) 파이프라인 및 인라인 벡터 아이소메트릭 임베딩 큐브를 특징으로 하는 미니멀한 MIT/CVPR 2025 프레젠테이션입니다.

### [Mean Flows · One-step Generative Modeling](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-flow)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-1.jpg" alt="Mean Flows — 슬라이드 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-2.jpg" alt="Mean Flows — 슬라이드 2" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-3.jpg" alt="Mean Flows — 슬라이드 3" loading="lazy" />
</div>

> CMU/MIT 표지 타이포그래피, 주석이 달린 속도장(velocity-field) 수식, 1-NFE 정성적 생성 결과 그리드를 조화롭게 구성한 5장짜리 명료한 논문 발표 자료입니다.

### [InternVideo3 · Paper Presentation](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__internvideo3)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-1.jpg" alt="InternVideo3 — 슬라이드 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-9.jpg" alt="InternVideo3 — 슬라이드 9" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-21.jpg" alt="InternVideo3 — 슬라이드 21" loading="lazy" />
</div>

> KV 캐시 다음 토큰 예측 메커니즘, M²LA 어텐션 변환, 롱컨텍스트 처리량 벤치마크를 도식화한 25장 규모의 멀티모달 비디오 에이전트 발표 자료입니다.

### [WebGym · Paper Presentation](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__webgym)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/webgym-1.jpg" alt="WebGym — 슬라이드 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-10.jpg" alt="WebGym — 슬라이드 10" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-20.jpg" alt="WebGym — 슬라이드 20" loading="lazy" />
</div>

> 벤치마크 커버리지 선버스트(sunburst) 차트, 온라인 강화학습 학습 곡선, 정돈된 어블레이션(ablation) 표를 결합한 24장 규모의 시각 웹 에이전트 발표 자료입니다.

### [OneThree · Long-Context Agents Lecture](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__onethree-lecture)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-1.jpg" alt="OneThree 강의 — 슬라이드 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-4.jpg" alt="OneThree 강의 — 슬라이드 4" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-38.jpg" alt="OneThree 강의 — 슬라이드 38" loading="lazy" />
</div>

> OneThree 블루 챕터 포인트 컬러, 편집 가능한 벡터 토큰 구성 막대, 단계별 KV 캐싱 다이어그램을 갖춘 54장 규모의 대학 강의 슬라이드 덱입니다.

## 데이터셋 개요

| 카테고리 | 스타일 계열 | 템플릿 수 | 렌더링 슬라이드 | 주요 수록 범위 |
| --- | --- | ---: | ---: | --- |
| `bht` | 에디토리얼 및 디자인 | 34 | 351 | 에디토리얼, 브루탈리스트, 레트로, 미니멀, 에이전시 스타일 슬라이드 덱 |
| `full-decks` | 시나리오별 완성 덱 | 15 | 119 | 피치 덱, 기술 공유, 제품 출시, 주간 보고서 및 소셜 카드 |
| `academic` | 학술 및 연구 | 13 | 231 | 학회 발표, 랩 미팅, 논문 발표 및 54장 규모 강의 자료 |
| `gen` | 크리에이티브 테마 | 10 | 106 | 비즈니스, 라이프스타일, 아케이드, 축제, 여행 및 스토리텔링 테마 |
| `presentation` | 무대 및 강연 | 5 | 104 | 수묵화, 그리스 아카데미, 공기업, 밝은 카드형 및 TED 강연 스타일 |
| `single-page` | 단일 페이지 레이아웃 | 23 | 23 | 아키텍처, 차트(막대/선/파이/레이더), 코드, diff, 간트, KPI 및 마인드맵 |
| **합계** | **6개 카테고리** | **100** | **934** | **영문 52 · 중문 21 · 이중언어 27** |

### 핵심 특징

- **100% 독립 실행 및 오프라인 지원:** 모든 템플릿이 에셋을 로컬에서 해석하므로 `index.html`을 더블클릭하거나 헤드리스 Chrome에서 깨진 링크 없이 결정론적으로 렌더링할 수 있습니다.
- **엄격한 코드-시각 정렬:** 934장의 슬라이드 모두 등장 애니메이션과 데이터 차트가 최종 가시 상태로 완전히 안착한 시점에 본래 디자인 비율 그대로 렌더링되었습니다.
- **다중 입도(Multi-Granularity) 구조:** 단일 페이지 차트 및 다이어그램 프리미티브부터 54장짜리 학술 강의까지 아우르며, 영어(`52`), 중국어(`21`), 이중언어(`27`) 타이포그래피를 모두 포괄합니다.
- **Dataset Viewer 즉시 지원:** 루트 경로에 Hugging Face `imagefolder`와 호환되는 `metadata.jsonl`(슬라이드 단위 934행)과 `templates.jsonl`(템플릿 단위 100레코드)을 함께 제공합니다.

## 연구 및 엔지니어링 활용 사례

### 1. 모델 사후 학습 (SFT, RLVR 및 선호 최적화)
- **Visual-to-Code SFT:** 1080p 슬라이드 이미지와 깔끔한 독립 실행형 HTML/CSS/SVG 코드 쌍을 활용해 비전-언어 모델(VLM) 및 멀티모달 코드 모델을 학습합니다.
- **검증 가능한 시각 강화학습 (RLVR / GRPO):** 모든 덱이 헤드리스 Chrome에서 결정론적으로 렌더링되므로 지각 유사도, 바운딩 박스 오버플로 검사, 텍스트 겹침/잘림 감사, 명도 대비 채점 등 자동화된 시각·DOM 검증기를 기준으로 모델을 최적화할 수 있습니다.
- **심미적 보상 모델링 및 DPO:** 공통 주제에 대한 다중 스타일 구현(예: `presentation/*`의 5가지 시각 해석, `bht/*`의 34개 디자인 시스템)을 비교하여 선호 쌍과 심미 평가 모델(aesthetic critic)을 구축합니다.

### 2. AI 에이전트 및 브라우저 연계(Browser-in-the-Loop) 슬라이드 합성
- **스타일 검색 및 스킬 뱅크:** 100개의 템플릿 컬렉션과 구조화된 `template.json` 메타데이터를 프레젠테이션 에이전트에 바로 연결해 스타일 검색, 레이아웃 기획, 퓨샷 그라운딩에 활용할 수 있습니다.
- **편집-렌더링-검사-수정 루프:** HTML 덱을 수정하고 브라우저 스크린샷을 점검하며 오버플로나 정렬 결함을 진단하고 CSS를 패치하는 폐루프 시각 디버깅 환경에서 코딩 및 컴퓨터 사용 에이전트를 벤치마킹합니다.
- **장기(Long-Horizon) 덱 일관성:** 단일 슬라이드 프롬프트를 넘어 10~54장으로 구성된 전체 덱 전반의 서사 흐름과 스타일 일관성을 평가합니다.

### 3. 코드 생성 및 Design-to-Code
- **슬라이드-HTML 복원:** CSS Grid/Flexbox, 절대 좌표 기반 연구 레이아웃, 인라인 SVG 차트(막대, 선, 파이, 레이더, 간트, 마인드맵), 선언형 슬라이드 엔진(`<deck-stage>`) 등 실전 프론트엔드 프리미티브를 폭넓게 포함합니다.
- **크로스 스타일 변환 및 리팩터링:** 정보 위계와 16:9 캔버스 경계를 유지한 채 구조화된 콘텐츠를 다른 시각 디자인 시스템으로 이식합니다.
- **이중언어 타이포그래피 그라운딩:** 영문, 중문, 이중언어 덱 전반에서 CJK/라틴 줄바꿈, 폰트 메트릭 충실도, 혼용 문자 균형을 벤치마킹합니다.

## 빠른 시작

### Hugging Face `datasets`로 불러오기

```python
from datasets import load_dataset

# Load slide-level view (934 rendered PNGs + metadata + html_path)
slides = load_dataset("choucsan/SlideHTML-100", name="slides", split="train")
print(slides[0]["template_id"], slides[0]["slide_index"], slides[0]["html_path"])
slides[0]["image"].show()

# Load template-level manifest (100 templates)
templates = load_dataset("choucsan/SlideHTML-100", name="templates", split="train")
print(len(templates), templates[0]["name"])
```

### 전체 데이터셋 다운로드

```python
# Hugging Face
from huggingface_hub import snapshot_download
local_dir = snapshot_download(repo_id="choucsan/SlideHTML-100", repo_type="dataset")

# ModelScope
from modelscope.hub.snapshot_download import snapshot_download
local_dir = snapshot_download("choucisan/SlideHTML-100", repo_type="dataset")
```

## 링크

- **GitHub:** [github.com/choucisan/SlideHTML-100](https://github.com/choucisan/SlideHTML-100)
- **Hugging Face:** [huggingface.co/datasets/choucsan/SlideHTML-100](https://huggingface.co/datasets/choucsan/SlideHTML-100)
- **ModelScope:** [modelscope.cn/datasets/choucisan/SlideHTML-100](https://modelscope.cn/datasets/choucisan/SlideHTML-100)
- **전체 1080p 쇼케이스 영상:** [`media/promo.mp4`](https://github.com/choucisan/SlideHTML-100/blob/main/media/promo.mp4)

## 출처 및 라이선스

**MIT 라이선스**로 공개됩니다. **SlideHTML-100**에 수록된 많은 템플릿, 시각 시스템 및 디자인 기반은 [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates), [html-ppt-skill](https://github.com/lewislulu/html-ppt-skill), Google의 SIL-OFL Carlito 폰트, 그리고 공개 학술 강연 재현물 등 오픈소스 커뮤니티에서 비롯되었거나 영감을 받았습니다. 이 컬렉션이 가능하도록 기여해 주신 모든 오픈소스 저자, 디자이너, 연구자, 개발자분들께 깊이 감사드립니다.

## 문의

질문, 정정 요청 또는 협업 문의:
[choucisan@gmail.com](mailto:choucisan@gmail.com)
