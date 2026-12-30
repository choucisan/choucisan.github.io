<template>
  <figure ref="figRef" class="ef-figure ef-wide">
    <div class="harness-stack ef-wide-stage" data-toc-collision>
      <!-- Top: Clean architecture diagram matching reference screenshot -->
      <svg
        class="harness-arch-svg"
        viewBox="0 0 860 218"
        role="img"
        aria-label="Full duplex architecture diagram with Voice, Video, and Screen feeding the Interaction Model, which coordinates three background agents."
      >
        <!-- Real-time dashed enclosure -->
        <rect x="12" y="8" width="510" height="194" rx="16" class="ha-dashed-box" />
        <rect x="406" y="194" width="66" height="16" fill="#ffffff" />
        <text x="439" y="203" text-anchor="middle" class="ha-note">real-time</text>

        <!-- Left Full duplex soft container -->
        <rect x="26" y="20" width="124" height="168" rx="12" class="ha-soft" />
        <text x="40" y="39" class="ha-group-title">Full duplex</text>

        <!-- Voice node -->
        <g :class="['ha-node', { 'is-active': voiceActive }]">
          <rect
            x="38"
            y="50"
            width="100"
            height="36"
            rx="9"
            :fill="voiceActive ? '#ebebea' : '#f4f4f3'"
          />
          <circle cx="57" cy="68" r="10" :fill="voiceActive ? '#4a4a48' : '#c6c6c4'" />
          <path
            d="M57 63.4a2 2 0 0 1 2 2v2.4a2 2 0 0 1-4 0v-2.4a2 2 0 0 1 2-2Zm-3.3 4.3a3.3 3.3 0 0 0 6.6 0M57 71v1.7"
            fill="none"
            stroke="#ffffff"
            stroke-width="1.3"
            stroke-linecap="round"
          />
          <text x="75" y="68" class="ha-node-label">Voice</text>
        </g>

        <!-- Video node -->
        <g :class="['ha-node', { 'is-active': videoActive }]">
          <rect
            x="38"
            y="95"
            width="100"
            height="36"
            rx="9"
            :fill="videoActive ? '#e9f6f0' : '#f4f4f3'"
          />
          <circle cx="57" cy="113" r="10" :fill="videoActive ? '#0e9972' : '#c6c6c4'" />
          <rect x="52" y="109.6" width="6.8" height="6.8" rx="1.4" fill="#ffffff" />
          <path d="M59.4 111.6L62.2 110v6l-2.8-1.6Z" fill="#ffffff" />
          <text x="75" y="113" class="ha-node-label">Video</text>
        </g>

        <!-- Screen node -->
        <g :class="['ha-node', { 'is-active': speakingActive }]">
          <rect
            x="38"
            y="140"
            width="100"
            height="36"
            rx="9"
            :fill="speakingActive ? '#eaf4fc' : '#f4f4f3'"
          />
          <circle cx="57" cy="158" r="10" :fill="speakingActive ? '#0387e7' : '#c6c6c4'" />
          <rect x="52" y="153.8" width="10" height="7" rx="1.5" fill="none" stroke="#ffffff" stroke-width="1.3" />
          <line x1="54.6" y1="162.8" x2="59.4" y2="162.8" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" />
          <text x="75" y="158" class="ha-node-label">Screen</text>
        </g>

        <!-- Wires: Full duplex -> Interaction Model -->
        <path d="M150 68 H306 Q316 68 316 78 V103 Q316 113 326 113 H342" class="ha-wire" />
        <line x1="150" y1="113" x2="342" y2="113" class="ha-wire" />
        <path d="M150 158 H306 Q316 158 316 148 V123 Q316 113 326 113 H342" class="ha-wire" />

        <!-- Subtle traveling signal pills on active wires -->
        <line
          v-if="voiceActive"
          :x1="162 + pulseA * 120"
          :x2="180 + pulseA * 120"
          y1="68"
          y2="68"
          stroke="#676767"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <line
          v-if="videoActive"
          :x1="162 + pulseB * 145"
          :x2="182 + pulseB * 145"
          y1="113"
          y2="113"
          stroke="#0e9972"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <line
          v-if="speakingActive"
          :x1="162 + pulseA * 120"
          :x2="180 + pulseA * 120"
          y1="158"
          y2="158"
          stroke="#0387e7"
          stroke-width="2.6"
          stroke-linecap="round"
        />

        <!-- Core Interaction Model block -->
        <rect x="344" y="88" width="156" height="50" rx="10" class="ha-core-box" />
        <text x="422" y="113" text-anchor="middle" class="ha-core-title">Interaction Model</text>

        <!-- Wires: Core -> Background agents -->
        <path d="M500 113 H526 Q536 113 536 103 V78 Q536 68 546 68 H714" class="ha-wire" />
        <line x1="500" y1="113" x2="714" y2="113" class="ha-wire" />
        <path d="M500 113 H526 Q536 113 536 123 V148 Q536 158 546 158 H714" class="ha-wire" />

        <text x="624" y="45" text-anchor="middle" class="ha-note">start, steer,</text>
        <text x="624" y="59" text-anchor="middle" class="ha-note">coordinate, stop</text>

        <!-- Background agents right soft container -->
        <rect x="702" y="20" width="144" height="168" rx="12" class="ha-soft" />
        <text x="774" y="39" text-anchor="middle" class="ha-group-title">Background agents</text>

        <g v-for="(ag, idx) in agentSlots" :key="ag.id">
          <rect
            x="714"
            :y="50 + idx * 45"
            width="120"
            height="36"
            rx="8"
            :class="['ha-agent-slot', { 'is-live': isLaneActive(ag.id) }]"
          />
          <text
            x="774"
            :y="68 + idx * 45"
            text-anchor="middle"
            :class="['ha-agent-text', { 'is-live': isLaneActive(ag.id) }]"
          >
            {{ ag.label }}
          </text>
        </g>
      </svg>

      <!-- Bottom: Activity timeline card matching reference screenshot -->
      <div class="harness-timeline-card">
        <div class="ht-header">
          <span class="ht-title">Activity timeline</span>
          <div class="ht-right-tools">
            <button class="ht-speed" type="button" @click="toggleSpeed">
              {{ speed }}×
            </button>
          </div>
        </div>

        <svg
          class="ht-svg"
          viewBox="0 0 820 278"
          role="img"
          aria-label="Multi-track activity timeline across Listening, Speaking, Watching, Tool calls, and Background Agents A, B, and C."
          @click="scrubFromClick"
        >
          <!-- Time pill above playhead -->
          <g :transform="`translate(${clampPillX(xOf(currentTime))}, 2)`">
            <rect x="-25" y="0" width="50" height="20" rx="5" fill="#1f1f1f" />
            <text x="0" y="10.5" text-anchor="middle" class="ht-time-pill">
              0:{{ currentTime < 10 ? '0' : '' }}{{ currentTime.toFixed(1) }}
            </text>
          </g>

          <!-- Vertical second ticks -->
          <g v-for="sec in [0, 2, 4, 6, 8, 10, 12, 14]" :key="`s-${sec}`">
            <line :x1="xOf(sec)" :x2="xOf(sec)" y1="42" y2="266" class="ht-tick-rule" />
            <text :x="xOf(sec) + 2" y="34" class="ht-ruler">{{ sec }}s</text>
          </g>

          <!-- Lanes -->
          <g v-for="(lane, idx) in lanes" :key="lane.id">
            <line x1="88" x2="804" :y1="laneY(idx) + 16" :y2="laneY(idx) + 16" class="ht-lane-rule" />
            <text x="0" :y="laneY(idx)" class="ht-lane-name">{{ lane.label }}</text>

            <!-- Audio waveform bars (Listening / Speaking) -->
            <template v-if="lane.kind === 'wave'">
              <g v-for="(seg, sIdx) in lane.segments" :key="`${lane.id}-${sIdx}`">
                <rect
                  :x="xOf(seg.start)"
                  :y="laneY(idx) - 11"
                  :width="Math.max(8, xOf(seg.end) - xOf(seg.start))"
                  height="22"
                  rx="6"
                  :fill="lane.wash"
                />
                <rect
                  :x="xOf(seg.start)"
                  :y="laneY(idx) - 10"
                  width="2.6"
                  height="20"
                  rx="1.3"
                  :fill="lane.color"
                />
                <rect
                  v-for="(amp, bIdx) in waveBars(seg.start, seg.end, idx + sIdx)"
                  :key="`wb-${bIdx}`"
                  :x="amp.x"
                  :y="laneY(idx) - amp.h / 2"
                  width="2"
                  :height="amp.h"
                  rx="1"
                  :fill="lane.color"
                  :fill-opacity="currentTime >= seg.start && currentTime <= seg.end ? 0.9 : 0.58"
                />
              </g>
            </template>

            <!-- Watching frame strip -->
            <template v-else-if="lane.kind === 'frames'">
              <g v-for="f in 22" :key="`frame-${f}`">
                <rect
                  :x="xOf((f - 1) * (duration / 22)) + 1.5"
                  :y="laneY(idx) - 10"
                  :width="(plotW / 22) - 3"
                  height="20"
                  rx="3"
                  :fill="f % 4 === 1 ? '#d7e8e1' : f % 3 === 0 ? '#dce8f5' : '#e8e8e6'"
                  stroke="#d2d2d0"
                  stroke-width="0.7"
                />
                <rect
                  :x="xOf((f - 1) * (duration / 22)) + 5"
                  :y="laneY(idx) - 5"
                  :width="(plotW / 22) - 10"
                  height="4"
                  rx="1"
                  fill="#ffffff"
                  fill-opacity="0.75"
                />
                <rect
                  :x="xOf((f - 1) * (duration / 22)) + 5"
                  :y="laneY(idx) + 2"
                  :width="((plotW / 22) - 10) * 0.65"
                  height="3"
                  rx="1"
                  fill="#9eb6ad"
                  fill-opacity="0.6"
                />
              </g>
            </template>

            <!-- Tool call event dots -->
            <template v-else-if="lane.kind === 'dots'">
              <circle
                v-for="(tVal, dIdx) in lane.events"
                :key="`dot-${dIdx}`"
                :cx="xOf(tVal)"
                :cy="laneY(idx)"
                :r="Math.abs(currentTime - tVal) < 0.45 ? 4.8 : 3.4"
                :fill="Math.abs(currentTime - tVal) < 0.45 ? '#0155bf' : '#9c9c9a'"
                class="ht-dot"
              />
            </template>

            <!-- Background agent soft magenta waveform strips -->
            <template v-else-if="lane.kind === 'agent'">
              <g v-for="(seg, sIdx) in lane.segments" :key="`${lane.id}-${sIdx}`">
                <rect
                  :x="xOf(seg.start)"
                  :y="laneY(idx) - 10"
                  :width="Math.max(10, xOf(seg.end) - xOf(seg.start))"
                  height="20"
                  rx="6"
                  fill="#f7e3f0"
                />
                <rect
                  :x="xOf(seg.start)"
                  :y="laneY(idx) - 9"
                  width="2.6"
                  height="18"
                  rx="1.3"
                  fill="#d63398"
                />
                <rect
                  v-for="(amp, bIdx) in waveBars(seg.start, seg.end, 30 + idx)"
                  :key="`ab-${bIdx}`"
                  :x="amp.x"
                  :y="laneY(idx) - amp.h * 0.35"
                  width="2"
                  :height="amp.h * 0.7"
                  rx="1"
                  fill="#d63398"
                  :fill-opacity="currentTime >= seg.start && currentTime <= seg.end ? 0.62 : 0.36"
                />
              </g>
            </template>
          </g>

          <!-- Vertical playhead -->
          <line :x1="xOf(currentTime)" :x2="xOf(currentTime)" y1="24" y2="268" class="ht-playhead" />
        </svg>

        <!-- Bottom-right minimal black-icon circular Play/Pause toggle -->
        <button
          class="ef-fab-play"
          type="button"
          :aria-label="isPlaying ? 'Pause timeline' : 'Play timeline'"
          @click="togglePlay"
        >
          <svg v-if="isPlaying" viewBox="0 0 16 16" aria-hidden="true">
            <rect x="4" y="3.2" width="2.8" height="9.6" rx="0.7" fill="currentColor" />
            <rect x="9.2" y="3.2" width="2.8" height="9.6" rx="0.7" fill="currentColor" />
          </svg>
          <svg v-else viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 3.4L12.6 8L5 12.6V3.4Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>

    <figcaption v-if="caption" class="ef-caption">{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

defineProps({
  caption: {
    type: String,
    default: 'Figure 2 (Demo). Full-duplex voice, live video/screen input, tool calls, and concurrent background agents synchronized on one timeline. Click anywhere on the timeline to scrub.'
  }
});

const duration = 15.6;
const plotLeft = 88;
const plotW = 716;

const xOf = (sec) => plotLeft + (sec / duration) * plotW;
const laneY = (idx) => 56 + idx * 32;
const clampPillX = (x) => Math.max(plotLeft + 26, Math.min(plotLeft + plotW - 26, x));

const lanes = [
  {
    id: 'listening',
    label: 'Listening',
    kind: 'wave',
    color: '#7c7e82',
    wash: '#ececeb',
    segments: [
      { start: 0.4, end: 3.5 },
      { start: 8.5, end: 10.8 },
      { start: 11.7, end: 12.3 },
      { start: 13.0, end: 14.3 }
    ]
  },
  {
    id: 'speaking',
    label: 'Speaking',
    kind: 'wave',
    color: '#3485d9',
    wash: '#e5f1fc',
    segments: [
      { start: 1.55, end: 1.9 },
      { start: 4.3, end: 8.6 },
      { start: 11.1, end: 12.8 },
      { start: 13.8, end: 14.1 }
    ]
  },
  {
    id: 'watching',
    label: 'Watching',
    kind: 'frames',
    segments: [{ start: 0, end: duration }]
  },
  {
    id: 'tools',
    label: 'Tool calls',
    kind: 'dots',
    events: [1.0, 4.9, 9.8, 10.2, 13.4]
  },
  {
    id: 'agent-a',
    label: 'Agent A',
    kind: 'agent',
    segments: [{ start: 2.35, end: 10.3 }]
  },
  {
    id: 'agent-b',
    label: 'Agent B',
    kind: 'agent',
    segments: [{ start: 3.7, end: 12.4 }]
  },
  {
    id: 'agent-c',
    label: 'Agent C',
    kind: 'agent',
    segments: [{ start: 7.3, end: 9.65 }]
  }
];

const agentSlots = [
  { id: 'agent-a', label: 'Agent A' },
  { id: 'agent-b', label: 'Agent B' },
  { id: 'agent-c', label: 'Agent C' }
];

const waveBars = (start, end, seed) => {
  const x0 = xOf(start) + 6;
  const x1 = xOf(end) - 4;
  const bars = [];
  let idx = 0;
  for (let x = x0; x < x1; x += 4) {
    const v = Math.abs(Math.sin((idx + 1) * 1.37 + seed * 2.1) * Math.cos((idx + 2) * 0.63 + seed));
    bars.push({ x: Number(x.toFixed(1)), h: Number((3 + v * 13).toFixed(1)) });
    idx += 1;
  }
  return bars;
};

const figRef = ref(null);
const currentTime = ref(1.8);
const isPlaying = ref(false);
const userPaused = ref(false);
const speed = ref(0.35);
let rafId = null;
let lastTs = 0;

const isLaneActive = (id) => {
  const lane = lanes.find((l) => l.id === id);
  if (!lane || !lane.segments) return false;
  return lane.segments.some((s) => currentTime.value >= s.start && currentTime.value <= s.end);
};

const voiceActive = computed(() => isLaneActive('listening'));
const speakingActive = computed(() => isLaneActive('speaking'));
const videoActive = computed(() => true);
const pulseA = computed(() => (currentTime.value * 0.55) % 1);
const pulseB = computed(() => (currentTime.value * 0.42 + 0.35) % 1);

const stopRaf = () => {
  isPlaying.value = false;
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
};

const tick = (ts) => {
  if (!isPlaying.value) return;
  if (!lastTs) lastTs = ts;
  const dt = Math.min((ts - lastTs) / 1000, 0.08);
  lastTs = ts;
  const next = currentTime.value + dt * speed.value * 2.4;
  currentTime.value = next >= duration ? 0 : next;
  rafId = window.requestAnimationFrame(tick);
};

const startRaf = () => {
  if (isPlaying.value) return;
  isPlaying.value = true;
  lastTs = 0;
  rafId = window.requestAnimationFrame(tick);
};

const togglePlay = () => {
  if (isPlaying.value) {
    userPaused.value = true;
    stopRaf();
  } else {
    userPaused.value = false;
    startRaf();
  }
};

const toggleSpeed = () => {
  speed.value = speed.value === 0.35 ? 0.75 : 0.35;
};

const scrubFromClick = (event) => {
  const svg = event.currentTarget;
  const rect = svg.getBoundingClientRect();
  const relX = ((event.clientX - rect.left) / rect.width) * 820;
  const sec = Math.max(0, Math.min(duration, ((relX - plotLeft) / plotW) * duration));
  currentTime.value = sec;
};

const syncViewportPlayback = () => {
  if (!figRef.value) return;
  const rect = figRef.value.getBoundingClientRect();
  const inView = rect.top < window.innerHeight + 60 && rect.bottom > -60;
  if (inView && !userPaused.value) {
    startRaf();
  } else if (!inView) {
    stopRaf();
  }
};

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  syncViewportPlayback();
  window.addEventListener('scroll', syncViewportPlayback, { passive: true });
  window.addEventListener('resize', syncViewportPlayback, { passive: true });
});

