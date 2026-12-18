---
title: "Dog100K"
description: "멀티모달 학습, 검색, 캡셔닝, 조건부 생성을 위해 103,508개의 이미지-텍스트 쌍으로 구성된 대규모 고품질 반려견 이미지-텍스트 정렬 데이터셋입니다."
pubDate: 2026-05-10
platform: "Hugging Face"
tags: ["데이터셋", "멀티모달", "비전-언어", "텍스트-이미지 생성", "이미지-텍스트 검색"]
image: /assets/collections/dog100k/dog100k.jpeg
githubUrl: "https://github.com/choucisan/Dog100K"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/Dog100K"
---

# Dog100K: 대규모 반려견 이미지-텍스트 정렬 데이터셋

**Dog100K**는 개(반려견)에 특화된 오픈소스 이미지-텍스트 정렬 데이터셋입니다. **103,508개의 이미지-텍스트 쌍**을 포함하며, 이미지-텍스트 검색, 멀티모달 표현 학습, 이미지 캡셔닝, 조건부 이미지 생성을 위해 설계되었습니다.

이 데이터셋은 비전-언어 모델이 품종, 자세, 장면, 조명 조건, 시점, 사람과의 상호작용 맥락 전반에 걸쳐 개를 어떻게 이해하는지 연구할 수 있도록 집중적이고 대용량이며 의미가 풍부한 리소스를 제공하기 위해 제작되었습니다.



## Dog100K를 만든 이유

범용 이미지-텍스트 데이터셋은 강력하지만, 단일 시각 도메인을 깊이 있게 연구하기는 어려운 경우가 많습니다. Dog100K는 누구나 쉽게 인식하면서도 시각적 다양성이 매우 큰 단일 카테고리인 '개(dogs)'로 범위를 좁혔습니다.

이러한 도메인 특화 설정이 유용한 이유는 개의 이미지가 본래 풍부한 변이를 담고 있기 때문입니다.

- 다양한 품종, 털색, 크기, 털 질감
- 실내 및 실외 장면
- 단일 개체 및 다수 개체 사례
- 사람이 함께 등장하는 이미지와 등장하지 않는 이미지
- 클로즈업 인물형 사진, 역동적인 액션 샷, 주변 환경이 담긴 전경 샷
- 세밀한 의미 정보를 담은 자연어 설명

하나의 카테고리에 집중함으로써 Dog100K는 멀티모달 정렬, 검색, 캡션 품질, 조건부 생성 분야에서 훨씬 통제된 실험을 수행할 수 있도록 지원합니다.

## 데이터셋 개요

Dog100K는 이미지 파일과 JSONL 주석(annotation)으로 구성됩니다. 주석 파일의 각 줄은 하나의 이미지와 해당 구조화 메타데이터에 대응합니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `filename` | string | 이미지 파일명 (예: `00000001.jpg`) |
| `has_human` | boolean | 이미지에 사람이 등장하는지 여부 |
| `multiple_dogs` | boolean | 이미지에 여러 마리의 개가 등장하는지 여부 |
| `scene` | string | 짧은 장면 설명 |
| `description` | string | 상세한 자연어 설명 |

대표적인 주석 항목 예시는 다음과 같습니다.

```json
{
  "filename": "00000001.jpg",
  "has_human": false,
  "multiple_dogs": false,
  "scene": "bed with colorful blanket",
  "description": "A small dog with light-colored fur is sitting on a colorful blanket, wearing a light blue shirt. The dog has its mouth open and ears perked up, appearing alert and happy."
}
```

## 구축 파이프라인

이 데이터셋은 규모, 품질, 의미적 일관성을 중시하는 다단계 프로세스를 통해 구축되었습니다.

![Dog100K 구축 파이프라인](/assets/collections/dog100k/dog100k-pipeline.png)

### 1. 데이터 수집

품종, 장면, 자세, 이미지 스타일, 환경 조건 전반의 커버리지를 넓히기 위해 다양한 출처에서 개 이미지를 수집했습니다. 시각적 분포가 편향되는 것을 피하고 강건한 모델 학습과 평가에 유용한 데이터셋을 만드는 것이 목표입니다.

