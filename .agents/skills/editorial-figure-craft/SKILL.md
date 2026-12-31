---
name: editorial-figure-craft
description: >-
  Design standards, visual tokens, and reusable interactive Vue/SVG chart
  components distilled from Thinking Machines Lab research articles. Use when
  writing technical blogs, designing research figures, or building interactive
  charts and diagrams for this Astro + Vue website.
---

# Editorial Figure Craft (Thinking Machines Lab Style)

This skill encodes the visual grammar, color system, typography, alignment grid, motion cadence, and reusable Vue/SVG components distilled from Thinking Machines Lab's research articles (`inkling-interaction`, `tinkerbench`, `inkling-2-mini-base`, `training-a-scalable-forecasting-agent`, and `N-Hop Lookup`), tailored to this repository's pure-white (`#FFFFFF`) editorial detail layout.

---

## 1. Visual & Layout Principles

1. **Paper-first restraint**: Figures sit directly on `#FFFFFF` (use ultra-light `#F8F8F7` only for secondary timeline/inspector surfaces). Never wrap figures in heavy drop shadows, thick borders, or flashy gradients.
2. **Strict `660px` text/caption alignment + wide interactive stages with TOC collision auto-hide**:
   - Standard data charts (scatter, ranked bars, line plots) stay flush within the `660px` prose column so title, plot left edge, caption, and prose share one vertical left axis.
   - Wide interactive stages (parallel stream, multi-track harness, training phases, 4-panel small multiples) expand symmetrically via `.ef-wide-stage` (`min(calc(100vw - 56px), 940px)` or `840px` for `.is-medium`) AND carry `data-toc-collision` so the sticky top-left TOC smoothly fades out (`is-collision-hidden`) whenever a wide stage occupies its vertical band and fades back in once back to `660px` prose.
   - Even on wide figures, `.ef-head` and `Figure N:` `.ef-caption` remain strictly `max-width: 660px; margin-inline: auto; text-align: left;` so every caption stays flush with the prose left edge (`13px` sans-serif `#676767`, semibold `#3A3A38` **`Figure N:`** lead-in).
3. **Typography & optical weight**:
   - Pure-white article pages disable `-webkit-font-smoothing: antialiased` (using `auto`) so book serif and CJK strokes stay crisp and substantial.
   - **Chart titles**: Clean left-aligned sans-serif (`17px` semibold) or editorial serif (`20px` medium).
   - **Labels, ticks, keys, captions**: Crisp sans-serif (`12px–13.5px`, weights `500–650` inside SVGs so text never looks thin).
   - **Numbers & code**: Monospace or `font-variant-numeric: tabular-nums` so numeric columns and live time pills never jitter.
4. **Gray-and-blue accent hierarchy & direct labeling**:
   - Keep peer baselines in cool neutral gray (`#D0D0CE` / `#9E9E9C`); reserve brand Azure (`#0387E7`) and Cobalt (`#0155BF`) for the featured system, stepped Pareto frontier, or active mechanism.
   - Label points and bars directly whenever possible; for small multiples or 5-series line plots, use one borderless inline legend above the plot.
5. **Motion, interaction & browser-stability discipline**:
   - **Data charts (scatter, ranked bars, small multiples, multi-series lines)**: NEVER add `Replay` or toolbar toggle buttons. Trigger a calm, unhurried staggered entrance **automatically when scrolled into view** via `getBoundingClientRect()` scroll check (or `IntersectionObserver`) + double `requestAnimationFrame` (`1.45s–1.5s` path draw, `950ms` bar growth, generous stagger delays; respect `prefers-reduced-motion`). Support quiet hover isolation (`opacity: 0.16–0.40`) and crisp hover tooltips.
   - **Time-based animated diagrams (parallel decoding, real-time harness)**: NEVER clutter the header with `Play / Reset / ← / →` button bars. Hydrate with `client:load` and use `getBoundingClientRect()` viewport checks on `scroll`/`resize` (`syncViewportPlayback`) to auto-play when in view and pause when off-screen, with **one minimal circular button in the bottom-right corner** (`34×34px`, `#EAEAE8` circle, crisp `#1F1F1F` Pause/Play icon). Click timeline to scrub.
   - **Cross-browser pitfalls to avoid**:
     - Build animated vertical/horizontal bars with pure HTML/CSS (`transform-origin: bottom/left`) rather than SVG `<rect>` + `transform-box: fill-box` (which can collapse to zero height in Safari/Chrome).
     - Do NOT put `overflow-x: clip` on `<body>` alone (can interfere with sticky/viewport observers); size `.ef-wide-stage` cleanly within `min(calc(100vw - 56px), 940px)`.
     - Never write literal `}}` JSON strings inside Vue templates or inline `{{ '...' }}` expressions — declare them as constants in `<script setup>`.
