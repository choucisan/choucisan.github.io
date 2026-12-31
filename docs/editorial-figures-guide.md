# 博客交互图表与配图规范指南（Editorial Figures Guide）

本指南从 Thinking Machines Lab 的研究型技术博客中蒸馏出一套完整的视觉标准、交互规范与可复用组件库，适用于本站所有博客（Blogs）、项目集（Collections）及技术长文。

> **本地交互样例页（仅开发环境可见，正式版自动排除）**
>
> 运行 `npm run dev` 后访问：`http://localhost:4321/demos/editorial-charts/`
>
> 源码位于 `src/pages/demos/[...slug].astro`。执行 `npm run build` 构建正式站点时，`getStaticPaths()` 在非开发环境返回空数组，因此不会生成到 `dist/`，也不会出现在导航栏或 `sitemap.xml` 中。

---

## 一、六大核心视觉与交互准则

1. **纯白纸面与克制留白**
   - 详情页顶部由浅天蓝（`#D6E6F5`）柔和渐白至纯白（`#FFFFFF`），正文与全部图表直接落在纯白纸面上，不使用厚重投影、粗外框或花哨渐变。
   - 多面板架构图仅在局部容器使用极浅中性底面（`#F8F8F7` / `#FCFBFB`）区分层级。

2. **严格 `660px` 标题与图注左对齐 + 宽交互图自动让位目录**
   - 普通统计图表（散点图、排行条形图、折线图）与正文严格共享 `660px` 左基准线；
   - 大型宽交互图（如 Fig 1 并行解码、Fig 2 多轨架构、Fig 6 训练流水线、Fig 7 四联小倍数）的**图区舞台**可对称展开至 `840px–940px`（给舞台加 `.ef-wide-stage` 与 `data-toc-collision`），但其**图表标题、图例与 `Figure N:` 图注仍严格收在 `660px` 内并与正文左边缘像素级对齐**；
   - 当用户滚动到带有 `data-toc-collision` 的宽图区域时，左上角极简目录（`12px`、`176px` 宽、与正文留 `78px` 间距、标题自动精简单行）会自动平滑淡出（`is-collision-hidden`），滚回正常 `660px` 正文或标准图表后自动淡入恢复。
   - 图注一律**左对齐**（`text-align: left; max-width: 660px`），格式为加粗 `Figure N:`（`#3A3A38`）引导 + `13px` 浅灰无衬线说明（`#676767`），直接交代坐标含义与核心结论（如 *"Up and to the left is better"*）。

3. **字体分工与字重控制**
   - 详情页正文使用编辑衬线体（`Iowan Old Style` / `Charter` / `Georgia` + 中文 `PingFang SC`），并关闭 `-webkit-font-smoothing: antialiased`（采用 `auto`），避免白底字体偏细发虚。
   - 图表内刻度、模型名、节点标签与图注统一使用无衬线体（`12px–13.5px`，字重 `500–650`）；所有数值与时间戳必须使用等宽字体或 `font-variant-numeric: tabular-nums`，确保列对齐且读数不抖动。

4. **灰配蓝单焦点配色 + 直接标注**
   - 基线/对比模型统一使用柔和中性灰（`#D0D0CE` / `#9E9E9C`），将品牌亮蓝（`#0387E7`）与深钴蓝（`#0155BF`）留给主角模型、Pareto 前沿或关键机制。
   - 散点图和条形图优先使用**直接标注**（紧贴数据点/条形）；多子图联排或 5 序列折线图在图上方放一行极简无边框图例即可。

5. **自然克制的动效规范与浏览器稳定性**
   - **统计图表（散点图、条形图、四联柱状图、多序列折线图）**：**不加多余的 `Replay` 或工具栏按钮**。元素滑入视口时通过视口位置检测 + 双帧 `requestAnimationFrame` 自动触发一次从容的渐进出现动画（线条描绘 `1.45s–1.5s`、柱体升起 `0.95s`、阶梯错峰延迟），悬停时仅提供柔和退灰隔离（`opacity: 0.16–0.40`）与极简读数浮窗。
   - **时序动画图（并行解码图、多轨实时协同图）**：**顶部不堆砌 `Play / Reset / 前进后退` 按钮条**。采用基于 `getBoundingClientRect()` 的 `syncViewportPlayback()` 视口检测配合 `client:load` 水合，进入视口即自动循环播放、离开自动暂停，仅在**右下角放置一颗 `34×34px` 浅灰底圆形 + 黑色暂停/播放图标键**，并支持点击时间轴跳转。
   - **跨浏览器渲染避坑**：
     - 竖柱/横柱动画优先用纯 HTML/CSS 柱体（`transform-origin: bottom/left`），避免在 SVG `<rect>` 上使用 `transform-box: fill-box` 导致 Safari/Chrome 折叠不显示；
     - 不要在 `body` 上单独设置 `overflow-x: clip`，以免干扰 `position: sticky` 或视口交叉检测；
     - Vue 模板中展示含 `}}` 的 JSON 文本时，务必在 `<script setup>` 中定义为常量后再插值渲染。

