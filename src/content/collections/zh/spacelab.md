---
title: "Space Lab"
description: "面向科研课题组、实验室与独立研究者的现代高质感网站模板，内置交互式 3D 地球、学术论文展示以及沉浸式宇宙星空主题设计。"
pubDate: 2026-05-26
platform: "GitHub"
tags: ["网站模板", "科研实验室", "Astro", "3D 地球", "Mapbox", "开源"]
image: /assets/collections/spacelab/spacelab.png
githubUrl: "https://github.com/choucisan/SpaceLab"
exampleUrl: "https://intellisensing.github.io"
---

# Space Lab：面向科研课题组的现代网站模板

**Space Lab** 是一款专为**科研课题组、实验室、学术机构与独立研究者**打造的现代高质感网站模板。它提供涵盖论文成果、开源项目、技术博客、动态新闻与团队风采的完整展示体系，并融入沉浸式宇宙星空美学以及由 Mapbox 驱动的交互式 3D 地球。

无论你是希望吸引优秀学生的实验室负责人、正在构建个人学术名片的研究者，还是乐于分享开源成果的科研团队，Space Lab 都能帮你以清晰而富有个性的方式呈现研究工作。项目基于 Astro 构建，可编译为纯静态站点并一键部署到任意托管平台。

## 为什么构建 Space Lab

随着人工智能与前沿科技的飞速发展，每天都有海量研究成果涌现。向同行、学生、合作者与公众清晰地展示科研工作变得前所未有的重要——但从零搭建并长期维护一个实验室网站，往往会分散研究者宝贵的精力。

Space Lab 提供了一套开箱即用、高度可定制的网站模板，精准覆盖现代科研团队的核心展示需求：

- **展示学术论文**，支持元数据、发表会议/期刊与外链管理；
- **发布新闻动态**与实验室重要进展；
- **分享开源项目、数据集与工具资源**；
- **展示团队成员**的个人简介、社交链接与所获荣誉；
- **借助交互式 3D 地球吸引访客**，在地图上呈现带有地理坐标的团队影像；
- **原生支持国际化受众**，内置中英双语切换能力。

所有内容均以 Markdown 编写并由类型安全的 Zod Schema 校验——无需数据库、无需后端服务，零运维负担。

## 核心特性

### 核心页面模块

| 模块 | 说明 |
|---|---|
| **首页（Home）** | 交互式 3D 地球，支持地理标记照片、搜索定位与缩放控制 |
| **论文（Publications）** | 展示录用论文、预印本与期刊文章，支持按条件筛选 |
| **动态（News）** | 实验室新闻、公告通知与最新成果 |
| **开源合集（Collections）** | 集中呈现开源项目、数据集与研究资源 |
| **博客（Blogs）** | 研究笔记、技术教程与深度思考 |
| **团队（Our Team）** | 成员独立档案，包含简介、社交链接、代表作与荣誉 |
| **常见问题（FAQ）** | 解答访客与申请者关心的实验室常见问题 |
| **联系我们（Contact）** | 联系方式与相关外部链接 |

### 交互式 3D 地球

| 特性 | 说明 |
|---|---|
| **地理坐标照片标记** | 在全球任意地点标注并展示团队照片 |
| **多图轮播浏览** | 每个地理标记支持左右切换多张照片 |
| **照片关键词搜索** | 按关键词检索标记并平滑飞跃地球至目标位置 |
| **地名与坐标检索** | 搜索任意地名或 GPS 坐标，地球自动飞行定位 |
| **多级缩放预设** | 内置 10 km / 5 km / 1 km / 100 m / 10 m 快捷缩放层级 |
| **Mapbox 引擎驱动** | 提供高清晰度卫星影像与三维地形渲染 |

### 视觉设计

| 特性 | 说明 |
|---|---|
| **深空宇宙主题** | 动态星空画布，呈现闪烁星辰、星云与划过天际的流星 |
| **毛玻璃导航栏** | 支持背景模糊（Backdrop Blur）的磨砂玻璃顶栏 |
| **全端响应式布局** | 针对桌面端、平板与移动端深度优化 |
| **暗色模式** | 全站统一舒适的深色阅读体验 |

### 国际化多语言支持

内置中英双语切换机制（基于 `data-en` / `data-zh` 属性），无需重构页面结构即可轻松扩展至更多语种。

