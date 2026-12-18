---
title: "OneThree arXiv Template"
description: "arXiv 스타일 논문, 기술 보고서, 프로젝트 원고를 위한 재사용 가능한 LaTeX 템플릿으로, 커스텀 타이틀 블록, 저자 표기, 리소스 링크, 티저 이미지, 참고 문헌 및 부록 지원을 제공합니다."
pubDate: 2026-06-30
platform: "GitHub"
tags: ["LaTeX 템플릿", "arXiv", "연구 논문", "기술 보고서", "학술 글쓰기", "오픈소스"]
image: /assets/collections/arxiv_template/arXiv.jpeg
githubUrl: "https://github.com/choucisan/arXiv-Template"
---

# OneThree arXiv Template: 연구 논문을 위한 깔끔한 LaTeX 템플릿

**OneThree arXiv Template**은 **arXiv 스타일 논문, 기술 보고서, 프로젝트 원고, 연구 초안**을 위해 설계된 재사용 가능한 LaTeX 템플릿입니다. 커스텀 타이틀 블록, 저자 및 소속 서식, 리소스 링크, 첫 페이지 티저 이미지, 섹션 플레이스홀더, 참고 문헌 설정, 부록 지원까지 갖춘 세련된 논문 레이아웃을 제공합니다.

이 템플릿은 LaTeX 구조를 처음부터 다시 구축하지 않고도 명확하고 현대적인 원고를 빠르게 준비하려는 연구자, 학생, 프로젝트 팀을 위해 만들어졌습니다. 핵심 집필 워크플로는 가볍게 유지됩니다. `paper.tex`를 편집하고, 플레이스홀더 이미지를 교체하며, 섹션 파일을 업데이트한 뒤 컴파일하면 됩니다.

## 이 템플릿을 만든 이유

연구 프로젝트는 단순한 텍스트 원고 이상의 요소를 필요로 하는 경우가 많습니다. 현대적인 프리프린트나 기술 보고서에는 보통 프로젝트 페이지 링크, 코드 링크, 데이터셋 링크, 인상적인 첫 페이지 그림, 읽기 쉬운 섹션 구조, 그리고 추가 실험이나 구현 세부 사항을 담을 부록이 함께 포함됩니다.

OneThree arXiv Template은 이러한 구성 요소를 간결하고 재사용 가능한 형태로 제공합니다.

- arXiv 스타일 원고와 보고서에 바로 사용할 수 있는 **논문용 LaTeX 구조**
- 제목, 헤더, 폰트, 캡션, 색상, 초록 스타일을 담은 **커스텀 문서 클래스**
- 다저자 논문을 지원하는 **저자 및 소속 서식**
- 프로젝트 페이지, GitHub, Hugging Face 등의 자료를 연결하는 **리소스 링크 블록**
- 프로젝트의 시각적 요약을 위한 **첫 페이지 티저 그림**
- 협업과 버전 관리를 쉽게 만들어 주는 **섹션별 분리 편집 구조**
- 완성도 높은 연구 보고서 작성을 위한 **참고 문헌 및 부록 지원**

구조는 의도적으로 단순하게 설계되었습니다. 플레이스홀더를 본인의 콘텐츠로 교체하고 파일 구조를 유지한 채 컴파일하기만 하면 됩니다.

## 주요 기능

### 논문 레이아웃

| 기능 | 설명 |
|---|---|
| **커스텀 타이틀 블록** | 프로젝트형 연구 논문에 어울리는 세련된 첫 페이지 제목 영역 |
| **저자 서식** | 다수의 저자와 소속 번호(인덱스) 표기 지원 |
| **소속 블록** | 학술 원고에 적합한 깔끔한 기관 표기 |
| **초록 박스** | 커스텀 클래스를 통해 정의된 전용 초록 영역 |
| **리소스 링크** | 프로젝트, GitHub, Hugging Face 등의 링크를 정리하는 간결한 블록 |
| **헤더 로고** | `onethree.cls`를 통한 좌측 상단 로고 지원 |