6. **零遮挡与空气间隙原则**
   - 散点标注必须避开其他点位、双行副标签与前沿折线（必要时用几何脚本校验包围盒）。
   - 架构/流图中的胶囊标签（如 `call token`、`tool result`）与连接细线之间必须保留清晰空气间隙（约 `6px`），不能让线条直接穿过胶囊背后；前缀缓存胶囊（`cached`）需完整包裹内部元素并留足边距。

---

## 二、标准色板（Color Tokens）

| 语义角色 | 色值 | 适用场景 |
| :--- | :--- | :--- |
| 主墨色（Primary Ink） | `#1C1C1C` / `#242424` | 主标题、激活标签、正文墨色、主时间轴指针 |
| 辅助灰（Muted Ink） | `#676767` / `#6E6E6C` | 副标题、图注、刻度文字、次级规格标注 |
| 细分隔线（Hairline Grid） | `#ECECEB` / `#E2E2E0` | 水平网格线、基线、轻卡片描边 |
| 浅灰底面（Neutral Surface） | `#F8F8F7` / `#F3F3F2` | 详情展开区、时间线底板、代码块 |
| 对比基线（Muted Baseline） | `#D0D0CE` / `#9E9E9C` | 基线模型条形、非前沿散点 |
| **主强调蓝（Brand Azure）** | `#0387E7` | 主角模型高亮、Pareto 阶梯前沿线、Radix 树主干 |
| **深强调蓝（Brand Cobalt）** | `#0155BF` | 高配后训练柱体、`call token` 胶囊、激活阶段卡片 |
| **单色蓝序列（5 阶）** | `#A3C8EE → #4B8FE2 → #1E58B8 → #133572 → #081E42` | 多步数/多规模递进折线图（配 5 种不同几何点形） |
| **翠绿（Brand Emerald）** | `#0E9972` / `#2F7D5D` | `tool result` 异步返回、视频轨、完成态绿勾 |
| **品红（Brand Fuchsia）** | `#D63398` | 后台 Agent 异步轨道与活动状态 |

---

## 三、8 大标准图表原型与调用方式

所有组件位于 `src/components/editorial/`。普通静态文章保持 `.md` 即可；需嵌入交互图表时改为 `.mdx` 并引入组件（首屏顶部动画图建议用 `client:load`，中后段图表用 `client:visible`）。

| # | 图表原型 | 参考来源 | 组件文件 | 适用场景 |
| :- | :--- | :--- | :--- | :--- |
| 1 | **并行解码 / 异步分叉流图** | `inkling-interaction` Fig. 1 | `ParallelStreamDiagram.vue` | 非阻塞工具调用、KV/Radix 树共享前缀、投机解码 |
| 2 | **实时多轨系统协同图** | `inkling-interaction` Fig. 2 | `RealtimeHarnessDiagram.vue` | 全双工多模态架构 + 多泳道并行活动时间线 |
| 3 | **对数阶梯 Pareto 散点图** | `inkling-interaction` Fig. 3 | `ParetoScatterChart.vue` | 质量 vs. 延迟 / 成本等二维权衡，含上方阴影区 |
| 4 | **主角高亮横向排行条形图** | `inkling-interaction` Fig. 4 | `RankedBarChart.vue` | 延迟或单指标横向对比，突出主角模型 |
| 5 | **带刻度范围的排行榜条形图** | `tinkerbench` Fig. 1 | `RankedBarChart.vue`（`showAxis={true}`） | 多模型 Benchmark 得分榜单与固定量程展示 |
| 6 | **多阶段训练流水线图** | `inkling-2-mini-base` Fig. 1 | `TrainingPhasesDiagram.vue` | Pretraining → SFT → RL 阶段流程与 Checkpoint 检视 |
| 7 | **四联小倍数指标对比柱状图** | `forecasting-agent` Fig. 8 | `SmallMultiplesBarChart.vue` | 跨 3–4 个异构指标同步对比 2–3 个模型版本 |
| 8 | **单色渐变多序列误差棒折线图** | Thinking Machines `N-Hop Lookup` | `MultiSeriesLineChart.vue` | 随任务深度/步数变化的准确率曲线、误差棒与随机基准线 |