### 内容管理

| 特性 | 说明 |
|---|---|
| **Markdown 驱动** | 全部内容均以 Markdown 配合 YAML Frontmatter 编写 |
| **Astro Content Collections** | 基于 Zod 校验的类型安全内容集合架构 |
| **零数据库依赖** | 纯静态站点构建，可部署至任意静态托管平台 |

## 项目结构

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

## 快速开始

### 环境准备

- **Node.js** 18+
- **npm** 9+

### 本地启动

```bash
# Clone the repository
git clone https://github.com/choucisan/SpaceLab.git
cd SpaceLab

# Install dependencies
npm install

# Start the dev server
npm run dev
```

在浏览器中打开 [http://localhost:4321](http://localhost:4321) 即可预览。

### 配置 Mapbox API Token（用于 3D 地球）

首页的 3D 地球基于 Mapbox GL JS 构建。启用步骤如下：

1. 前往 [mapbox.com](https://www.mapbox.com) 注册免费账号
2. 获取你的 Access Token
3. 替换 `src/components/GlobeMap.astro` 中的 `MAPBOX_TOKEN`

如果你不需要 3D 地球，也可以跳过此步骤——直接将首页主视觉区域替换为自定义设计即可。

### 生产构建

```bash
npm run build
```

构建产物输出至 `dist/` 目录，可直接部署至任意静态托管服务（Netlify、Vercel、GitHub Pages、Cloudflare Pages 等）。

## 自定义指南

Space Lab 从架构之初就致力于让每个团队都能轻松定制出专属站点。

### 基础自定义

1. **替换品牌素材**：将 `public/assets/logo/spacelab.svg` 替换为实验室 Logo，更新团队成员照片与卡片封面图
2. **编辑站点内容**：更新 `src/content/` 下的 Markdown 文件，录入实验室论文、动态与开源项目
3. **更新团队名单**：编辑 `src/data/team.ts` 维护成员信息与社交主页链接
4. **调整配色主题**：修改 `src/styles/global.css` 中的星空主题样式变量

### 进阶自定义

- **新增页面**：在 `src/pages/` 下新建 `.astro` 文件即可扩展自定义路由
- **切换地球样式**：替换 `src/components/GlobeMap.astro` 中的 Mapbox 样式 URL，自定义地图视觉风格
- **扩展更多语种**：在 `public/assets/js/i18n.js` 中扩展 `data-XX` 属性映射
- **绑定自定义域名**：在对应的静态托管平台中配置自定义域名解析

### 单篇论文项目主页模板

模板在 `public/paper-sites/humanoid-vstar/` 内置了一套独立的论文项目主页模板。这是一个自包含的 HTML 页面，专为展示单篇科研论文的配图、BibTeX 引用与相关链接而设计。只需复制该目录并修改 `index.html`，即可快速为新论文搭建专属展示页。

## 项目亮点

- **交互式 3D 地球**：基于 Mapbox 打造，支持地理标记照片、多图轮播与搜索飞跃定位
- **沉浸式星空主题**：动态星辰画布搭配闪烁星光、星云与流星动效
- **毛玻璃现代界面**：磨砂玻璃导航栏配合背景模糊，呈现出精致现代的视觉质感
- **纯静态零运维**：无需数据库、无需后端服务，一次构建即可部署至任意静态平台
- **Markdown 驱动**：全部内容以 Markdown + YAML Frontmatter 编写，并由 Zod Schema 提供类型安全保障
- **开箱双语支持**：内置中英双语国际化架构，便于继续扩展至更多语言
- **全端响应式适配**：桌面、平板与移动端均具备出色浏览体验
- **内置论文主页模板**：附带独立的单篇论文 HTML 展示页模板，拿来即用

## 相关链接

- **GitHub：** [github.com/choucisan/SpaceLab](https://github.com/choucisan/SpaceLab)
- **在线演示：** [choucisan.github.io/collections/spacelab](https://choucisan.github.io/collections/spacelab/)
- **基于 Astro 构建：** [astro.build](https://astro.build)
- **Mapbox：** [mapbox.com](https://www.mapbox.com)

## 联系方式

如有疑问、建议或贡献意向，欢迎联系 [choucisan@gmail.com](mailto:choucisan@gmail.com)。
