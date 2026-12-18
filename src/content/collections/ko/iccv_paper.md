---
title: "ICCV Papers"
description: "2013년부터 현재까지의 ICCV 논문을 집대성한 데이터셋으로, 컴퓨터 비전 연구를 위한 메타데이터, 초록, BibTeX 서지 정보, 다운로드 링크 및 전체 논문 PDF를 제공합니다."
pubDate: 2026-05-17
platform: "Hugging Face"
tags: ["데이터셋", "컴퓨터 비전", "연구 논문", "ICCV", "OCR"]
image: /assets/collections/iccv_paper/iccv.jpeg
githubUrl: "https://github.com/choucisan/CVpaper"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/ICCV_Papers"
---

# ICCV Papers: 컴퓨터 비전 문헌을 위한 종합 데이터셋

**ICCV Papers**는 **ICCV 2013년부터 현재까지** IEEE/CVF International Conference on Computer Vision(ICCV) 논문을 수집한 오픈소스 데이터셋입니다. 논문 메타데이터, 초록, BibTeX 항목, 원본 PDF 다운로드 링크, 그리고 연도별로 정리된 전체 논문 PDF 파일을 포함합니다.

ICCV는 컴퓨터 비전 분야에서 가장 권위 있는 학회 중 하나입니다. CVPR 및 ECCV와 함께 객체 탐지, 이미지 분할, 3D 복원, 비디오 이해, 시각 인식, 멀티모달 학습, 생성형 비전 시스템의 발전을 추적하는 핵심 무대를 이루고 있습니다.

## ICCV Papers를 만든 이유

컴퓨터 비전 문헌은 빠르게 증가하고 있으며, ICCV는 현대 딥러닝 연구의 10년이 넘는 기간 동안 수많은 영향력 있는 논문을 축적해 왔습니다. 이러한 문헌을 대규모로 다루려면 반복적인 크롤링, 메타데이터 정제, 인용 정보 파싱, PDF 정리 작업이 뒤따릅니다.

ICCV Papers는 ICCV 문헌을 프로그래밍 방식으로 다루어야 하는 연구자, 학생, 개발자에게 구조화된 리소스를 제공합니다. 다음과 같은 작업에 유용합니다.

- 문헌 조사 및 논문 검색 도구 구축
- ICCV 연도별 주제 트렌드 분석
- 인용, 저자 및 연구 기관 네트워크 구축
- PDF에서 텍스트, 그림, 표 또는 수식 추출
- 검색, 요약, 질의응답(QA) 시스템 학습
- CVPR, ICCV, ECCV 간 연구 방향 비교

## 데이터셋 개요

