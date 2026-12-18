---
title: "Space Lab"
description: "연구 그룹, 연구실 및 개인 연구자를 위한 모던하고 세련된 웹사이트 템플릿으로, 인터랙티브 3D 지구본, 논문 쇼케이스, 몰입형 우주 테마 디자인을 제공합니다."
pubDate: 2026-05-26
platform: "GitHub"
tags: ["웹사이트 템플릿", "연구실", "Astro", "3D 지구본", "Mapbox", "오픈소스"]
image: /assets/collections/spacelab/spacelab.png
githubUrl: "https://github.com/choucisan/SpaceLab"
exampleUrl: "https://intellisensing.github.io"
---

# Space Lab: 연구 그룹을 위한 웹사이트 템플릿

**Space Lab**은 **연구 그룹, 연구실, 기관 및 개인 연구자**를 위해 설계된 모던하고 세련된 웹사이트 템플릿입니다. 논문, 프로젝트, 블로그 글, 소식, 팀원 프로필을 종합적으로 소개할 수 있으며, Mapbox 기반의 인터랙티브 3D 지구본과 몰입감 있는 우주 테마 디자인을 함께 제공합니다.

예비 학생들에게 연구실을 알리고 싶은 연구실 책임자이든, 학술 포트폴리오를 구축하는 연구자이든, 오픈소스 프로젝트를 공유하는 팀이든 Space Lab을 통해 연구 성과를 명확하고 감각적으로 선보일 수 있습니다. Astro로 구축되어 어디에나 배포할 수 있는 완전한 정적 사이트를 생성합니다.

## Space Lab을 만든 이유

AI의 급속한 발전과 함께 매일 더 많은 연구 성과가 쏟아지고 있습니다. 동료 연구자, 학생, 협업자 및 대중에게 연구를 효과적으로 전달하는 일은 그 어느 때보다 중요해졌지만, 연구실 웹사이트를 처음부터 직접 구축하고 유지 관리하는 것은 대부분의 연구자가 감당하기 어려운 부담입니다.

Space Lab은 현대적인 연구 그룹의 핵심 요구 사항을 모두 충족하는 즉시 사용 가능하고 커스터마이징이 자유로운 템플릿으로 이 문제를 해결합니다.

- 메타데이터, 학회/저널 정보, 링크와 함께 **논문 성과 소개**
- 연구실 소식과 공지 사항을 알리는 **뉴스 게시판**
- **오픈소스 프로젝트, 데이터셋 및 리소스 공유**
- 소개글, 소셜 링크, 수상 경력이 담긴 **팀원 프로필 구성**
- 위치 정보가 태그된(geotagged) 사진이 표시되는 인터랙티브 3D 지구본으로 **방문자 참여 유도**
- 내장된 다국어 기능으로 **해외 방문자 지원**

모든 콘텐츠는 타입 안전한 Zod 스키마 기반의 Markdown으로 작성되므로 데이터베이스도, 백엔드도, 별도의 운영 부담도 필요 없습니다.

## 주요 기능

### 핵심 페이지

| 기능 | 설명 |
|---|---|
| **Home** | 위치 태그 사진 마커, 검색 및 줌 컨트롤을 갖춘 인터랙티브 3D 지구본 |
| **Publications** | 채택 논문, 프리프린트, 저널 논문을 필터링과 함께 소개 |
| **News** | 연구실 업데이트, 공지 사항 및 주요 성과 |
| **Collections** | 오픈소스 프로젝트, 데이터셋 및 리소스 |
| **Blogs** | 연구 노트, 튜토리얼 및 심층 분석 글 |
| **Our Team** | 소개글, 소셜 링크, 논문 및 수상 경력이 포함된 구성원별 프로필 |
| **FAQ** | 연구실에 관한 자주 묻는 질문 |
| **Contact** | 연락처 정보 및 관련 링크 |

### 인터랙티브 3D 지구본