### 常用 MDX 调用模板

#### 1. 对数阶梯 Pareto 前沿散点图（Fig 3）

```mdx
import ParetoScatterChart from '../../components/editorial/ParetoScatterChart.vue';

<ParetoScatterChart
  client:visible
  title="Live translation: score against delay"
  subtitle="mTEDx, speech, X → English"
  figureLabel="Figure 3"
  caption="Score against lag behind the speaker (log scale). Up and to the left is better."
  xLabel="Delay, seconds (log scale)"
  yLabel="Score (ASR-BLEU)"
  logX={true}
  xDomain={[2, 40]}
  yDomain={[31, 41]}
  xTicks={[2, 5, 10, 20, 40]}
  yTicks={[32, 34, 36, 38, 40]}
  points={[
    { name: 'Model Alpha', detail: 'standalone', x: 2.6, y: 36.7, frontier: true, featured: true, dx: 24, dy: -4, anchor: 'start' },
    { name: 'Live Translate Pro', x: 2.8, y: 38.8, frontier: true, dx: 12, dy: -8, anchor: 'start' },
    { name: 'Baseline A', x: 26.2, y: 38.3, frontier: false, dx: -11, dy: 0, anchor: 'end' }
  ]}
/>
```

#### 2. 横向排行 / Benchmark 排行榜条形图（Fig 4 & Fig 5）

```mdx
import RankedBarChart from '../../components/editorial/RankedBarChart.vue';

<RankedBarChart
  client:visible
  title="Benchmark scores"
  subtitle="Mean Pareto lift (0–100)"
  caption="Figure 5: Benchmark scores across evaluated agents."
  showAxis={true}
  axisMin={0}
  axisMax={40}
  decimals={1}
  rows={[
    { name: 'Our Agent', value: 31.4, featured: true },
    { name: 'Baseline A', detail: 'high thinking', value: 26.9 },
    { name: 'Baseline B', value: 18.2 }
  ]}
/>
```

#### 3. 四联小倍数对比柱状图（Fig 7）

```mdx
import SmallMultiplesBarChart from '../../components/editorial/SmallMultiplesBarChart.vue';

<SmallMultiplesBarChart
  client:load
  title="Efficiency and analysis depth"
  caption="Figure 7: Relative cost, reasoning tokens, and tool depth across effort tiers."
  series={[
    { key: 'base', label: 'Base model', color: '#c4c4c2', textColor: '#6b6b6b' },
    { key: 'low', label: 'Post-trained (low)', color: '#4da3eb', textColor: '#1b6fb8' },
    { key: 'high', label: 'Post-trained (high)', color: '#0155BF', textColor: '#0155BF' }
  ]}
  panels={[
    { title: 'Relative cost', format: 'ratio', values: { base: 1.0, low: 0.45, high: 0.78 } },
    { title: '≥ 20 searches', format: 'share', values: { base: 0.14, low: 0.46, high: 0.79 } }
  ]}
/>
```

#### 4. 单色渐变多序列误差棒折线图（Fig 8）

```mdx
import MultiSeriesLineChart from '../../components/editorial/MultiSeriesLineChart.vue';

<MultiSeriesLineChart
  client:visible
  title="N-Hop Lookup"
  yLabel="Accuracy"
  xLabel="Number of hops"
  referenceLine={{ y: 20, label: 'Guessing (20%)' }}
  caption="Figure 8: Accuracy binned by hop depth with error bars and 20% guessing baseline."
/>
```

---

## 四、OneThree 数学美学与艺术几何题图系统（Article Hero Motifs）

为了告别单调的“纯细线框”，并避免将列表卡片封面重复塞进文章开头，本站采用**“一文一图、绝不重复”**的原创数学几何题图体系（源码位于 `src/components/editorial/ArticleHeroMotif.astro`，零运行时 JS、5K 视网膜屏无损矢量）。

### 1. 七大视觉表达语言（突破单一线条）

创作新文章题图时，**不要只画均匀细线和空心圆**，应结合文章主题从以下 7 种兼具艺术感、简约感与数学美的语言中组合运用（每张图精选 1–2 种主语言 + 柔和半透明色块层次）：

