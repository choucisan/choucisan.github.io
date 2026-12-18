---
title: "Air Minecraft"
description: "Luanti 복셀 엔진 위에 구축된 6자유도(6-DOF) 자유 비행 드론 시뮬레이터로, 항공 로보틱스 연구·공간 지능·강화학습을 위해 Minecraft 스타일의 세계를 재해석합니다."
pubDate: 2026-05-25
platform: "GitHub"
tags: ["시뮬레이션", "공간 지능", "Minecraft", "드론", "강화학습", "UAV"]
image: /assets/collections/airminecraft/Minecraft.jpeg
githubUrl: "https://github.com/choucisan/AirMinecraft"
bilibiliUrl: "https://www.bilibili.com/video/BV1Z6Gs6NEyH/?vd_source=5d23cf5cb25f82b0c4c15e1666a63f46"
---

# Air Minecraft: 복셀 세계에서의 드론 비행

**Air Minecraft**는 **[Luanti](https://www.luanti.org/)** 복셀 게임 엔진(구 Minetest) 위에 구축된 오픈소스 6자유도(6-DOF) 자유 비행 드론 시뮬레이터입니다. 항공 로보틱스 연구를 위해 Minecraft 스타일의 블록 세계를 재해석하여, 완전한 요(yaw)/피치(pitch)/롤(roll) 제어, 멀티뷰 카메라, 내비게이션 시스템, 그리고 시각 강화학습을 위한 기반을 제공합니다.

AirSim처럼 대규모로 사전 제작된 시뮬레이션 환경에 의존하는 대신, Air Minecraft는 블록 기반 복셀 세계가 지닌 무한한 창의적 유연성을 활용합니다. 사용자는 원하는 어떤 환경이든 직접 만들고 수정하고 공유한 뒤, 사실적인 드론 모델로 그 안을 비행할 수 있습니다.

![비행 예시](/assets/collections/airminecraft/flight_example.png)

## Air Minecraft를 만든 이유

**공간 지능(Spatial Intelligence)**과 **체화 AI(Embodied AI)**가 빠르게 발전하면서 World-Action Models(WAM) 및 Vision-Language-Action(VLA) 모델이 큰 주목을 받고 있습니다. UAV 분야에서는 연구자들이 시뮬레이션을 위해 흔히 **AirSim**에 의존하지만, AirSim의 사전 제작된 대규모 환경은 창의적 유연성이 제한적이며 상당한 연산 자원을 요구합니다.

Minecraft의 블록 기반 세계는 매력적인 대안을 제공합니다.

- **무한한 창의적 가능성** — 사용자가 어떤 환경이든 자유롭게 구축, 수정, 공유할 수 있습니다.
- **경량성과 접근성** — 일반 소비자용 하드웨어에서도 효율적으로 실행됩니다.
- **풍부한 커뮤니티 콘텐츠** — ContentDB를 통해 수천 개의 사전 제작 월드와 구조물을 활용할 수 있습니다.
- **프로그래밍 가능한 상호작용** — Lua 스크립팅과 유연한 모드(mod) API를 지원합니다.

Air Minecraft는 Minecraft AI 연구 커뮤니티와 Luanti 생태계를 연결하여 오픈소스 복셀 플랫폼에 더 많은 관심과 기여를 이끌어내는 동시에, 항공 로보틱스 연구를 위한 실용적인 도구를 제공합니다.

## 주요 기능

### 드론 모드(Drone Mode)

전용 6-DOF 자유 비행 드론 경험을 제공합니다.

| 기능 | 설명 |
|---|---|
| **6-DOF 비행** | 부드러운 보간(interpolation)이 적용된 완전한 요 / 피치 / 롤 제어 |
| **5개 카메라 뷰** | 전방, 후방, 좌측, 우측, 하방 — 모두 1인칭 시점 지원 |
| **1인칭 / 3인칭 전환** | 몰입형 1인칭 시점과 드론 모델이 보이는 3인칭 시점 간 전환 |
| **3D 드론 모델** | 텍스처 렌더링이 적용된 사실적인 드론 OBJ 모델 |
| **내비게이션 시스템** | 미니맵에 경유지(waypoint) 목표 설정 및 HUD에서 거리와 방향 확인 |
| **대형 지도 오버레이** | 확장된 지도 화면에서 클릭 한 번으로 경로 지정 |
| **HUD 패널** | 실시간 텔레메트리: 고도, 속도, 위치, 요/피치/롤, 목표까지 거리 |

### 일반 모드(Normal Mode)

기존 Luanti 게임플레이가 온전히 유지됩니다. 플레이어는 표준 인간 캐릭터 모델로 세계를 생성, 건축, 채굴, 제작하고 탐험할 수 있습니다. 일반 모드에서 만든 월드와 구조물은 공유할 수 있으며 드론 모드의 비행 환경으로 그대로 활용할 수 있습니다.

### ContentDB 연동

Air Minecraft는 [ContentDB](https://content.luanti.org)와 호환되므로 커뮤니티가 제작한 수천 개의 게임, 모드, 텍스처 팩, 사전 제작 월드에 접근할 수 있습니다.

## 조작법

### 드론 모드

| 키 | 동작 |
|---|---|
| **W A S D** | 전진 / 좌측 / 후진 / 우측 이동 |
| **Space** | 상승 |
| **Shift** | 하강 |
| **Mouse** | 시점 이동 / 요 및 피치 조작 |
| **C** | 5개 카메라 뷰 전환 (전방 → 후방 → 좌측 → 우측 → 하방) |
| **T** | 1인칭 / 3인칭 전환 |
| **R / F** | 좌측 / 우측 롤(Roll) |
| **H** | HUD 패널 표시/숨기기 |
| **+ / -** | 지도 확대 / 축소 |
| **Esc** | 일시정지 메뉴 (내비게이션 목표 지정, 설정 등) |

### 일반 모드

| 키 | 동작 |
|---|---|
| **W A S D** | 이동 |
| **Space** | 점프 |
| **Shift** | 웅크리기 |
| **Mouse** | 주변 둘러보기 |
| **Left Click** | 파기 / 공격 |
| **Right Click** | 배치 / 사용 |
| **I** | 인벤토리 |
| **C** | 카메라 전환 (1인칭 / 3인칭 / 3인칭 전면) |
| **Esc** | 일시정지 메뉴 |

## 프로젝트 구조

```text
AirMinecraft/
├── bin/                   # Compiled binary
├── build/                 # Build directory and macOS app bundle
│   └── macos/luanti.app/  # macOS application
├── src/                   # C++ source code
│   ├── client/            # Client-side: rendering, camera, HUD, CAO
│   │   ├── drone_hud.cpp  # Drone HUD overlay (telemetry, minimap, navigation)
│   │   ├── camera.cpp     # Camera modes, drone views, third-person offset
│   │   └── content_cao.cpp # Player model, 6DOF rotation, visual override
│   └── server/            # Server-side logic
├── games/devtest/         # Development Test game with drone mod
│   └── mods/g_drone_model/ # Drone 3D model and 6DOF rotation mod
├── builtin/mainmenu/      # Main menu UI (Lua)
│   └── tab_drone.lua      # Drone Mode tab
├── doc/                   # Documentation
├── script/                # Utility scripts
└── textures/              # Game textures and drone assets
```

## 시작하기

### macOS

```bash
# Clone the repository
git clone https://github.com/choucisan/AirMinecraft.git
cd AirMinecraft

# Install dependencies via Homebrew
brew install cmake freetype gettext gmp hiredis jpeg-turbo jsoncpp leveldb libogg libpng libvorbis luajit zstd sdl2 curl

# Build
mkdir build && cd build
cmake .. -DCMAKE_BUILD_TYPE=Release
make -j$(sysctl -n hw.ncpu)
```

컴파일된 바이너리는 `bin/luanti`에 생성됩니다. 다음 명령어로 실행할 수 있습니다.

```bash
./bin/luanti
# Or open the macOS app bundle
open ./build/macos/luanti.app
```

### Docker (모든 플랫폼)

```bash
# Build the development image
docker buildx build --target dev -t airminecraft-dev:0 .

# Run with source mounted
docker run -it \
  --mount type=bind,source="$(pwd)",target=/AirMinecraft \
  airminecraft-dev:0
```

### 드론 비행 시작하기

1. 애플리케이션을 실행합니다.
2. 메인 메뉴에서 **Drone Mode** 탭을 선택합니다.
3. 목록에서 월드를 선택하거나 새 월드를 생성합니다.
4. **Start Drone Flight**를 클릭합니다.
5. 이제 6-DOF 드론 모드에 진입했습니다. **T**로 3인칭 시점 전환, **H**로 HUD 표시, **N**으로 내비게이션 지도를 열 수 있습니다.

## 로드맵

### 1단계 (현재)
- [x] 6-DOF 자유 비행 드론 모드
- [x] 5방향 카메라 및 1인칭/3인칭 전환
- [x] 3D 드론 모델 렌더링
- [x] 텔레메트리, 미니맵, 내비게이션이 포함된 HUD
- [x] ContentDB 호환성

### 2단계 — 폐루프(Closed-Loop) 학습 및 평가

**시각 강화학습 환경(Visual RL Environment)**
- [ ] 1인칭 카메라 관측 기반의 GRPO 스타일 시각 강화학습 인터페이스
- [ ] 공유 및 경쟁 목표를 갖춘 멀티 에이전트 드론 학습
- [ ] 구성 가능한 관측 공간 (멀티뷰 카메라, 깊이 정보, 텔레메트리, 레이캐스팅)
- [ ] 조합 가능한 태스크 정의를 지원하는 유연한 보상 함수 API
- [ ] 대규모 학습을 위한 헤드리스(Headless) 가속 시뮬레이션 모드
- [ ] 최신 강화학습 프레임워크 연동 (Stable-Baselines3, RLlib 등)

**VLA / WAM 폐루프 학습 및 평가**
- [ ] 시각 관측, 언어 지시, 환경 피드백을 결합한 VLA(Vision-Language-Action) 폐루프 학습
- [ ] 학습 가능한 세계 동역학 및 모델 기반 플래닝을 위한 WAM(World-Action Model) 통합
- [ ] 표준화된 벤치마크 태스크 및 평가 지표 (내비게이션, 탐색, 객체 추적, 지시 수행)
- [ ] 실시간 환경 상호작용 기반 온라인 롤아웃 수집
- [ ] 멀티 에이전트 협동 및 통신 시나리오
- [ ] 다양한 학습 시나리오를 위한 절차적 환경 생성
- [ ] GPU 클러스터 전반의 분산 다중 인스턴스 학습
- [ ] Hugging Face 기반 사전 학습 모델 주(Model Zoo) 및 벤치마크 리더보드

## 핵심 특징

- **6-DOF 자유 비행:** 사실적인 드론 거동을 위해 부드러운 보간이 적용된 완전한 요·피치·롤 제어를 제공합니다.
- **멀티뷰 카메라 시스템:** 포괄적인 시각 관측을 위해 5방향 카메라와 1인칭/3인칭 전환을 지원합니다.
- **내장 내비게이션:** 미니맵 기반 경유지 목표 지정과 실시간 거리·방향 텔레메트리를 제공합니다.
- **복셀 세계의 유연성:** 다양한 학습 시나리오에 활용할 수 있는 무한한 절차적 생성 및 사용자 제작 환경을 지원합니다.
- **경량성과 접근성:** 무거운 기존 시뮬레이션 플랫폼과 달리 일반 소비자용 하드웨어에서도 효율적으로 동작합니다.
- **오픈소스 기반:** Luanti(LGPL v2.1+)를 바탕으로 완전한 소스 접근권과 유연한 모딩 API를 제공합니다.
- **ContentDB 생태계:** 커뮤니티가 제작한 수천 개의 게임, 모드, 월드와 호환됩니다.
- **강화학습 친화적 아키텍처:** 시각 강화학습 및 멀티 에이전트 학습으로 확장할 수 있는 명확한 경로를 염두에 두고 설계되었습니다.

## 링크

- **GitHub:** [github.com/choucisan/AirMinecraft](https://github.com/choucisan/AirMinecraft)
- **Luanti 엔진:** [github.com/luanti-org/luanti](https://github.com/luanti-org/luanti)
- **ContentDB:** [content.luanti.org](https://content.luanti.org)

## 라이선스 및 문의

Air Minecraft는 기반 엔진인 Luanti와 동일하게 **GNU LGPL v2.1 이상** 라이선스로 배포됩니다.

질문, 협업 또는 기여 관련 문의는 [choucisan@gmail.com](mailto:choucisan@gmail.com)으로 연락해 주세요.
