---
title: "CVPR Papers"
description: "2013년부터 현재까지의 CVPR 논문을 집대성한 데이터셋으로, 컴퓨터 비전 연구를 위한 메타데이터, 초록, BibTeX 서지 정보, 다운로드 링크 및 전체 논문 PDF를 제공합니다."
pubDate: 2026-05-06
platform: "Hugging Face"
tags: ["데이터셋", "컴퓨터 비전", "연구 논문", "CVPR", "OCR"]
image: /assets/collections/cvpr_paper/cvpr.jpeg
githubUrl: "https://github.com/choucisan/CVpaper"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/CVPR_Papers"
---

# CVPR Papers: 컴퓨터 비전 문헌을 위한 종합 데이터셋

**CVPR Papers**는 **CVPR 2013년부터 현재까지** IEEE/CVF Conference on Computer Vision and Pattern Recognition(CVPR) 논문을 수집한 오픈소스 데이터셋입니다. 논문 메타데이터, 초록, BibTeX 항목, 원본 PDF 다운로드 링크, 그리고 연도별로 정리된 전체 논문 PDF 파일을 포함합니다.

CVPR은 AlexNet 이후의 딥러닝 시대부터 대규모 표현 학습, 비전 트랜스포머, 멀티모달 모델, 생성형 시스템의 부상에 이르기까지 현대 컴퓨터 비전의 가장 중요한 전환점들을 기록해 왔습니다. 이 데이터셋은 그러한 연구 역사를 더 쉽게 검색하고 분석하며 재사용할 수 있도록 설계되었습니다.

## CVPR Papers를 만든 이유

컴퓨터 비전 연구는 매우 빠르게 발전하며, CVPR은 그 흐름을 추적할 수 있는 가장 핵심적인 학회 중 하나입니다. 하지만 여러 해에 걸쳐 발표된 수천 편의 논문을 다루려면 반복적인 크롤링, PDF 다운로드, 메타데이터 정제, 인용 정보 파싱 작업이 필요합니다.

CVPR Papers는 CVPR 문헌을 대규모로 다루어야 하는 연구자, 학생, 개발자에게 구조화된 리소스를 제공합니다. 다음과 같은 작업에 유용합니다.

- 문헌 조사 및 논문 검색 도구 구축
- 연도별 연구 트렌드 분석
- 인용 및 저자 네트워크 구축
- PDF에서 텍스트, 그림, 표 또는 수식 추출
- 검색, 요약, 질의응답(QA) 시스템 학습
- 시간에 따른 컴퓨터 비전 주제의 진화 연구

## 데이터셋 개요

이 데이터셋은 **CVPR 2013년부터 현재까지 총 18,452편의 논문**을 수록하고 있으며, 새로운 CVPR 프로시딩이 공개될 때마다 지속적으로 업데이트됩니다. 데이터는 연도별로 구성되며 각 연도 폴더에 메타데이터와 PDF 파일이 담겨 있습니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `title` | string | 논문 제목 |
| `authors` | string | 쉼표로 구분된 저자 목록 |
| `abstract` | string | 논문 초록 |
| `pdf_path` | string | 다운로드된 PDF 파일의 상대 경로 |
| `download_url` | string | CVF Open Access 원본 PDF 직링크 |
| `bibtex` | string | BibTeX 인용 문자열 |

대표적인 메타데이터 항목 예시는 다음과 같습니다.

```json
{
  "title": "Deformable Spatial Pyramid Matching for Fast Dense Correspondences",
  "authors": "Jaechul Kim, Ce Liu, Fei Sha, Kristen Grauman",
  "abstract": "We introduce a fast deformable spatial pyramid (DSP) matching algorithm for computing dense pixel correspondences...",
  "pdf_path": "2013/pdf/Kim_Deformable_Spatial_Pyramid_2013_CVPR_paper.pdf",
  "download_url": "https://openaccess.thecvf.com/content_cvpr_2013/papers/Kim_Deformable_Spatial_Pyramid_2013_CVPR_paper.pdf",
  "bibtex": "@InProceedings{Kim_2013_CVPR,author = {Kim, Jaechul and Liu, Ce and Sha, Fei and Grauman, Kristen},title = {Deformable Spatial Pyramid Matching for Fast Dense Correspondences},booktitle = {Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)},month = {June},year = {2013}}"
}
```

## 데이터셋 구조

각 CVPR 연도는 독립된 폴더로 저장됩니다. 메타데이터는 JSONL 형식으로 제공되며, PDF 파일은 해당 연도 폴더 아래에 저장됩니다.

```text
CVPR_Papers/
├── 2013/
│   ├── pdf/
│   │   ├── paper1.pdf
│   │   ├── paper2.pdf
│   │   └── ...
│   └── meta.jsonl
├── 2014/
│   ├── pdf/
│   └── meta.jsonl
└── ...
```

## 구축 파이프라인