| 기능 | 설명 |
|---|---|
| **위치 태그 사진 마커** | 전 세계 원하는 위치에 사진 마커 배치 |
| **멀티 이미지 캐러셀** | 한 위치에 등록된 여러 장의 사진을 스와이프로 탐색 |
| **사진 검색** | 키워드로 마커를 검색하고 해당 위치로 지구본이 부드럽게 이동 |
| **장소 검색** | 지명이나 GPS 좌표를 검색하면 지구본이 해당 위치로 이동 |
| **줌 프리셋** | 10 km / 5 km / 1 km / 100 m / 10 m 확대 단계 지원 |
| **Mapbox 기반** | 고품질 위성 이미지 및 지형 데이터 제공 |

### 디자인

| 기능 | 설명 |
|---|---|
| **우주 테마** | 반짝이는 별, 성운, 유성이 흐르는 애니메이션 별빛 캔버스 |
| **글래스모피즘 내비게이션** | 배경 블러 효과가 적용된 반투명 유리 스타일 헤더 |
| **반응형 레이아웃** | 데스크톱, 태블릿, 모바일 화면에 최적화 |
| **다크 모드** | 모든 페이지에서 눈이 편안한 읽기 환경 제공 |

### 국제화(Internationalization)

`data-en` / `data-zh` 속성을 활용한 영문/중문 이중언어 지원이 기본 내장되어 있습니다. 사이트 구조를 변경하지 않고도 추가 언어로 손쉽게 확장할 수 있습니다.

### 콘텐츠 관리

| 기능 | 설명 |
|---|---|
| **Markdown 기반** | 모든 콘텐츠를 YAML 프론트매터가 포함된 Markdown으로 작성 |
| **Astro Content Collections** | Zod 검증을 통한 타입 안전한 콘텐츠 스키마 |
| **데이터베이스 불필요** | 완전한 정적 사이트로 어디에나 손쉽게 배포 가능 |

## 프로젝트 구조

```text
SpaceLab/
├── public/
│   ├── assets/
│   │   ├── cards/          # Publication/project thumbnail images
│   │   ├── fonts/          # Custom fonts (Faire Octave)
│   │   ├── icons/          # SVG icons for social links
│   │   ├── logo/           # Space Lab logo
│   │   ├── space/          # Starfield cubemap textures
│   │   └── team/           # Team member photos
│   └── paper-sites/        # Individual paper/project pages
│       └── humanoid-vstar/ # Paper site template
├── src/
│   ├── components/         # Astro components (GlobeMap, StarsCanvas, Cards...)
│   ├── content/            # Markdown content collections
│   │   ├── blogs/          # Blog posts
│   │   ├── collections/    # Open projects/resources
│   │   ├── markers/        # Globe photo markers
│   │   ├── news/           # News articles
│   │   └── publications/   # Research publications
│   ├── data/               # Static data (team members)
│   ├── layouts/            # Base layout with header/footer
│   ├── pages/              # Route pages
│   └── styles/             # Global CSS
├── astro.config.mjs        # Astro configuration
├── package.json
└── tsconfig.json
```

## 시작하기

### 사전 요구 사항

- **Node.js** 18 이상
- **npm** 9 이상

### 빠른 시작

```bash
# Clone the repository
git clone https://github.com/choucisan/SpaceLab.git
cd SpaceLab

# Install dependencies
npm install

# Start the dev server
npm run dev
```