이 데이터셋은 **ICCV 2013년부터 현재까지 총 9,145편의 논문**을 수록하고 있으며, 새로운 ICCV 프로시딩이 공개될 때마다 지속적으로 업데이트됩니다. 데이터는 연도별로 구성되며 각 연도 폴더에 메타데이터와 PDF 파일이 담겨 있습니다.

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
  "title": "3D Scene Understanding by Voxel-CRF",
  "authors": "Byung-Soo Kim, Pushmeet Kohli, Silvio Savarese",
  "abstract": "Scene understanding is an important yet very challenging problem in computer vision...",
  "pdf_path": "2013/pdf/Kim_3D_Scene_Understanding_2013_ICCV_paper.pdf",
  "download_url": "https://openaccess.thecvf.com/content_iccv_2013/papers/Kim_3D_Scene_Understanding_2013_ICCV_paper.pdf",
  "bibtex": "@InProceedings{Kim_2013_ICCV,author = {Kim, Byung-Soo and Kohli, Pushmeet and Savarese, Silvio},title = {3D Scene Understanding by Voxel-CRF},booktitle = {Proceedings of the IEEE International Conference on Computer Vision (ICCV)},month = {December},year = {2013}}"
}
```

## 데이터셋 구조

각 ICCV 연도는 독립된 폴더로 저장됩니다. 메타데이터는 JSONL 형식으로 제공되며, PDF 파일은 해당 연도 폴더 아래에 저장됩니다.

```text
ICCV_Papers/
├── 2013/
│   ├── pdf/
│   │   ├── paper1.pdf
│   │   ├── paper2.pdf
│   │   └── ...
│   └── meta.jsonl
├── 2015/
│   ├── pdf/
│   └── meta.jsonl
├── 2017/
│   ├── pdf/
│   └── meta.jsonl
└── ...
```

## 구축 파이프라인

이 데이터셋은 CVF Open Access 프로시딩을 구조화된 메타데이터와 다운로드 가능한 논문 파일로 변환하는 체계적인 파이프라인을 통해 구축되었습니다.

### 1. 웹 크롤링

[CVF Open Access](https://openaccess.thecvf.com) 저장소에서 논문 목록을 수집합니다. 이 단계에서 각 ICCV 연도의 논문 상세 페이지와 원본 PDF 링크를 식별합니다.

### 2. 메타데이터 추출

논문 페이지를 파싱하여 제목, 저자 목록, PDF 링크, BibTeX 인용 레코드를 추출합니다. 추출된 정보는 연도별 JSONL 파일로 정규화됩니다.

### 3. 초록 수집

개별 논문 상세 페이지에서 초록을 가져와 해당 메타데이터 항목에 결합합니다. 덕분에 전체 PDF를 먼저 파싱하지 않고도 시맨틱 검색, 요약, 토픽 분석에 바로 활용할 수 있습니다.

### 4. URL 생성 및 PDF 접근

원본 CVF Open Access 페이지로부터 PDF 직접 다운로드 URL을 생성합니다. 각 메타데이터 레코드는 로컬 `pdf_path`와 원본 `download_url`을 모두 유지하므로 원본 PDF를 손쉽게 내려받거나 검증할 수 있습니다.

### 5. 데이터 검증

마지막 단계에서는 데이터 무결성, 필드 일관성, 파일 구성을 점검하여 모든 ICCV 연도가 동일한 구조를 따르고 프로그래밍 방식으로 안정적으로 로드될 수 있도록 보장합니다.

## 빠른 시작

기본 의존성 패키지를 설치합니다.

```bash
pip install huggingface_hub requests
```

Hugging Face에서 특정 ICCV 연도의 메타데이터를 다운로드합니다.

```python
from huggingface_hub import hf_hub_download
import json

year = "2013"
meta_path = hf_hub_download(
    repo_id="choucsan/ICCV_Papers",
    filename=f"{year}/meta.jsonl",
    repo_type="dataset",
)

papers = []
with open(meta_path, "r", encoding="utf-8") as f:
    for line in f:
        papers.append(json.loads(line))

print(f"Loaded {len(papers)} ICCV {year} papers")
```

원본 CVF Open Access URL을 사용해 논문 PDF를 다운로드합니다.

```python
import os
import requests

os.makedirs(f"iccv_{year}_pdfs", exist_ok=True)

paper = papers[0]
response = requests.get(paper["download_url"])
response.raise_for_status()

filename = os.path.basename(paper["pdf_path"])
with open(f"iccv_{year}_pdfs/{filename}", "wb") as f:
    f.write(response.content)

print(f"Downloaded: {filename}")
```

## 활용 분야

ICCV Papers는 학술 연구 워크플로와 응용 머신러닝 시스템 모두를 지원할 수 있습니다.

| 활용 분야 | ICCV Papers의 기여 |
| --- | --- |
| 문헌 조사 | ICCV 논문 전반에 걸친 대규모 탐색 및 필터링 지원 |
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

- **GitHub:** [github.com/choucisan/CVpaper](https://github.com/choucisan/CVpaper)
- **Hugging Face:** [huggingface.co/datasets/choucsan/ICCV_Papers](https://huggingface.co/datasets/choucsan/ICCV_Papers)
- **CVF Open Access:** [openaccess.thecvf.com](https://openaccess.thecvf.com)

## 인용 및 문의

ICCV Papers가 연구나 프로젝트에 도움이 되었다면 저장소 또는 데이터셋 페이지를 링크해 주시면 감사하겠습니다. 질문, 제안 또는 협업 문의는 [choucisan@gmail.com](mailto:choucisan@gmail.com)으로 연락해 주세요.
