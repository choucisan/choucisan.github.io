<template>
  <figure ref="figRef" class="ef-figure">
    <div class="ef-head">
      <p v-if="title" class="ef-title">{{ title }}</p>
    </div>

    <!-- Top inline legend with shape-matched markers (hover to isolate) -->
    <div class="ml-legend" role="list">
      <button
        v-for="s in series"
        :key="s.name"
        type="button"
        :class="['ml-legend-item', { 'is-dim': activeSeries && activeSeries !== s.name }]"
        @mouseenter="activeSeries = s.name"
        @mouseleave="activeSeries = ''"
        @click="activeSeries = activeSeries === s.name ? '' : s.name"
      >
        <svg class="ml-legend-icon" viewBox="0 0 14 14" aria-hidden="true">
          <circle v-if="s.shape === 'circle'" cx="7" cy="7" r="4.5" :fill="s.color" />
          <rect v-else-if="s.shape === 'square'" x="2.8" y="2.8" width="8.4" height="8.4" :fill="s.color" />
          <polygon v-else-if="s.shape === 'triangle'" points="7,2 12,11.2 2,11.2" :fill="s.color" />
          <polygon v-else-if="s.shape === 'pentagon'" points="7,1.8 12,5.4 10.1,11.4 3.9,11.4 2,5.4" :fill="s.color" />
          <polygon v-else points="7,1.8 11.6,4.4 11.6,9.6 7,12.2 2.4,9.6 2.4,4.4" :fill="s.color" />
        </svg>
        <span>{{ s.name }}</span>
      </button>
    </div>

    <div class="ml-y-caption">{{ yLabel }}</div>

    <svg
      :class="['ml-svg', { 'is-revealed': isRevealed }]"
      :viewBox="`0 0 ${W} ${H}`"
      role="img"
      :aria-label="ariaLabel"
    >
      <!-- Minor + major horizontal gridlines -->
      <g>
        <line
          v-for="tick in minorYTicks"
          :key="`my-${tick}`"
          :x1="pad.left"
          :x2="W - pad.right"
          :y1="yScale(tick)"
          :y2="yScale(tick)"
          class="ml-grid-minor"
        />
        <line
          v-for="tick in yTicks"
          :key="`gy-${tick}`"
          :x1="pad.left"
          :x2="W - pad.right"
          :y1="yScale(tick)"
          :y2="yScale(tick)"
          class="ml-grid-major"
        />
      </g>

      <!-- Axes -->
      <line :x1="pad.left" :x2="pad.left" :y1="pad.top" :y2="H - pad.bottom" class="ml-axis" />
      <line :x1="pad.left" :x2="W - pad.right" :y1="H - pad.bottom" :y2="H - pad.bottom" class="ml-axis" />

      <!-- Y ticks -->
      <text
        v-for="tick in yTicks"
        :key="`yt-${tick}`"
        :x="pad.left - 10"
        :y="yScale(tick)"
        text-anchor="end"
        class="ml-tick"
      >
        {{ tick }}{{ yUnit }}
      </text>

      <!-- X ticks -->
      <text
        v-for="tick in xValues"
        :key="`xt-${tick}`"
        :x="xScale(tick)"
        :y="H - pad.bottom + 20"
        text-anchor="middle"
        class="ml-tick"
      >
        {{ tick }}
      </text>
      <text :x="(pad.left + W - pad.right) / 2" :y="H - 6" text-anchor="middle" class="ml-x-label">
        {{ xLabel }}
      </text>

      <!-- Horizontal dashed reference line (e.g., Guessing 20%) -->
      <g v-if="referenceLine">
        <line
          :x1="pad.left"
          :x2="W - pad.right"
          :y1="yScale(referenceLine.y)"
          :y2="yScale(referenceLine.y)"
          class="ml-ref-line"
        />
        <text :x="pad.left + 8" :y="yScale(referenceLine.y) + 15" class="ml-ref-label">
          {{ referenceLine.label }}
        </text>
      </g>

      <!-- Multi-series lines + error bars + geometric markers (scroll-triggered progressive reveal) -->
      <g
        v-for="(s, sIdx) in series"
        :key="s.name"
        :class="['ml-series', { 'is-dim': activeSeries && activeSeries !== s.name }]"
        @mouseenter="activeSeries = s.name"
        @mouseleave="activeSeries = ''"
      >
        <polyline
          :points="polylineOf(s)"
          :stroke="s.color"
          pathLength="100"
          class="ml-line"
          :style="{ transitionDelay: isRevealed ? `${sIdx * 240}ms` : '0ms' }"
        />

        <!-- Error bars + markers -->
        <g
          v-for="(pt, pIdx) in s.points"
          :key="`${s.name}-${pIdx}`"
          class="ml-pt"
          :style="{ transitionDelay: isRevealed ? `${260 + sIdx * 240 + pIdx * 55}ms` : '0ms' }"
          @mouseenter="hovered = { series: s.name, x: pt.x, y: pt.y, err: pt.err, color: s.color }"
          @mouseleave="hovered = null"
        >
          <line
            v-if="pt.err"
            :x1="xScale(pt.x)"
            :x2="xScale(pt.x)"
            :y1="yScale(Math.min(yDomain[1], pt.y + pt.err))"
            :y2="yScale(Math.max(yDomain[0], pt.y - pt.err))"
            :stroke="s.color"
            stroke-opacity="0.45"
            stroke-width="1.2"
          />

          <circle
            v-if="s.shape === 'circle'"
            :cx="xScale(pt.x)"
            :cy="yScale(pt.y)"
            r="4.2"
            :fill="s.color"
            class="ml-marker"
          />
          <rect
            v-else-if="s.shape === 'square'"
            :x="xScale(pt.x) - 3.8"
            :y="yScale(pt.y) - 3.8"
            width="7.6"
            height="7.6"
            :fill="s.color"
            class="ml-marker"
          />
          <polygon
            v-else-if="s.shape === 'triangle'"
            :points="triPts(xScale(pt.x), yScale(pt.y), 4.8)"
            :fill="s.color"
            class="ml-marker"
          />
          <polygon
            v-else-if="s.shape === 'pentagon'"
            :points="polyPts(xScale(pt.x), yScale(pt.y), 4.8, 5)"
            :fill="s.color"
            class="ml-marker"
          />
          <polygon
            v-else
            :points="polyPts(xScale(pt.x), yScale(pt.y), 4.8, 6)"
            :fill="s.color"
            class="ml-marker"
          />
        </g>
      </g>

      <!-- Clean hover readout -->
      <g v-if="hovered" pointer-events="none">
        <rect
          :x="tipX(hovered.x)"
          :y="tipY(hovered.y)"
          width="174"
          height="32"
          rx="6"
          class="ml-tip-bg"
        />
        <text :x="tipX(hovered.x) + 10" :y="tipY(hovered.y) + 16" class="ml-tip-text">
          {{ hovered.series }} · {{ hovered.y }}{{ yUnit }}
          <tspan v-if="hovered.err"> (±{{ hovered.err }})</tspan>
        </text>
      </g>
    </svg>

    <figcaption v-if="caption" class="ef-caption">{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  title: { type: String, default: 'N-Hop Lookup' },
  yLabel: { type: String, default: 'Accuracy' },
  xLabel: { type: String, default: 'Number of hops' },
  yUnit: { type: String, default: '%' },
  ariaLabel: { type: String, default: 'Multi-series line chart with error bars comparing accuracy across hop counts.' },
  caption: {
    type: String,
    default: 'Figure 8 (Demo). Accuracy of a variable-looped model binned by lookup depth, with error bars and a 20% random-guessing baseline. Hover any legend item or point to inspect.'
  },
  xValues: { type: Array, default: () => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
  yDomain: { type: Array, default: () => [0, 100] },
  yTicks: { type: Array, default: () => [0, 25, 50, 75, 100] },
  minorYTicks: { type: Array, default: () => [5, 10, 15, 20, 30, 35, 40, 45, 55, 60, 65, 70, 80, 85, 90, 95] },
  referenceLine: {
    type: Object,
    default: () => ({ y: 20, label: 'Guessing (20%)' })
  },
  series: {
    type: Array,
    default: () => [
      {
        name: '1 pass',
        shape: 'circle',
        color: '#a3c8ee',
        points: [
          { x: 1, y: 92, err: 3 }, { x: 2, y: 65, err: 5 }, { x: 3, y: 34, err: 6 },
          { x: 4, y: 16, err: 5 }, { x: 5, y: 17, err: 4 }, { x: 6, y: 20, err: 5 },
          { x: 7, y: 24, err: 5 }, { x: 8, y: 29, err: 6 }, { x: 9, y: 20, err: 5 }, { x: 10, y: 21, err: 5 }
        ]
      },
      {
        name: '2 passes',
        shape: 'square',
        color: '#4b8fe2',
        points: [
          { x: 1, y: 100, err: 0 }, { x: 2, y: 99, err: 1 }, { x: 3, y: 71, err: 6 },
          { x: 4, y: 31, err: 6 }, { x: 5, y: 20, err: 5 }, { x: 6, y: 20, err: 5 },
          { x: 7, y: 21, err: 5 }, { x: 8, y: 23, err: 5 }, { x: 9, y: 19, err: 4 }, { x: 10, y: 19, err: 5 }
        ]
      },
      {
        name: '3 passes',
        shape: 'triangle',
        color: '#1e58b8',
        points: [
          { x: 1, y: 100, err: 0 }, { x: 2, y: 100, err: 1 }, { x: 3, y: 95, err: 2 },
          { x: 4, y: 66, err: 7 }, { x: 5, y: 34, err: 6 }, { x: 6, y: 24, err: 5 },
          { x: 7, y: 22, err: 5 }, { x: 8, y: 22, err: 5 }, { x: 9, y: 22, err: 5 }, { x: 10, y: 21, err: 5 }
        ]
      },
      {
        name: '5 passes',
        shape: 'pentagon',
        color: '#133572',
        points: [
          { x: 1, y: 100, err: 0 }, { x: 2, y: 100, err: 0 }, { x: 3, y: 99, err: 1 },
          { x: 4, y: 88, err: 4 }, { x: 5, y: 59, err: 7 }, { x: 6, y: 32, err: 6 },
          { x: 7, y: 23, err: 5 }, { x: 8, y: 22, err: 5 }, { x: 9, y: 23, err: 5 }, { x: 10, y: 20, err: 5 }
        ]
      },
      {
        name: '10 passes',
        shape: 'hexagon',
        color: '#081e42',
        points: [
          { x: 1, y: 100, err: 0 }, { x: 2, y: 100, err: 0 }, { x: 3, y: 99, err: 1 },
          { x: 4, y: 89, err: 4 }, { x: 5, y: 64, err: 7 }, { x: 6, y: 44, err: 7 },
          { x: 7, y: 28, err: 6 }, { x: 8, y: 29, err: 6 }, { x: 9, y: 20, err: 5 }, { x: 10, y: 24, err: 5 }
        ]
      }
    ]
  }
});

