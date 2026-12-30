<template>
  <figure ref="figRef" class="ef-figure">
    <div class="ef-head">
      <div>
        <p v-if="title" class="ef-title">{{ title }}</p>
        <p v-if="subtitle" class="ef-subtitle">{{ subtitle }}</p>
      </div>
    </div>

    <div :class="['lb-chart', { 'is-revealed': isRevealed }]" role="img" :aria-label="ariaLabel">
      <div v-if="showAxis" class="lb-axis" aria-hidden="true">
        <span></span>
        <span class="lb-range">
          <span>{{ axisMin }}{{ unit }}</span>
          <span>{{ axisMax }}{{ unit }}</span>
        </span>
        <span></span>
      </div>

      <div class="lb-rows">
        <div
          v-for="(row, idx) in rows"
          :key="row.name + (row.detail || '')"
          :class="[
            'lb-row',
            {
              'is-featured': row.featured,
              'is-dim': hoveredName && hoveredName !== row.name
            }
          ]"
          @mouseenter="hoveredName = row.name"
          @mouseleave="hoveredName = ''"
        >
          <div class="lb-model">
            <span class="lb-name">{{ row.name }}</span>
            <span v-if="row.detail" class="lb-detail">{{ row.detail }}</span>
          </div>
          <div class="lb-track">
            <div
              class="lb-bar"
              :style="{
                width: `${barPercent(row.value)}%`,
                transitionDelay: isRevealed ? `${idx * 95}ms` : '0ms'
              }"
            ></div>
          </div>
          <span
            class="lb-value"
            :style="{ transitionDelay: isRevealed ? `${260 + idx * 95}ms` : '0ms' }"
          >
            {{ formatValue(row.value) }}
          </span>
        </div>
      </div>
    </div>

    <figcaption v-if="caption" class="ef-caption">{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  title: { type: String, default: 'Time to first audio, seconds' },
  subtitle: { type: String, default: '' },
  caption: { type: String, default: '' },
  ariaLabel: { type: String, default: 'Horizontal ranked bar chart.' },
  showAxis: { type: Boolean, default: false },
  axisMin: { type: Number, default: 0 },
  axisMax: { type: Number, default: 0 },
  decimals: { type: Number, default: 2 },
  unit: { type: String, default: '' },
  rows: {
    type: Array,
    default: () => [
      { name: 'Model A', detail: 'high thinking', value: 0.41 },
      { name: 'Our Model', detail: 'standalone', value: 0.55, featured: true },
      { name: 'Realtime v1', detail: 'max', value: 0.57 },
      { name: 'Speech-1.1', detail: 'high', value: 0.80 },
      { name: 'Voice-3', detail: 'thinking', value: 0.81 },
      { name: 'Omni-3.8', detail: 'minimal', value: 1.18 },
      { name: 'Live-2.1', detail: 'high', value: 1.21 },
      { name: 'Audio-3.0', detail: 'plus', value: 1.54 }
    ]
  }
});

const figRef = ref(null);
const isRevealed = ref(false);
const hoveredName = ref('');
let observer = null;

const computedMax = computed(() => {
  if (props.axisMax > 0) return props.axisMax;
  return Math.max(...props.rows.map((r) => r.value), 1);
});

const barPercent = (val) => Math.max(2, Math.min(100, (val / computedMax.value) * 100));
const formatValue = (val) => `${Number(val).toFixed(props.decimals)}${props.unit}`;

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
  margin: 2.2rem 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  color: #282828;
}

.ef-head {
  margin-bottom: 14px;
}

.ef-title {
  margin: 0;
  font-family: "Iowan Old Style", Charter, Georgia, "PingFang SC", serif;
  font-size: 20px;
  font-weight: 500;
  color: #1f1f1f;
}

.ef-subtitle {
  margin: 3px 0 0;
  font-size: 13px;
  color: #6b6b6b;
}

.lb-chart {
  width: 100%;
  font-size: 13px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}

.lb-axis,
.lb-row {
  display: grid;
  grid-template-columns: minmax(140px, 40%) minmax(0, 1fr) 3.5rem;
  align-items: center;
  gap: 12px;
}

.lb-axis {
  padding-bottom: 8px;
  color: #7c7c7a;
  font-size: 11px;
}

.lb-range {
  display: flex;
  justify-content: space-between;
}

.lb-rows {
  display: grid;
  gap: 10px;
}

.lb-row {
  transition: opacity 160ms ease;
}

.lb-row.is-dim {
  opacity: 0.4;
}

.lb-model {
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 7px;
}

.lb-name {
  color: #242424;
  font-weight: 500;
}

.lb-row.is-featured .lb-name {
  color: #0155bf;
  font-weight: 600;
}

.lb-detail {
  color: #8c8c8a;
  font-size: 11.5px;
}

.lb-track {
  height: 14px;
  border-radius: 2px;
  overflow: hidden;
}

.lb-bar {
  height: 100%;
  border-radius: 2px;
  background: #d0d0ce;
  transform-origin: left center;
  transform: scaleX(0);
  transition: transform 950ms cubic-bezier(.16, .84, .24, 1), background 160ms ease;
}

.lb-chart.is-revealed .lb-bar {
  transform: scaleX(1);
}

.lb-row:hover .lb-bar {
  background: #a9a9a7;
}

.lb-row.is-featured .lb-bar,
.lb-row.is-featured:hover .lb-bar {
  background: #0387e7;
}

.lb-value {
  text-align: right;
  color: #3f3f3d;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.8px;
  font-weight: 500;
  opacity: 0;
  transition: opacity 560ms ease;
}

.lb-chart.is-revealed .lb-value {
  opacity: 1;
}

.lb-row.is-featured .lb-value {
  color: #0155bf;
  font-weight: 600;
}

.ef-caption {
  max-width: 660px;
  margin: 14px auto 0;
  font-size: 13px;
  line-height: 1.5;
  color: #676767;
  text-align: left;
}

@media (max-width: 540px) {
  .lb-axis,
  .lb-row {
    grid-template-columns: minmax(110px, 44%) minmax(0, 1fr) 3rem;
    gap: 8px;
  }
}
</style>