onBeforeUnmount(() => {
  stopRaf();
  window.removeEventListener('scroll', syncViewportPlayback);
  window.removeEventListener('resize', syncViewportPlayback);
});
</script>

<style scoped>
.ef-figure {
  margin: 2.2rem 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  color: #282828;
}

.harness-stack {
  display: grid;
  gap: 16px;
}

.harness-arch-svg {
  width: 100%;
  height: auto;
  display: block;
  overflow: visible;
}

.ha-dashed-box {
  fill: none;
  stroke: #d6d6d4;
  stroke-width: 1.1;
  stroke-dasharray: 5 5;
}

.ha-soft {
  fill: #f8f8f7;
}

.ha-group-title {
  fill: #1f1f1f;
  font-size: 13px;
  font-weight: 560;
  dominant-baseline: central;
}

.ha-node-label {
  fill: #1f1f1f;
  font-size: 13px;
  font-weight: 500;
  dominant-baseline: central;
}

.ha-wire {
  fill: none;
  stroke: #bdbdbb;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ha-core-box {
  fill: #eef3fb;
}

.ha-core-title {
  fill: #1f1f1f;
  font-size: 13px;
  font-weight: 550;
  dominant-baseline: central;
}

.ha-note {
  fill: #676767;
  font-size: 11.5px;
  dominant-baseline: central;
}