| 视觉语言 | 核心造型手法 | 适合主题 | 本站代表作 |
| :--- | :--- | :--- | :--- |
| **半色调密度场（Halftone & Stipple）** | 半径/透明度随距离或概率分布变化的有序点阵 | 表征空间、概率分布、遥感扫描 | `abr4dl`、`copernicus-browser-zh` |
| **包豪斯半透明块面（Bauhaus Mass & Wash）** | `5%–24%` 浅蓝/浅灰透明叠加体块 + 实心墨黑/钴蓝锚点 | 代理棱镜、多层文档、视觉光圈、幻灯片叠层 | `claude4office`、`slidehtml-100`、`cvpr_paper` |
| **等轴测 3D 体素（Isometric Projection）** | 顶面亮、左侧中灰、右侧深蓝/深灰的三面体素立体投影 + 空间样条曲线 | 三维世界、具身智能、无人机、体素与仿真 | `airminecraft` |
| **晶体三角剖分（Delaunay Faceted Mesh）** | 多面体三角切面配合不同透明度叠色 + 双目对极视锥 | 立体视觉、三维重建、几何深度学习 | `iccv_paper` |
| **字体贝塞尔解剖（Typographic Bézier）** | 字高基线带、切线控制柄、实心方形锚点与几何雕塑字母 | 字体设计、排版系统、论文模板 | `awesome_designer_fonts`、`arxiv_template` |
| **对比矩阵与瀑布流（Matrix & Waterfall）** | 对角线高亮相似度矩阵、分层缩进轨迹条与语义色块 | 多模态对齐、Agent 执行轨迹、推理链条 | `dog100k`、`mimo-claude-code` |
| **空间弧线与球面投影（Arc & Geodesic）** | 建筑级球场/球面投影线 + 缩放密度圆环 / 贝塞尔传球弧 / 倾斜轨道环 | 体育分析、地理信息、空间实验室 | `fwc_games`、`nba_games`、`spacelab` |

### 2. 构图与配色黄金比例
- **画布比例**：统一 `viewBox="0 0 520 184"`，居中呈现在 `660px` 标题与正文首段之间（最大宽 `520px`），上下保留 `30px–34px` 留白。
- **面、线、点层次**：
  - **底面叠色（Wash）**：`rgba(3, 135, 231, 0.04–0.18)` 或 `rgba(30, 31, 30, 0.04–0.08)`，让图形有体量感和艺术层次，不再干瘪；
  - **结构细线（Hairline）**：`1px` `#ECECEB` / `#DCDCD9` 构建坐标系、对角线或基准网格；
  - **主轮廓与焦点**：`1.3px–1.85px` 墨黑 `#242424` + OneThree 钴蓝 `#0155BF` / 亮蓝 `#0387E7`（必要时点缀 1 处翠绿 `#0E9972` 作为完成/正向高光）。
- **一文一图原则**：现有 14 篇博客与项目集已全部拥有专属定制题图（按 `slug` 自动匹配，零重复）；未来每写一篇新博客，优先为其构思 1 个呼应核心概念的新图形加入 `ArticleHeroMotif.astro`（未定制前也会根据 `slug` 哈希自动生成独一无二的 Lissajous 参数曲线兜底，绝不撞图）。

---

## 五、发布前快速自检清单

- **左边缘对齐**：图表标题、图区、左对齐 `Figure N:` 图注与正文严格对齐同一 `660px` 左基准线。
- **零重叠检查**：所有散点标注、副标签、前沿折线与胶囊间隙在桌面端与移动端均无遮挡。
- **动效节奏与安全渲染**：统计图无多余 `Replay` 键且使用双帧 rAF 触发慢速渐进出现；时序图自动播放且仅保留右下角黑色圆形暂停/播放键；Vue 模板中若需显示含 `}}` 的 JSON 文本，务必抽成 `<script setup>` 常量再插值。
- **无障碍与离线可用**：所有 SVG 附带 `role="img"` 与准确 `aria-label`；图表与 KaTeX 公式均零外部 CDN 依赖。
- **构建校验**：运行 `ASTRO_TELEMETRY_DISABLED=1 npx astro build` 确认全部正式页面通过构建且 `dist/demos` 不存在。

---

## 六、配套 Antigravity Skill

本指南的完整设计规范已同步固化为工作区 Skill：
- [`.agents/skills/editorial-figure-craft/SKILL.md`](../.agents/skills/editorial-figure-craft/SKILL.md)

后续撰写博客时，只需说明需要绘制哪类图表或直接给出实验数据，Agent 会自动加载该 Skill，严格按照上述色板、左对齐版式、动效节奏与组件体系生成配图。