### 집필 구조

| 기능 | 설명 |
|---|---|
| **섹션 파일 분리** | 편집 편의성을 위해 논문 섹션을 `sections/` 아래에 분리 저장 |
| **티저 이미지** | `pngs/image.png` 경로의 첫 페이지 그림 플레이스홀더 |
| **플레이스홀더 그림** | 방법론, 데이터, 학습, 추론, 실험용 섹션 이미지 플레이스홀더 |
| **참고 문헌 설정** | 표준 BibTeX 명령어와 함께 `main.bib` 사용 |
| **부록 지원** | 보충 자료를 위한 부록 파일 기본 포함 |

### 빌드 워크플로

| 기능 | 설명 |
|---|---|
| **latexmk 빌드** | `latexmk` 명령어 한 줄로 간편하게 컴파일 |
| **PDF 출력** | `paper.pdf` 파일 생성 |
| **가벼운 의존성** | 별도의 웹 빌드 시스템 없이 표준 LaTeX 환경만으로 동작 |
| **버전 관리 친화적** | 본문이 작은 `.tex` 파일 단위로 깔끔하게 분리됨 |

## 프로젝트 구조

```text
arXiv-Template/
├── paper.tex                 # Main entry point
├── onethree.cls              # Custom document class
├── main.bib                  # Bibliography entries
├── sections/
│   ├── introduction.tex
│   ├── modeldesign.tex
│   ├── data.tex
│   ├── modeltraining.tex
│   ├── inference.tex
│   ├── experiments.tex
│   ├── application.tex
│   ├── conclusion.tex
│   └── appendix.tex
├── assets/
│   ├── onethree_logo.jpeg
│   ├── arXiv.jpeg
│   └── ...                   # Fonts, icons, bibliography style, and assets
└── pngs/
    ├── image.png             # First-page teaser image
    ├── image1.png
    ├── image2.png
    ├── image3.png
    └── image4.png
```

## 시작하기

### 사전 요구 사항

- 정상 동작하는 LaTeX 배포판
- `latexmk`

### 논문 빌드

다음 명령어로 원고를 컴파일합니다.

```bash
latexmk -pdf -interaction=nonstopmode -halt-on-error paper.tex
```

생성되는 PDF 파일은 다음과 같습니다.

```text
paper.pdf
```

## 논문 편집하기

프로젝트별 주요 메타데이터는 대부분 `paper.tex`에서 수정합니다.

### 제목, 저자 및 소속

```tex
\title{Paper Title: Concise Subtitle Describing the Main Contribution}

\author[1]{First Author}
\author[1,2]{Second Author}
\author[2]{Third Author}

\affiliation[1]{Institution One}
\affiliation[2]{Institution Two}
```

### 초록

`paper.tex`의 초록 블록을 수정합니다.

```tex
\abstract{
...
}
```

### 리소스 링크

기본 리소스 링크는 플레이스홀더로 설정되어 있습니다.

| 리소스 | 플레이스홀더 |
|---|---|
| Project | `https://choucisan.github.io` |
| GitHub | `https://github.com/choucisan` |
| Hugging Face | `https://huggingface.co/choucsan` |

`paper.tex` 내부의 `\checkdata[Resources]` 블록에서 원하는 주소로 교체하세요.

## 이미지 및 그림

첫 페이지 티저 이미지는 다음 경로에 있습니다.

```text
pngs/image.png
```

기본 섹션 플레이스홀더 이미지는 다음과 같습니다.

```text
pngs/image1.png
pngs/image2.png
pngs/image3.png
pngs/image4.png
```

파일 이름을 그대로 유지한 채 이미지를 덮어쓰거나, `paper.tex` 및 `sections/` 아래 파일들의 `\includegraphics` 경로를 직접 수정할 수 있습니다.

기본적으로 이미지는 너비 기준으로 삽입됩니다.