.ha-agent-slot {
  fill: #ffffff;
  stroke: #d4d4d2;
  stroke-width: 1.1;
  stroke-dasharray: 4 4;
  transition: fill 200ms ease, stroke 200ms ease;
}

.ha-agent-slot.is-live {
  fill: #f9eaf4;
  stroke: #d63398;
  stroke-dasharray: none;
}

.ha-agent-text {
  fill: #9a9a98;
  font-size: 11.8px;
  dominant-baseline: central;
  transition: fill 200ms ease;
}

.ha-agent-text.is-live {
  fill: #9c1f6e;
  font-weight: 550;
}

.harness-timeline-card {
  position: relative;
  padding: 16px 18px 44px;
  border-radius: 14px;
  background: #f8f8f7;
}

.ht-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.ht-title {
  font-size: 13px;
  font-weight: 500;
  color: #282828;
}

.ht-speed {
  appearance: none;
  border: 0;
  background: #eaeae8;
  color: #282828;
  border-radius: 999px;
  padding: 4px 10px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}

.ht-speed:hover {
  background: #dededc;
}

.ht-svg {
  width: 100%;
  height: auto;
  display: block;
  cursor: pointer;
  overflow: visible;
  font-variant-numeric: tabular-nums;
}

.ht-time-pill {
  fill: #ffffff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10.8px;
  font-weight: 500;
  dominant-baseline: central;
}

.ht-ruler {
  fill: #8d8d8b;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
}

.ht-tick-rule,
.ht-lane-rule {
  stroke: rgba(40, 40, 40, 0.075);
  stroke-width: 1;
}

.ht-lane-name {
  fill: #3a3a38;
  font-size: 12.6px;
  font-weight: 500;
  dominant-baseline: central;
}

.ht-dot {
  transition: r 180ms ease, fill 180ms ease;
}

.ht-playhead {
  stroke: #5a5a58;
  stroke-width: 1.2;
}

.ef-fab-play {
  position: absolute;
  right: 14px;
  bottom: 12px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  background: #eaeae8;
  color: #1f1f1f;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 160ms ease, transform 160ms ease;
}

.ef-fab-play:hover {
  background: #dededc;
  transform: scale(1.05);
}

.ef-fab-play svg {
  width: 14px;
  height: 14px;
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
