<template>
  <figure ref="figRef" class="ef-figure ef-wide">
    <div class="ef-head">
      <div>
        <p v-if="title" class="ef-title">{{ title }}</p>
        <p v-if="subtitle" class="ef-subtitle">{{ subtitle }}</p>
      </div>
    </div>

    <!-- Shared minimalist inline series key (hover to isolate across all panels) -->
    <div class="sm-key" role="list">
      <button
        v-for="s in series"
        :key="s.key"
        type="button"
        :class="['sm-key-item', { 'is-dim': activeSeries && activeSeries !== s.key }]"
        @mouseenter="activeSeries = s.key"
        @mouseleave="activeSeries = ''"
        @click="activeSeries = activeSeries === s.key ? '' : s.key"
      >
        <i :style="{ background: s.color }"></i>
        <span>{{ s.label }}</span>
      </button>
    </div>

    <!-- 4-panel small multiples grid (rock-solid CSS bars + scroll-triggered progressive rise) -->
    <div :class="['sm-grid ef-wide-stage is-medium', { 'is-revealed': isRevealed }]" data-toc-collision>
      <div
        v-for="(panel, pIdx) in panels"
        :key="panel.title"
        class="sm-panel"
        role="img"
        :aria-label="panelAria(panel)"
      >
        <div class="sm-panel-title">{{ panel.title }}</div>
        <div class="sm-plot">
          <div
            v-for="(s, sIdx) in series"
            :key="`${panel.title}-${s.key}`"
            :class="['sm-col', { 'is-dim': activeSeries && activeSeries !== s.key }]"
            @mouseenter="activeSeries = s.key"
            @mouseleave="activeSeries = ''"
          >
            <div class="sm-bar-wrap" :style="{ height: `${barPct(panel, s.key)}%` }">
              <span
                class="sm-val"
                :style="{
                  color: s.textColor || s.color,
                  transitionDelay: isRevealed ? `${420 + pIdx * 200 + sIdx * 120}ms` : '0ms'
                }"
              >
                {{ formatVal(panel.values[s.key], panel.format) }}
              </span>
              <div
                class="sm-bar"
                :style="{
                  background: s.color,
                  transitionDelay: isRevealed ? `${pIdx * 200 + sIdx * 120}ms` : '0ms'
                }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <figcaption v-if="caption" class="ef-caption">
      <strong v-if="figureLabel">{{ figureLabel }}:</strong> {{ caption }}
    </figcaption>
  </figure>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  title: { type: String, default: 'Efficiency and analysis depth after post-training' },
  subtitle: { type: String, default: 'Hover any legend item or bar to isolate that model across all four metrics' },
  figureLabel: { type: String, default: 'Figure 7' },
  caption: {
    type: String,
    default: 'Small-multiples comparison of relative cost, reasoning tokens, deep search share (≥20 searches), and Python sandbox usage across Base and Post-trained effort tiers.'
  },
  series: {
    type: Array,
    default: () => [
      { key: 'base', label: 'Base model (effort 0.9)', color: '#c4c4c2', textColor: '#6b6b6b' },
      { key: 'low', label: 'Post-trained (low)', color: '#4da3eb', textColor: '#1b6fb8' },
      { key: 'high', label: 'Post-trained (high)', color: '#0155BF', textColor: '#0155BF' }
    ]
  },
  panels: {
    type: Array,
    default: () => [
      {
        title: 'Relative cost',
        format: 'ratio',
        values: { base: 1.0, low: 0.45, high: 0.78 }
      },
      {
        title: 'Reasoning tokens',
        format: 'ratio',
        values: { base: 1.0, low: 0.42, high: 0.71 }
      },
      {
        title: '≥ 20 web searches',
        format: 'share',
        values: { base: 0.14, low: 0.46, high: 0.79 }
      },
      {
        title: '≥ 2 sandbox runs',
        format: 'share',
        values: { base: 0.11, low: 0.38, high: 0.68 }
      }
    ]
  }
});

const figRef = ref(null);
const isRevealed = ref(false);
const activeSeries = ref('');

const maxOf = (panel) => Math.max(...props.series.map((s) => panel.values[s.key] ?? 0), 0.1) * 1.24;
const barPct = (panel, key) => Math.max(8, Math.min(86, ((panel.values[key] ?? 0) / maxOf(panel)) * 84));

const formatVal = (v, fmt) => {
  if (fmt === 'ratio') return `${Number(v).toFixed(2).replace(/0$/, '')}×`;
  if (fmt === 'share') return `${Math.round(Number(v) * 100)}%`;
  return String(v);
};

const panelAria = (panel) =>
  `${panel.title}: ${props.series.map((s) => `${s.label} ${formatVal(panel.values[s.key], panel.format)}`).join(', ')}.`;

const checkReveal = () => {
  if (isRevealed.value || !figRef.value) return;
  const rect = figRef.value.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        isRevealed.value = true;
      });
    });
    window.removeEventListener('scroll', checkReveal);
    window.removeEventListener('resize', checkReveal);
  }
};

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    isRevealed.value = true;
    return;
  }
  checkReveal();
  window.addEventListener('scroll', checkReveal, { passive: true });
  window.addEventListener('resize', checkReveal, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', checkReveal);
  window.removeEventListener('resize', checkReveal);
});
</script>

<style scoped>
.ef-figure {
  margin: 2.4rem 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  color: #242424;
}

.ef-head {
  max-width: 660px;
  margin: 0 auto 12px;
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

.sm-key {
  max-width: 660px;
  margin: 0 auto 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
}

.sm-key-item {
  appearance: none;
  border: 0;
  background: transparent;
  padding: 2px 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font: 500 12.5px/1.3 inherit;
  color: #3a3a38;
  cursor: pointer;
  transition: opacity 160ms ease;
}

.sm-key-item i {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
}

.sm-key-item.is-dim {
  opacity: 0.32;
}

.sm-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}

.sm-panel {
  min-width: 0;
}

.sm-panel-title {
  margin-bottom: 10px;
  font-size: 13px;
  font-weight: 560;
  color: #242424;
  text-align: center;
}

.sm-plot {
  height: 158px;
  padding: 22px 8px 0;
  border-bottom: 1px solid #e0e0de;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  align-items: end;
}

.sm-col {
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  cursor: pointer;
  transition: opacity 160ms ease;
}

.sm-col.is-dim {
  opacity: 0.24;
}

.sm-bar-wrap {
  position: relative;
  width: 100%;
  max-width: 44px;
  display: flex;
  align-items: flex-end;
}

.sm-bar {
  width: 100%;
  height: 100%;
  border-radius: 2px 2px 0 0;
  transform-origin: bottom center;
  transform: scaleY(0);
  transition: transform 950ms cubic-bezier(.16, .84, .24, 1);
}

.sm-grid.is-revealed .sm-bar {
  transform: scaleY(1);
}

.sm-val {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 6px);
  transform: translateX(-50%);
  white-space: nowrap;
  font-size: 11.8px;
  font-weight: 560;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-variant-numeric: tabular-nums;
  opacity: 0;
  transition: opacity 520ms ease;
}

.sm-grid.is-revealed .sm-val {
  opacity: 1;
}

.ef-caption {
  max-width: 660px;
  margin: 14px auto 0;
  font-size: 13px;
  line-height: 1.5;
  color: #676767;
  text-align: left;
}

.ef-caption strong {
  color: #3a3a38;
  font-weight: 600;
}

@media (max-width: 780px) {
  .sm-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 16px;
  }
}
</style>
