<template>
  <figure ref="figRef" class="ef-figure">
    <div class="ef-head">
      <div>
        <p v-if="title" class="ef-title">{{ title }}</p>
        <p v-if="subtitle" class="ef-subtitle">{{ subtitle }}</p>
      </div>
    </div>

    <div class="scatter-wrap">
      <svg
        :class="['scatter-svg', { 'is-revealed': isRevealed }]"
        :viewBox="`0 0 ${W} ${H}`"
        role="img"
        :aria-label="ariaLabel"
      >
        <!-- Horizontal gridlines -->
        <g>
          <line
            v-for="tick in yTicks"
            :key="`gy-${tick}`"
            :x1="pad.left"
            :x2="W - pad.right"
            :y1="yScale(tick)"
            :y2="yScale(tick)"
            class="sc-grid"
          />
        </g>

        <!-- Pale-blue shaded unreachable region above the stepped Pareto frontier -->
        <path
          v-if="frontierShadePath"
          :d="frontierShadePath"
          class="sc-frontier-shade"
        />

        <!-- Axes -->
        <line :x1="pad.left" :x2="pad.left" :y1="pad.top" :y2="H - pad.bottom" class="sc-axis" />
        <line :x1="pad.left" :x2="W - pad.right" :y1="H - pad.bottom" :y2="H - pad.bottom" class="sc-axis" />

        <!-- Y ticks -->
        <g v-for="tick in yTicks" :key="`yt-${tick}`">
          <text :x="pad.left - 12" :y="yScale(tick)" text-anchor="end" class="sc-tick">{{ tick }}</text>
        </g>

        <!-- X ticks (log scale) -->
        <g v-for="tick in xTicks" :key="`xt-${tick}`">
          <text :x="xScale(tick)" :y="H - pad.bottom + 20" text-anchor="middle" class="sc-tick">{{ tick }} {{ xUnit }}</text>
        </g>

        <!-- Axis labels -->
        <text
          :x="14"
          :y="(pad.top + H - pad.bottom) / 2"
          text-anchor="middle"
          :transform="`rotate(-90 14 ${(pad.top + H - pad.bottom) / 2})`"
          class="sc-axis-label"
        >
          {{ yLabel }}
        </text>
        <text :x="(pad.left + W - pad.right) / 2" :y="H - 6" text-anchor="middle" class="sc-axis-label">
          {{ xLabel }}
        </text>

        <!-- Stepped Pareto frontier blue line (progressive draw on scroll) -->
        <path
          v-if="frontierStepPath"
          :d="frontierStepPath"
          pathLength="100"
          class="sc-frontier-line"
        />

        <!-- Direct label along frontier -->
        <text
          v-if="frontierLabelPos"
          :x="frontierLabelPos.x"
          :y="frontierLabelPos.y"
          text-anchor="middle"
          class="sc-frontier-label"
        >
          Pareto frontier
        </text>

        <!-- Data points (staggered progressive reveal on scroll) -->
        <g
          v-for="(pt, idx) in points"
          :key="pt.name + (pt.detail || '')"
          class="sc-point-group"
          :class="{
            'is-dim': hovered && hovered.name !== pt.name
          }"
          :style="{ transitionDelay: isRevealed && !hovered ? `${260 + idx * 120}ms` : '0ms' }"
          @mouseenter="hovered = pt"
          @mouseleave="hovered = null"
          @focus="hovered = pt"
          @blur="hovered = null"
          tabindex="0"
        >
          <!-- Diamond for Pareto frontier (azure for featured, charcoal for other frontier), circle for peers -->
          <polygon
            v-if="pt.frontier"
            :points="diamondPoints(xScale(pt.x), yScale(pt.y), 7.5)"
            :fill="pt.featured ? '#0387E7' : '#2a2a2a'"
            class="sc-marker"
          />
          <circle
            v-else
            :cx="xScale(pt.x)"
            :cy="yScale(pt.y)"
            r="5.6"
            fill="#9e9e9c"
            class="sc-marker"
          />

          <!-- Direct point label (supports optional 2nd-line detail) -->
          <text
            :x="xScale(pt.x) + (pt.dx ?? 12)"
            :y="yScale(pt.y) + (pt.dy ?? 0)"
            :text-anchor="pt.anchor ?? 'start'"
            :class="['sc-point-label', { 'is-featured': pt.featured, 'is-frontier': pt.frontier }]"
          >
            {{ pt.name }}
          </text>
          <text
            v-if="pt.detail"
            :x="xScale(pt.x) + (pt.dx ?? 12)"
            :y="yScale(pt.y) + (pt.dy ?? 0) + 14"
            :text-anchor="pt.anchor ?? 'start'"
            class="sc-point-detail"
          >
            {{ pt.detail }}
          </text>
        </g>

        <!-- Crisp hover readout -->
        <g v-if="hovered" class="sc-tooltip" pointer-events="none">
          <rect
            :x="tooltipX(hovered)"
            :y="tooltipY(hovered)"
            width="186"
            height="32"
            rx="6"
            class="sc-tip-bg"
          />
          <text
            :x="tooltipX(hovered) + 10"
            :y="tooltipY(hovered) + 16"
            class="sc-tip-text"
          >
            {{ yShort }} {{ hovered.y }} · {{ xShort }} {{ hovered.x }}{{ xUnit }}
          </text>
        </g>
      </svg>
    </div>

    <figcaption v-if="caption" class="ef-caption">
      <strong v-if="figureLabel">{{ figureLabel }}:</strong> {{ caption }}
    </figcaption>
  </figure>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  title: { type: String, default: 'Live translation: score against delay' },
  subtitle: { type: String, default: 'mTEDx, speech, X → English' },
  figureLabel: { type: String, default: 'Figure 3' },
  caption: {
    type: String,
    default: 'Live translation score against lag behind the speaker (log scale). Up and to the left is better. Diamonds mark the score–delay frontier; no model reaches the shaded region above it.'
  },
  ariaLabel: { type: String, default: 'Log-scale scatter plot of score versus delay with stepped Pareto frontier.' },
  xLabel: { type: String, default: 'Delay, seconds (log scale)' },
  yLabel: { type: String, default: 'Score (ASR-BLEU)' },
  xShort: { type: String, default: 'Delay' },
  yShort: { type: String, default: 'Score' },
  xUnit: { type: String, default: 's' },
  logX: { type: Boolean, default: true },
  xDomain: { type: Array, default: () => [2, 40] },
  yDomain: { type: Array, default: () => [31, 41] },
  xTicks: { type: Array, default: () => [2, 5, 10, 20, 40] },
  yTicks: { type: Array, default: () => [32, 34, 36, 38, 40] },
  points: {
    type: Array,
    default: () => [
      { name: 'Model Alpha', detail: 'standalone', x: 2.6, y: 36.7, frontier: true, featured: true, dx: 24, dy: -4, anchor: 'start' },
      { name: 'Live Translate Pro', x: 2.8, y: 38.8, frontier: true, dx: 12, dy: -8, anchor: 'start' },
      { name: 'Stream-Live-1', x: 3.5, y: 35.7, frontier: false, dx: 12, dy: 2, anchor: 'start' },
      { name: 'Omni 3.8 Live', detail: 'min. thinking', x: 26.0, y: 39.5, frontier: true, dx: -12, dy: -16, anchor: 'end' },
      { name: 'Omni 4 Live', x: 26.2, y: 38.3, frontier: false, dx: -11, dy: 0, anchor: 'end' },
      { name: 'Voice-3', x: 27.1, y: 37.9, frontier: false, dx: -12, dy: 6, anchor: 'end' },
      { name: 'Realtime-2.1', x: 28.0, y: 34.3, frontier: false, dx: -12, dy: 1, anchor: 'end' },
      { name: 'Omni 3.8 Live', detail: 'ext. thinking', x: 31.1, y: 32.6, frontier: false, dx: -12, dy: -5, anchor: 'end' }
    ]
  }
});