### 2. 품질 필터링

관련성, 해상도, 시각적 품질, 다양성을 기준으로 이미지를 필터링했습니다. 저품질이거나 무관한 샘플을 제거하여 비전-언어 모델링과 생성 학습에 적합한 수준을 유지합니다.

### 3. 세밀한 주석 작성

각 이미지에 가능한 경우 품종 관련 시각 단서를 비롯하여 행동, 장면, 개체 수, 사람 등장 여부 등의 자연어 정보를 짝지었습니다. 이를 통해 단순한 클래스 레이블보다 훨씬 풍부한 지도 신호(supervision signal)를 제공합니다.

### 4. 검증

주석의 일관성을 검토하고 검증했습니다. 이미지-텍스트 정렬 데이터셋은 잡음이 섞인 캡션이나 불일치하는 설명에 민감하므로 이 단계가 매우 중요합니다.

## 핵심 특징

- **대규모 구성:** 총 103,508개의 이미지-텍스트 쌍을 제공합니다.
- **도메인 집중:** 개 중심의 멀티모달 연구를 위한 특화 데이터셋입니다.
- **세밀한 설명:** 자연어 주석에 장면, 행동, 외형, 맥락 정보가 풍부하게 포함되어 있습니다.
- **폭넓은 다양성:** 다양한 조명, 배경, 시점, 구도를 포괄합니다.
- **오픈 액세스:** GitHub과 Hugging Face를 통해 연구 및 커뮤니티 용도로 공개되어 있습니다.

## 빠른 시작

Hugging Face에서 데이터셋을 직접 불러옵니다.

```python
from huggingface_hub import hf_hub_download
import zipfile

# Download zip file
zip_path = hf_hub_download(
    repo_id="choucsan/Dog100K",
    filename="Dog100K_data.zip",
    repo_type="dataset",
)

# Extract
with zipfile.ZipFile(zip_path, 'r') as z:
    z.extractall("Dog100K")
```

JSONL 주석 파일도 다음과 같이 바로 로드할 수 있습니다.

```python
import json
from PIL import Image

# Load annotations
with open("Dog100K/Dog100K.jsonl", "r") as f:
    samples = [json.loads(line) for line in f]

# Load an image
sample = samples[0]
img = Image.open(f"Dog100K/data/{sample['filename']}")
print(sample["description"])
img.show()
```

## 활용 분야

Dog100K는 다양한 연구 및 개발 환경에서 활용할 수 있습니다.

| 활용 분야 | Dog100K의 기여 |
| --- | --- |
| 이미지-텍스트 검색 | 개 이미지와 텍스트 설명 간의 교차 모달 검색 지원 |
| 이미지 캡셔닝 | 캡셔닝 시스템 학습 및 평가를 위한 세밀한 설명 제공 |
| 조건부 이미지 생성 | 텍스트-이미지 생성 모델을 위한 텍스트 프롬프트와 이미지 쌍 제공 |
| 멀티모달 대조 학습 | CLIP 스타일의 비전-언어 정렬에 대한 집중 실험 지원 |
| 데이터셋 분석 | 품종, 장면, 사람 등장 여부, 다중 개체 분포 분석 가능 |

## 링크

- **GitHub:** [github.com/choucisan/Dog100K](https://github.com/choucisan/Dog100K)
- **Hugging Face:** [huggingface.co/datasets/choucsan/Dog100K](https://huggingface.co/datasets/choucsan/Dog100K)
- **Quark Netdisk:** [다운로드 링크](https://pan.quark.cn/s/847c986bb883)

## 인용 및 문의

Dog100K가 연구나 프로젝트에 도움이 되었다면 저장소 또는 데이터셋 페이지를 링크해 주시면 감사하겠습니다. 질문, 제안 또는 협업 문의는 [choucisan@gmail.com](mailto:choucisan@gmail.com)으로 연락해 주세요.