브라우저에서 [http://localhost:4321](http://localhost:4321)을 엽니다.

### Mapbox API 토큰 (3D 지구본용)

홈페이지의 3D 지구본은 Mapbox GL JS를 사용합니다. 이를 활성화하려면:

1. [mapbox.com](https://www.mapbox.com)에서 무료 계정을 생성합니다.
2. 액세스 토큰을 발급받습니다.
3. `src/components/GlobeMap.astro`의 `MAPBOX_TOKEN` 값을 본인의 토큰으로 교체합니다.

3D 지구본이 필요하지 않다면 이 단계를 건너뛰고 홈페이지 히어로 섹션을 원하는 디자인으로 교체하시면 됩니다.

### 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 `dist/`에 생성되며 Netlify, Vercel, GitHub Pages, Cloudflare Pages 등 어떤 정적 호스팅 서비스에도 배포할 수 있습니다.

## 커스터마이징

Space Lab은 연구실의 정체성에 맞게 손쉽게 변형할 수 있도록 설계되었습니다.

### 기본 커스터마이징

1. **에셋 교체** — `public/assets/logo/spacelab.svg`를 연구실 로고로 교체하고, 팀원 사진과 카드 썸네일을 업데이트합니다.
2. **콘텐츠 편집** — `src/content/` 내 Markdown 파일을 연구실의 논문, 소식, 프로젝트로 채웁니다.
3. **팀원 업데이트** — `src/data/team.ts`에 구성원 정보와 소셜 링크를 입력합니다.
4. **색상 테마 변경** — `src/styles/global.css`에서 우주 테마 변수를 수정합니다.

### 고급 커스터마이징

- **페이지 추가** — `src/pages/`에 새 `.astro` 파일을 만들어 커스텀 라우트를 추가합니다.
- **지구본 스타일 변경** — `src/components/GlobeMap.astro`에서 Mapbox 스타일 URL을 교체해 다른 지도 스타일을 적용합니다.
- **언어 추가** — `public/assets/js/i18n.js`의 `data-XX` 속성 시스템을 확장합니다.
- **커스텀 도메인** — 사용 중인 호스팅 서비스의 커스텀 도메인 설정을 구성합니다.

### 논문 프로젝트 페이지 템플릿

`public/paper-sites/humanoid-vstar/`에 독립 실행형 논문 프로젝트 페이지 템플릿이 포함되어 있습니다. 그림, 참고 문헌, 링크와 함께 개별 연구 프로젝트를 소개하기 위한 단일 HTML 페이지입니다. 이 폴더를 복사하고 `index.html`을 수정하여 본인만의 논문 페이지를 손쉽게 만들 수 있습니다.

## 핵심 특징

- **인터랙티브 3D 지구본:** 위치 태그 사진 마커, 멀티 이미지 캐러셀, 검색 이동 기능을 갖춘 Mapbox 기반 지구본을 제공합니다.
- **우주 테마 디자인:** 반짝이는 별, 성운, 유성이 어우러진 애니메이션 별빛 캔버스를 구현했습니다.
- **글래스모피즘 UI:** 배경 블러 효과가 적용된 반투명 내비게이션 헤더로 현대적이고 세련된 인상을 줍니다.
- **완전 정적 구조:** 데이터베이스와 백엔드 없이 한 번 빌드해 어떤 정적 호스트에도 배포할 수 있습니다.
- **Markdown 기반 관리:** 모든 콘텐츠를 YAML 프론트매터가 포함된 Markdown으로 작성하고 Zod 스키마로 타입을 검증합니다.
- **다국어 지원:** 영문/중문 국제화가 기본 내장되어 있으며 다른 언어로 쉽게 확장할 수 있습니다.
- **반응형 디자인:** 데스크톱, 태블릿, 모바일 환경 모두에 최적화된 레이아웃을 제공합니다.
- **논문 페이지 포함:** 개별 연구 프로젝트를 소개할 수 있는 독립 실행형 HTML 템플릿을 함께 제공합니다.

## 링크

- **GitHub:** [github.com/choucisan/SpaceLab](https://github.com/choucisan/SpaceLab)
- **라이브 데모:** [choucisan.github.io/collections/spacelab](https://choucisan.github.io/collections/spacelab/)
- **Astro 공식 사이트:** [astro.build](https://astro.build)
- **Mapbox:** [mapbox.com](https://www.mapbox.com)

## 문의

질문, 제안 또는 기여 관련 문의는 [choucisan@gmail.com](mailto:choucisan@gmail.com)으로 연락해 주세요.