const W = 660;
const H = 376;
const pad = { top: 14, right: 14, bottom: 58, left: 66 };

const figRef = ref(null);
const isRevealed = ref(false);
const hovered = ref(null);
let observer = null;

const xScale = (v) => {
  if (props.logX) {
    const l0 = Math.log(props.xDomain[0]);
    const l1 = Math.log(props.xDomain[1]);
    return pad.left + ((Math.log(v) - l0) / (l1 - l0)) * (W - pad.left - pad.right);
  }
  return pad.left + ((v - props.xDomain[0]) / (props.xDomain[1] - props.xDomain[0])) * (W - pad.left - pad.right);
};

const yScale = (v) =>
  H - pad.bottom - ((v - props.yDomain[0]) / (props.yDomain[1] - props.yDomain[0])) * (H - pad.top - pad.bottom);

const frontierPoints = computed(() =>
  [...props.points].filter((p) => p.frontier).sort((a, b) => a.x - b.x)
);

// Stepped upper-left frontier: vertical up from x-axis -> first point -> horizontal -> vertical -> ... -> right edge
const frontierStepPath = computed(() => {
  const pts = frontierPoints.value;
  if (!pts.length) return '';
  const bottomY = H - pad.bottom;
  const rightX = W - pad.right;
  const segs = [`M ${xScale(pts[0].x).toFixed(1)} ${bottomY.toFixed(1)}`];
  for (let i = 0; i < pts.length; i += 1) {
    const px = xScale(pts[i].x);
    const py = yScale(pts[i].y);
    if (i === 0) {
      segs.push(`V ${py.toFixed(1)}`);
    } else {
      segs.push(`H ${px.toFixed(1)}`);
      segs.push(`V ${py.toFixed(1)}`);
    }
  }
  segs.push(`H ${rightX.toFixed(1)}`);
  return segs.join(' ');
});