6. **Zero-overlap & air-gap engineering**:
   - Verify mathematically that direct labels never cross each other, secondary detail lines, or vertical/horizontal segments of stepped Pareto frontier paths (e.g., offset featured label cleanly past any adjacent vertical step line).
   - Maintain crisp `~6px` air gaps between pills (`call token`, `tool result`) and connecting horizontal lines; ensure container pills (like `cached`) fully enclose their contents with balanced padding.
   - Always provide semantic `role="img"` and descriptive `aria-label` attributes.

---

## 2. Color Palette Tokens

| Semantic Role | Hex | Usage |
| :--- | :--- | :--- |
| Primary Ink | `#1C1C1C` / `#242424` | Titles, active labels, body ink, playhead |
| Secondary / Muted Ink | `#676767` / `#6E6E6C` | Subtitles, captions, axis ticks, variant details |
| Hairline Grid / Rule | `#ECECEB` / `#E2E2E0` | Horizontal gridlines, baselines, subtle card outlines |
| Neutral Surface | `#F8F8F7` / `#F3F3F2` | Timeline cards, inspector drawers, code blocks |
| Muted Baseline Bar / Dot | `#D0D0CE` / `#9E9E9C` | Competitor / base bars and non-frontier points |
| **Brand Azure (Primary Accent)** | `#0387E7` | Featured model bar/diamond, stepped Pareto line, radix backbone |
| **Brand Cobalt (Deep Accent)** | `#0155BF` | High-tier post-trained bar, `call token` pill, active stage |
| **Monochrome Blue Ramp (5-step)** | `#A3C8EE → #4B8FE2 → #1E58B8 → #133572 → #081E42` | Multi-series scaling/accuracy curves paired with 5 distinct marker shapes |
| **Brand Emerald (Return / Vision)** | `#0E9972` / `#2F7D5D` | `tool result` pill, return arrows, checkmark, video lane |
| **Brand Fuchsia (Async / Agent)** | `#D63398` | Background agent swimlanes and live node states |

---

## 3. Archetype Selection Matrix & Reusable Components

All reusable components live in `src/components/editorial/`. Import them inside `.mdx` posts (use `client:load` for an above-the-fold animated diagram, `client:visible` for below-the-fold charts).

| Figure Archetype | Reference Source | Component File | Best Used For |
| :--- | :--- | :--- | :--- |
| **Parallel Stream & Forking** | `inkling-interaction` Fig. 1 | `src/components/editorial/ParallelStreamDiagram.vue` | Non-blocking decoding, cached radix-tree forking, async tool calls |
| **Real-Time Multi-Track Harness** | `inkling-interaction` Fig. 2 | `src/components/editorial/RealtimeHarnessDiagram.vue` | Stacked full-duplex architecture + 7-lane waveform timeline |
| **Log-Scale Stepped Pareto Scatter** | `inkling-interaction` Fig. 3 | `src/components/editorial/ParetoScatterChart.vue` | 2D quality vs. latency/cost tradeoffs with stepped blue frontier & upper shade |
| **Spotlight Ranked Bars** | `inkling-interaction` Fig. 4 | `src/components/editorial/RankedBarChart.vue` | Latency or single-metric comparison highlighting one featured system |
| **Benchmark Leaderboard Bars** | `tinkerbench` Fig. 1 | `src/components/editorial/RankedBarChart.vue` (`showAxis={true}`) | Multi-model benchmark scores with explicit top range axis |
| **Training Pipeline Phases** | `inkling-2-mini-base` Fig. 1 | `src/components/editorial/TrainingPhasesDiagram.vue` | Staged training flows with checkpoint callouts and click-to-inspect drawer |
| **Small-Multiples Metric Bars** | `forecasting-agent` Fig. 8 | `src/components/editorial/SmallMultiplesBarChart.vue` | Comparing 2–3 model tiers across 3–4 heterogeneous metrics simultaneously |
| **Multi-Series Line & Error Bars** | Thinking Machines `N-Hop Lookup` | `src/components/editorial/MultiSeriesLineChart.vue` | Monochrome-blue curves with 5 marker shapes, vertical error bars, and dashed baseline |