```tex
\includegraphics[width=0.98\linewidth]{pngs/image.png}
```

이 방식은 원본 종횡비를 유지하며 그림을 손쉽게 교체할 수 있게 해 줍니다.

## 커스터마이징

### 로고 교체

좌측 상단 헤더 로고는 다음 경로에 있습니다.

```text
assets/onethree_logo.jpeg
```

로고를 교체하려면 `assets/` 디렉터리에 새 로고를 넣고 `onethree.cls`의 `firststyle` 헤더를 수정하세요.

```tex
\includegraphics[width=40mm]{assets/your-logo.pdf}
```

로고의 종횡비가 다른 경우 너비 값을 적절히 조정하세요.

### 섹션 편집

템플릿에는 다음 섹션 파일들이 포함되어 있습니다.

| 파일 | 용도 |
|---|---|
| `sections/introduction.tex` | 서론 및 연구 동기 |
| `sections/modeldesign.tex` | 방법론 또는 시스템 설계 |
| `sections/data.tex` | 데이터셋 또는 데이터 구축 과정 |
| `sections/modeltraining.tex` | 학습 설정 |
| `sections/inference.tex` | 추론 또는 배포 세부 사항 |
| `sections/experiments.tex` | 실험 및 평가 |
| `sections/application.tex` | 응용 및 활용 사례 |
| `sections/conclusion.tex` | 결론 |
| `sections/appendix.tex` | 보충 자료 |

필요에 따라 `paper.tex`에서 이 파일들을 수정, 이름 변경, 제거하거나 순서를 바꿀 수 있습니다.

### 참고 문헌

`main.bib`에 참고 문헌을 추가하고 표준 BibTeX 명령어로 인용합니다.

```tex
\cite{sample_reference}
```

템플릿은 다음 스타일과 참고 문헌 파일을 사용합니다.

```tex
\bibliographystyle{plainnat}
\bibliography{main}
```

## 핵심 특징

- **재사용 가능한 LaTeX 템플릿:** arXiv 논문, 기술 보고서, 프로젝트 원고, 연구 초안에 폭넓게 활용할 수 있습니다.
- **완성도 높은 첫 페이지:** 커스텀 타이틀, 저자 블록, 초록 스타일링, 리소스 링크, 티저 그림을 기본 제공합니다.
- **섹션 기반 집필:** 긴 논문도 손쉽게 편집, 검토, 유지 관리할 수 있습니다.
- **커스텀 클래스 파일:** `onethree.cls`가 레이아웃, 폰트, 색상, 캡션, 타이틀 블록, 헤더, 부록 스타일을 한곳에서 관리합니다.
- **그림 플레이스홀더:** 기본 티저 및 섹션 이미지 덕분에 완성된 형태의 원고 프로토타입을 빠르게 구성할 수 있습니다.
- **참고 문헌 즉시 사용 가능:** `main.bib`와 `plainnat`가 템플릿에 미리 연결되어 있습니다.
- **오픈소스:** 연구 팀과 개인 저자 모두가 실용적인 출발점으로 활용할 수 있도록 설계되었습니다.

## 참고 사항

이 템플릿은 의도적으로 플레이스홀더 텍스트와 이미지를 가볍게 유지하고 있습니다. 제출하거나 공개하기 전에 모든 플레이스홀더 콘텐츠를 반드시 교체하세요.

헤더가 기존 로고와 첫 페이지 여백 스타일을 유지하고 있어 LaTeX가 `fancyhdr` `headheight` 경고를 출력할 수 있습니다. 이 경고는 PDF 생성에 영향을 주지 않습니다.

## 링크

- **GitHub:** [github.com/choucisan/arXiv-Template](https://github.com/choucisan/arXiv-Template)
- **arXiv:** [arxiv.org](https://arxiv.org)
- **템플릿 레퍼런스:** ByteDance Seed

## 감사의 말

템플릿 레퍼런스: ByteDance Seed.

이미지 출처: [Unsplash](https://unsplash.com).