const frontierShadePath = computed(() => {
  const pts = frontierPoints.value;
  if (!pts.length) return '';
  const topY = pad.top;
  const rightX = W - pad.right;
  const firstX = xScale(pts[0].x);
  const segs = [`M ${firstX.toFixed(1)} ${topY.toFixed(1)}`];
  segs.push(`H ${rightX.toFixed(1)}`);
  segs.push(`V ${yScale(pts[pts.length - 1].y).toFixed(1)}`);
  for (let i = pts.length - 1; i >= 0; i -= 1) {
    const px = xScale(pts[i].x);
    const py = yScale(pts[i].y);
    segs.push(`H ${px.toFixed(1)}`);
    if (i > 0) {
      segs.push(`V ${yScale(pts[i - 1].y).toFixed(1)}`);
    }
  }
  segs.push('Z');
  return segs.join(' ');
});

const frontierLabelPos = computed(() => {
  const pts = frontierPoints.value;
  if (pts.length < 2) return null;
  // Find widest horizontal step to place "Pareto frontier" cleanly above it
  let best = { span: 0, x: 0, y: 0 };
  for (let i = 1; i < pts.length; i += 1) {
    const xA = xScale(pts[i - 1].x);
    const xB = xScale(pts[i].x);
    if (xB - xA > best.span) {
      best = { span: xB - xA, x: (xA + xB) / 2, y: yScale(pts[i - 1].y) - 9 };
    }
  }
  return best.span > 100 ? best : null;
});

const diamondPoints = (cx, cy, r) =>
  `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`;

const tooltipX = (pt) => {
  const x = xScale(pt.x) - 93;
  return Math.max(pad.left + 4, Math.min(W - pad.right - 190, x));
};

const tooltipY = (pt) => {
  const y = yScale(pt.y) - 44;
  return y < pad.top + 4 ? yScale(pt.y) + 14 : y;
};

const triggerReveal = () => {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      isRevealed.value = true;
    });
  });
};

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window) || !figRef.value) {
    isRevealed.value = true;
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        triggerReveal();
        observer?.disconnect();
      }
    },
    { threshold: 0.18 }
  );
  observer.observe(figRef.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
.ef-figure {
  margin: 2.4rem 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  color: #242424;
}

.ef-head {
  margin-bottom: 14px;
  text-align: left;
}

.ef-title {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  font-size: 17px;
  font-weight: 600;
  color: #1c1c1c;
}

.ef-subtitle {
  margin: 3px 0 0;
  font-size: 13.5px;
  color: #676767;
}

.scatter-svg {
  width: 100%;
  height: auto;
  display: block;
  overflow: visible;
  font-variant-numeric: tabular-nums;
}

.sc-grid {
  stroke: #ececeb;
  stroke-width: 1;
}

.sc-axis {
  stroke: #c6c6c4;
  stroke-width: 1;
}

.sc-tick {
  fill: #4f4f4d;
  font-size: 12.2px;
  font-weight: 480;
  dominant-baseline: central;
}

.sc-axis-label {
  fill: #3a3a38;
  font-size: 12.6px;
  font-weight: 480;
}

.sc-frontier-shade {
  fill: rgba(3, 135, 231, 0.085);
  opacity: 0;
  transition: opacity 900ms ease 550ms;
}

.scatter-svg.is-revealed .sc-frontier-shade {
  opacity: 1;
}

.sc-frontier-line {
  fill: none;
  stroke: #0387e7;
  stroke-width: 1.65;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  transition: stroke-dashoffset 1500ms cubic-bezier(.22, 1, .36, 1) 200ms;
}

.scatter-svg.is-revealed .sc-frontier-line {
  stroke-dashoffset: 0;
}

.sc-frontier-label {
  fill: #0155bf;
  font-size: 12px;
  font-weight: 520;
  opacity: 0;
  transition: opacity 550ms ease 900ms;
}

.scatter-svg.is-revealed .sc-frontier-label {
  opacity: 1;
}

.sc-point-group {
  cursor: pointer;
  outline: none;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 640ms ease, transform 640ms cubic-bezier(.22, 1, .36, 1);
}

.scatter-svg.is-revealed .sc-point-group {
  opacity: 1;
  transform: translateY(0);
}

.scatter-svg.is-revealed .sc-point-group.is-dim {
  opacity: 0.22;
  transition-delay: 0ms !important;
}

.sc-marker {
  transition: transform 160ms ease;
  transform-box: fill-box;
  transform-origin: center;
}

.sc-point-group:hover .sc-marker,
.sc-point-group:focus .sc-marker {
  transform: scale(1.22);
}

.sc-point-label {
  fill: #343432;
  font-size: 12.2px;
  font-weight: 480;
  dominant-baseline: central;
}

.sc-point-label.is-featured {
  fill: #1c1c1c;
  font-weight: 650;
}

.sc-point-detail {
  fill: #6e6e6c;
  font-size: 11px;
  font-weight: 450;
  dominant-baseline: central;
}

.sc-tip-bg {
  fill: #ffffff;
  stroke: #d4d4d2;
  stroke-width: 1;
}

.sc-tip-text {
  fill: #1f1f1f;
  font-size: 11.5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  dominant-baseline: central;
}

.ef-caption {
  max-width: 660px;
  margin: 12px auto 0;
  font-size: 13px;
  line-height: 1.5;
  color: #676767;
  text-align: left;
}

.ef-caption strong {
  color: #3a3a38;
  font-weight: 600;
}
</style>