---

## 4. OneThree Bespoke Mathematical Hero Motifs (`ArticleHeroMotif.astro`)

Never repeat the card preview `image` as a giant banner at the top of an article, and **never reuse the exact same emblem across two posts**. Every blog or collection receives its own original, minimalist mathematical SVG artwork (`src/components/editorial/ArticleHeroMotif.astro`, `viewBox="0 0 520 184"`, zero runtime JS).

### Beyond Plain Lines — 7 Visual Languages to Combine
Avoid dry line-only wireframes. Combine **translucent geometric mass** (`4%–24%` cobalt/azure/ink washes), **crisp architectural structure** (`1px` `#ECECEB` / `#DCDCD9`), and **1–2 focal visual idioms** tailored to the article's core concept:
1. **Halftone & Stipple Density Fields** (dot radius/opacity modulation — e.g., `abr4dl`, `copernicus-browser-zh`)
2. **Bauhaus Translucent Mass & Prisms** (layered translucent solids + ink/cobalt anchors — e.g., `claude4office`, `slidehtml-100`, `cvpr_paper`)
3. **Isometric 3D Shaded Voxels** (3-tone light/mid/cobalt faces + smooth 3D spline — e.g., `airminecraft`)
4. **Delaunay Faceted Meshes & Frustums** (alternating translucent triangular crystal facets — e.g., `iccv_paper`)
5. **Typographic Bézier Anatomy & Manuscript Canons** (x-height wash bands, tangent handles, Tschichold diagonals — e.g., `awesome_designer_fonts`, `arxiv_template`)
6. **Contrastive Matrices & Trajectory Waterfalls** (diagonal-glow similarity grids, cascading indented trace bars — e.g., `dog100k`, `mimo-claude-code`)
7. **Spatial Court/Pitch Geometry & Orthographic Globes** (scaled density rings, sweeping Bézier arcs, tilted orbital halos — e.g., `fwc_games`, `nba_games`, `spacelab`)

Whenever authoring a **new blog post or collection**, add a dedicated bespoke motif keyed by its `slug` inside `src/components/editorial/ArticleHeroMotif.astro` (or pass a custom SVG via `<slot name="hero-motif" />`). Unmapped slugs automatically receive a deterministic parametric Lissajous curve fallback so no two pages ever collide.

---

## 5. Authoring Workflow

1. **Preview live archetypes**: Run `npm run dev` and open `/demos/editorial-charts/` (dev-only route in `src/pages/demos/[...slug].astro`; omitted from production `dist/`).
2. **Keep static articles `.md`, interactive articles `.mdx`**: Import components from `../../components/editorial/...`.
3. **Reuse via props first**: Pass dataset props (`title`, `subtitle`, `figureLabel`, `caption`, `points` / `rows` / `panels` / `series`) before writing a new component. Only create a new component in `src/components/editorial/` when a genuinely new visual structure is needed.
4. **Verify**: Run `ASTRO_TELEMETRY_DISABLED=1 npx astro build`, confirm zero build errors, confirm `dist/demos` is excluded, and verify every new `.vue` component compiles cleanly in dev mode.