const W = 680;
const H = 350;
const pad = { top: 14, right: 20, bottom: 50, left: 54 };

const figRef = ref(null);
const isRevealed = ref(false);
const activeSeries = ref('');
const hovered = ref(null);
let observer = null;

const xMin = props.xValues[0] ?? 1;
const xMax = props.xValues[props.xValues.length - 1] ?? 10;

const xScale = (v) => pad.left + 26 + ((v - xMin) / Math.max(1, xMax - xMin)) * (W - pad.left - pad.right - 52);
const yScale = (v) => H - pad.bottom - ((v - props.yDomain[0]) / (props.yDomain[1] - props.yDomain[0])) * (H - pad.top - pad.bottom);

const polylineOf = (s) => s.points.map((p) => `${xScale(p.x).toFixed(1)},${yScale(p.y).toFixed(1)}`).join(' ');

const triPts = (cx, cy, r) => `${cx},${cy - r} ${cx + r * 0.92},${cy + r * 0.78} ${cx - r * 0.92},${cy + r * 0.78}`;
const polyPts = (cx, cy, r, sides) => {
  const pts = [];
  for (let i = 0; i < sides; i += 1) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
};

const tipX = (x) => Math.max(pad.left + 4, Math.min(W - pad.right - 178, xScale(x) - 87));
const tipY = (y) => {
  const ty = yScale(y) - 44;
  return ty < pad.top + 4 ? yScale(y) + 14 : ty;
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
    { threshold: 0.2 }
  );
  observer.observe(figRef.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
.ef-figure {
  margin: 2.2rem 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  color: #282828;
}

.ef-head {
  margin-bottom: 10px;
}

.ef-title {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  font-size: 17px;
  font-weight: 600;
  color: #1f1f1f;
}

.ml-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin-bottom: 14px;
}