이 데이터셋은 CVF Open Access 프로시딩을 구조화된 메타데이터와 다운로드 가능한 논문 파일로 변환하는 체계적인 파이프라인을 통해 구축되었습니다.

### 1. 웹 크롤링

[CVF Open Access](https://openaccess.thecvf.com) 저장소에서 논문 목록을 수집합니다. 이 단계에서 각 CVPR 연도의 논문 상세 페이지와 원본 PDF 링크를 식별합니다.

### 2. 메타데이터 추출

논문 페이지를 파싱하여 제목, 저자 목록, PDF 링크, BibTeX 인용 레코드를 추출합니다. 추출된 정보는 연도별 JSONL 파일로 정규화됩니다.

### 3. 초록 수집

개별 논문 상세 페이지에서 초록을 가져와 해당 메타데이터 항목에 결합합니다. 덕분에 전체 PDF를 먼저 파싱하지 않고도 시맨틱 검색, 요약, 토픽 분석에 바로 활용할 수 있습니다.

### 4. PDF 다운로드

원본 CVF Open Access URL에서 전체 논문 PDF를 병렬로 다운로드하여 연도별로 저장합니다. 각 메타데이터 레코드는 로컬 `pdf_path`와 원본 `download_url`을 모두 유지합니다.

### 5. 데이터 검증

마지막 단계에서는 데이터 무결성, 필드 일관성, 파일 구성을 점검하여 모든 연도가 동일한 구조를 따르고 프로그래밍 방식으로 안정적으로 로드될 수 있도록 보장합니다.

## 빠른 시작

기본 의존성 패키지를 설치합니다.

```bash
pip install huggingface_hub requests
```

Hugging Face에서 특정 CVPR 연도의 메타데이터를 다운로드합니다.

```python
from huggingface_hub import hf_hub_download
import json

year = "2013"
meta_path = hf_hub_download(
    repo_id="choucsan/CVPR_Papers",
    filename=f"{year}/meta.jsonl",
    repo_type="dataset",
)

papers = []
with open(meta_path, "r", encoding="utf-8") as f:
    for line in f:
        papers.append(json.loads(line))

print(f"Loaded {len(papers)} CVPR {year} papers")
```

원본 CVF Open Access URL을 사용해 논문 PDF를 다운로드합니다.

```python
import os
import requests

os.makedirs(f"cvpr_{year}_pdfs", exist_ok=True)

paper = papers[0]
response = requests.get(paper["download_url"])
response.raise_for_status()

filename = os.path.basename(paper["pdf_path"])
with open(f"cvpr_{year}_pdfs/{filename}", "wb") as f:
    f.write(response.content)

print(f"Downloaded: {filename}")
```

## 활용 분야

CVPR Papers는 학술 연구 워크플로와 응용 머신러닝 시스템 모두를 지원할 수 있습니다.

| 활용 분야 | CVPR Papers의 기여 |
| --- | --- |
| 문헌 조사 | CVPR 논문 전반에 걸친 대규모 탐색 및 필터링 지원 |
| 트렌드 분석 | 컴퓨터 비전 주제 및 방법론의 연도별 추이 분석 지원 |
| 텍스트 검색 | 시맨틱 검색 시스템을 위한 제목, 초록, PDF 제공 |
| 문서 요약 | 요약 파이프라인을 위한 논문 초록 및 전체 PDF 제공 |
| 인용 분석 | 인용 그래프 구축을 위한 BibTeX 레코드 포함 |
| 지식 그래프 | 논문, 저자, 주제, 학회, 방법론을 연결하는 데 활용 |
| PDF 처리 | 전문 텍스트 추출, OCR, 그림 추출, 레이아웃 분석 지원 |
| 추천 시스템 | 제목, 초록 또는 PDF 본문 기반의 논문 추천 구현 |

## 데이터 출처

이 데이터셋은 공식 [CVF Open Access](https://openaccess.thecvf.com) 프로시딩을 기반으로 구축되었습니다. CVF Open Access는 이 컬렉션을 정리하는 데 사용된 원본 논문 페이지, 초록, PDF 링크, 인용 정보를 제공합니다.

## 링크

- **GitHub:** [github.com/paperAbstract/CVPR_Papers](https://github.com/paperAbstract/CVPR_Papers)
- **Hugging Face:** [huggingface.co/datasets/choucsan/CVPR_Papers](https://huggingface.co/datasets/choucsan/CVPR_Papers)
- **CVF Open Access:** [openaccess.thecvf.com](https://openaccess.thecvf.com)

## 인용 및 문의

CVPR Papers가 연구나 프로젝트에 도움이 되었다면 저장소 또는 데이터셋 페이지를 링크해 주시면 감사하겠습니다. 질문, 제안 또는 협업 문의는 [choucisan@gmail.com](mailto:choucisan@gmail.com)으로 연락해 주세요.
