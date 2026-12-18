---
title: "Air Minecraft"
description: "基于 Luanti 体素引擎构建的 6 自由度自由飞行无人机仿真器，面向空中机器人研究、空间智能与强化学习重塑 Minecraft 风格世界。"
pubDate: 2026-05-25
platform: "GitHub"
tags: ["仿真环境", "空间智能", "Minecraft", "无人机", "强化学习", "UAV"]
image: /assets/collections/airminecraft/Minecraft.jpeg
githubUrl: "https://github.com/choucisan/AirMinecraft"
bilibiliUrl: "https://www.bilibili.com/video/BV1Z6Gs6NEyH/?vd_source=5d23cf5cb25f82b0c4c15e1666a63f46"
---

# Air Minecraft：体素世界中的无人机飞行仿真

**Air Minecraft** 是一款基于 **[Luanti](https://www.luanti.org/)** 体素游戏引擎（原 Minetest）构建的开源 6 自由度（6-DOF）自由飞行无人机仿真器。它面向空中机器人研究重新构想了 Minecraft 风格的方块世界，提供完整的偏航/俯仰/横滚控制、多视角相机、导航系统，以及面向视觉强化学习的底层基础。

相比 AirSim 等依赖大型预构建场景的仿真平台，Air Minecraft 充分发挥了方块体素世界无限的创作自由度——用户可以搭建、修改并分享任意环境，再操控逼真的无人机模型在其中自由穿行。

![飞行示例](/assets/collections/airminecraft/flight_example.png)

## 为什么构建 Air Minecraft

随着**空间智能（Spatial Intelligence）**与**具身智能（Embodied AI）**的快速发展，世界—动作模型（WAM）与视觉—语言—动作模型（VLA）正受到广泛关注。在无人机（UAV）领域，研究者通常依赖 **AirSim** 进行仿真，但 AirSim 的大型预构建场景定制灵活性有限，且对计算资源要求较高。

Minecraft 风格的方块世界提供了一种极具吸引力的替代方案：

- **无限的创作可能**——用户可以自由搭建、修改并分享任意环境；
- **轻量且易上手**——在消费级硬件上也能流畅运行；
- **丰富的社区生态**——借助 ContentDB 即可获取数以千计的现成世界与建筑；
- **可编程交互能力**——支持 Lua 脚本与灵活的 Mod 扩展接口。

Air Minecraft 连接了 Minecraft AI 研究社区与 Luanti 生态，既为开源体素平台带来更多关注与贡献，也为空间智能与空中机器人研究提供了趁手的实验工具。

## 核心特性

### 无人机模式（Drone Mode）

专为无人机打造的 6 自由度自由飞行体验：

| 功能 | 说明 |
|---|---|
| **6 自由度飞行** | 完整的偏航（Yaw）/ 俯仰（Pitch）/ 横滚（Roll）控制与平滑插值 |
| **5 个相机视角** | 前、后、左、右、下五个方向，均支持第一人称画面 |
| **第一 / 第三人称切换** | 在沉浸式第一人称与可见机身模型的第三人称视角间自由切换 |
| **3D 无人机模型** | 带纹理渲染的逼真 OBJ 三维无人机模型 |
| **导航系统** | 在小地图上设定航点目标，并在 HUD 中实时显示距离与方位 |
| **大地图叠加层** | 支持展开大地图并点击设置导航目标 |
| **HUD 遥测面板** | 实时显示高度、速度、坐标、偏航/俯仰/横滚角与导航距离 |

### 普通模式（Normal Mode）

完整保留 Luanti 原版玩法。玩家可以使用标准人物角色创建、建造、挖掘、合成并探索世界；在普通模式下搭建的世界与建筑可以直接分享，并作为无人机模式的飞行仿真环境。

### ContentDB 生态兼容

Air Minecraft 兼容 [ContentDB](https://content.luanti.org)，可直接访问数千个社区打造的游戏模式、Mod、材质包与预构建地图。

## 按键操作

### 无人机模式

| 按键 | 功能 |
|---|---|
| **W A S D** | 前进 / 左移 / 后退 / 右移 |
| **Space** | 上升 |
| **Shift** | 下降 |
| **鼠标** | 调整视角 / 偏航与俯仰 |
| **C** | 循环切换 5 个相机视角（前 → 后 → 左 → 右 → 下） |
| **T** | 切换第一 / 第三人称视角 |
| **R / F** | 向左 / 向右横滚 |
| **H** | 显示 / 隐藏 HUD 面板 |
| **+ / -** | 地图放大 / 缩小 |
| **Esc** | 暂停菜单（设置导航目标、系统设置等） |

### 普通模式

| 按键 | 功能 |
|---|---|
| **W A S D** | 移动 |
| **Space** | 跳跃 |
| **Shift** | 潜行 |
| **鼠标** | 环顾四周 |
| **鼠标左键** | 挖掘 / 攻击 |
| **鼠标右键** | 放置 / 使用 |
| **I** | 打开背包 |
| **C** | 循环切换视角（第一人称 / 第三人称 / 第三人称前置） |
| **Esc** | 暂停菜单 |

## 项目结构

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

## 快速开始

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

编译后的可执行文件位于 `bin/luanti`，可通过以下方式启动：

```bash
./bin/luanti
# Or open the macOS app bundle
open ./build/macos/luanti.app
```

### Docker（全平台）

```bash
# Build the development image
docker buildx build --target dev -t airminecraft-dev:0 .

# Run with source mounted
docker run -it \
  --mount type=bind,source="$(pwd)",target=/AirMinecraft \
  airminecraft-dev:0
```

### 开启一次无人机飞行

1. 启动应用程序
2. 在主菜单中选择 **Drone Mode** 标签页
3. 从列表中选择一个世界（或新建一个世界）
4. 点击 **Start Drone Flight**
5. 即可进入 6 自由度无人机模式——按 **T** 切换第三人称视角，按 **H** 开关 HUD，按 **N** 打开导航地图

## 发展路线图

### 第一阶段（当前已完成）
- [x] 6 自由度自由飞行无人机模式
- [x] 5 方向相机视角与第一/第三人称切换
- [x] 3D 无人机模型渲染
- [x] 集成遥测数据、小地图与导航的 HUD 面板
- [x] 兼容 ContentDB 社区资源库

### 第二阶段——闭环训练与评测

**视觉强化学习环境**
- [ ] 支持第一人称相机观测的 GRPO 风格视觉强化学习接口
- [ ] 面向协同与对抗目标的多智能体无人机训练
- [ ] 可配置的观测空间（多视角相机、深度图、遥测数据、射线检测）
- [ ] 支持组合式任务定义的灵活奖励函数 API
- [ ] 面向大规模训练的无头（Headless）加速仿真模式
- [ ] 集成主流强化学习框架（Stable-Baselines3、RLlib 等）

**VLA / WAM 闭环训练与评测**
- [ ] 结合视觉观测、语言指令与环境反馈的 VLA（视觉—语言—动作）闭环训练
- [ ] 集成 WAM（世界—动作模型），支持可学习世界动力学与基于模型的规划
- [ ] 标准化基准任务与评测指标（导航、探索、目标跟踪、指令遵循）
- [ ] 支持实时环境交互的在线轨迹采样（Online Rollout）
- [ ] 多智能体协同与通信场景
- [ ] 面向多样化训练场景的程序化环境生成
- [ ] 跨 GPU 集群的分布式多实例训练
- [ ] 在 Hugging Face 上发布预训练模型库与基准排行榜

## 项目亮点

- **6 自由度自由飞行**：支持完整的偏航、俯仰与横滚控制及平滑插值，还原真实的无人机机动特性
- **多视角相机系统**：五个方向相机配合第一/第三人称切换，提供全面的视觉观测视角
- **内置导航系统**：基于小地图的航点目标设定，配合实时距离与方向遥测反馈
- **体素世界的高灵活性**：支持无限的程序化生成与用户自建场景，适配多样化训练任务
- **轻量易部署**：在消费级硬件上即可高效运行，告别沉重的仿真基础设施门槛
- **开源可控**：基于 Luanti（LGPL v2.1+）构建，源码完全开放且提供灵活的 Mod 接口
- **ContentDB 生态**：无缝复用数千个社区游戏、Mod 与地图世界
- **面向强化学习的架构**：从设计之初便为视觉强化学习与多智能体训练预留清晰演进路径

## 相关链接

- **GitHub：** [github.com/choucisan/AirMinecraft](https://github.com/choucisan/AirMinecraft)
- **Luanti 引擎：** [github.com/luanti-org/luanti](https://github.com/luanti-org/luanti)
- **ContentDB：** [content.luanti.org](https://content.luanti.org)

## 开源协议与联系方式

Air Minecraft 采用 **GNU LGPL v2.1 或更高版本** 协议开源，与其所基于的 Luanti 引擎保持一致。

如有疑问、合作意向或贡献建议，欢迎联系 [choucisan@gmail.com](mailto:choucisan@gmail.com)。