.ml-legend-item {
  appearance: none;
  border: 0;
  background: transparent;
  padding: 2px 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: 400 13px/1.3 inherit;
  color: #3a3a38;
  cursor: pointer;
  transition: opacity 160ms ease;
}

.ml-legend-item.is-dim {
  opacity: 0.3;
}

.ml-legend-icon {
  width: 12px;
  height: 12px;
  flex: 0 0 auto;
}

.ml-y-caption {
  margin-bottom: 6px;
  font-size: 13px;
  color: #3a3a38;
}

.ml-svg {
  width: 100%;
  height: auto;
  display: block;
  overflow: visible;
  font-variant-numeric: tabular-nums;
}

.ml-grid-minor {
  stroke: #f3f3f2;
  stroke-width: 1;
}

.ml-grid-major {
  stroke: #e4e4e2;
  stroke-width: 1;
}

.ml-axis {
  stroke: #cfcfcd;
  stroke-width: 1;
}

.ml-tick {
  fill: #3f3f3d;
  font-size: 12.2px;
  font-weight: 500;
  dominant-baseline: central;
}

.ml-x-label {
  fill: #282828;
  font-size: 13.2px;
  font-weight: 500;
}

.ml-ref-line {
  stroke: #676767;
  stroke-width: 1.25;
  stroke-dasharray: 5 5;
}

.ml-ref-label {
  fill: #4f4f4d;
  font-size: 12px;
}

.ml-series {
  transition: opacity 180ms ease;
}

.ml-series.is-dim {
  opacity: 0.16;
}

.ml-line {
  fill: none;
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  transition: stroke-dashoffset 1450ms cubic-bezier(.22, 1, .36, 1);
}

.ml-svg.is-revealed .ml-line {
  stroke-dashoffset: 0;
}

.ml-pt {
  cursor: pointer;
  opacity: 0;
  transition: opacity 520ms ease;
}

.ml-svg.is-revealed .ml-pt {
  opacity: 1;
}

.ml-marker {
  transition: transform 150ms ease;
  transform-box: fill-box;
  transform-origin: center;
}

.ml-pt:hover .ml-marker {
  transform: scale(1.3);
}

.ml-tip-bg {
  fill: #ffffff;
  stroke: #d4d4d2;
  stroke-width: 1;
}

.ml-tip-text {
  fill: #1f1f1f;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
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
</style>
