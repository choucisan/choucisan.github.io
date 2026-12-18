<template>
  <div class="visitor-vue-map-controls">
    <button
      class="about-visitor-map-summary"
      type="button"
      :aria-expanded="isDetailsOpen ? 'true' : 'false'"
      @click="isDetailsOpen = !isDetailsOpen"
    >
      <span>{{ summaryText }}</span>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 6l4 4 4-4" />
      </svg>
    </button>

    <ol v-if="isDetailsOpen && allLocations.length" class="about-visitor-map-list" :aria-label="resolvedLabels.listAria">
      <li
        v-for="item in allLocations"
        :key="item.key"
        :class="{ 'is-active': activeLocationKey === item.key }"
        @mouseenter="setActiveLocation(item.key)"
        @focusin="setActiveLocation(item.key)"
      >
        <button type="button" @click="setActiveLocation(item.key)">
          <span>{{ item.place }}</span>
          <strong>{{ formatNumber(item.visitors, numberLocale) }}</strong>
        </button>
      </li>
    </ol>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import {
  activeLocationKey,
  ensureVisitorMapLoaded,
  formatNumber,
  isDetailsOpen,
  mapStatus,
  normalizedLocations,
  setActiveLocation,
  totalVisitorCount
} from './visitorMapStore';

const NUMBER_LOCALES = {
  en: 'en-US',
  zh: 'zh-CN',
  ja: 'ja-JP',
  ko: 'ko-KR',
  de: 'de-DE',
  fr: 'fr-FR'
};

const DEFAULT_LABELS = {
  loading: 'Visitor map is loading.',
  unavailable: 'Visitor map is unavailable.',
  collecting: 'Collecting city-level visitor signals.',
  visitorSingular: 'visitor',
  visitorPlural: 'visitors',
  citySingular: 'city',
  cityPlural: 'cities',
  listAria: 'Visitor cities'
};

const props = defineProps({
  locale: {
    type: String,
    default: 'en'
  },
  labels: {
    type: Object,
    default: () => ({})
  }
});

const numberLocale = computed(() => NUMBER_LOCALES[props.locale] || 'en-US');
const resolvedLabels = computed(() => ({ ...DEFAULT_LABELS, ...(props.labels || {}) }));
const allLocations = computed(() => normalizedLocations.value);

const summaryText = computed(() => {
  const l = resolvedLabels.value;
  if (mapStatus.value === 'loading') return l.loading;
  if (mapStatus.value === 'error') return l.unavailable;
  const cityCount = allLocations.value.length;
  if (!cityCount) return l.collecting;
  const visitors = totalVisitorCount.value;
  const visitorUnit = visitors === 1 ? l.visitorSingular : l.visitorPlural;
  const cityUnit = cityCount === 1 ? l.citySingular : l.cityPlural;
  const compactJoin = ['zh', 'ja', 'ko'].includes(props.locale);
  const sep = compactJoin ? '' : ' ';
  return `${formatNumber(visitors, numberLocale.value)}${sep}${visitorUnit} · ${formatNumber(cityCount, numberLocale.value)}${sep}${cityUnit}`;
});

onMounted(() => {
  ensureVisitorMapLoaded();
});
</script>
