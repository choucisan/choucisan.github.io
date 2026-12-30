<template>
  <figure ref="figRef" class="ef-figure ef-wide">
    <div class="pd-stage ef-wide-stage" data-toc-collision>
      <svg
        class="pd-svg"
        viewBox="0 0 980 296"
        role="img"
        :aria-label="ariaLabel"
      >
        <!-- Row labels -->
        <g class="pd-labels">
          <text x="0" y="34">Caller</text>
          <text x="0" y="86">Interaction model</text>
          <text x="0" y="138">Radix tree</text>
        </g>

        <!-- Vertical frame columns (14 × 200ms) -->
        <g>
          <g
            v-for="i in totalFrames"
            :key="`col-${i}`"
            class="pd-col-hit"
            @click="selectFrame(i - 1)"
          >
            <line
              :x1="colX(i - 1)"
              :x2="colX(i - 1)"
              y1="6"
              y2="160"
              class="pd-gridline"
            />
          </g>
          <line :x1="colX(totalFrames)" :x2="colX(totalFrames)" y1="6" y2="160" class="pd-gridline" />
        </g>

        <!-- Smooth sliding active column highlight -->
        <rect
          :x="colX(activeFrame)"
          y="6"
          :width="colW"
          height="154"
          rx="8"
          class="pd-active-col"
        />

        <!-- Cached prefix capsule on Radix tree (encloses frames 0..3 AND blue call token cleanly!) -->
        <g :class="['pd-reveal', { 'is-hidden': activeFrame < callFrame }]">
          <rect
            :x="cachePillX"
            y="117"
            :width="cachePillW"
            height="42"
            rx="21"
            class="pd-cache-pill"
          />
          <text :x="cachePillX + cachePillW * 0.32" y="177" text-anchor="middle" class="pd-cache-label">
            cached
          </text>
        </g>

        <!-- Row 1: Caller speech tokens -->
        <g v-for="cell in callerCells" :key="`caller-${cell.frame}`">
          <g :class="['pd-reveal', { 'is-hidden': cell.frame > activeFrame }]">
            <rect
              :x="colX(cell.frame) + 4"
              y="18"
              :width="colW - 8"
              height="32"
              rx="8"
              class="pd-caller-rect"
            />
            <text
              :x="colX(cell.frame) + colW / 2"
              y="34"
              text-anchor="middle"
              class="pd-caller-text"
            >
              {{ cell.text }}
            </text>
          </g>
        </g>

        <!-- Row 2: Interaction model continuous speech -->
        <g v-for="cell in modelCells" :key="`model-${cell.frame}`">
          <g :class="['pd-reveal', { 'is-hidden': cell.frame > activeFrame }]">
            <rect
              :x="colX(cell.frame) + 4"
              y="70"
              :width="colW - 8"
              height="32"
              rx="8"
              :class="cell.kind === 'silent' ? 'pd-silent-rect' : 'pd-said-rect'"
            />
            <circle
              v-if="cell.kind === 'silent'"
              :cx="colX(cell.frame) + colW / 2"
              cy="86"
              r="2.6"
              class="pd-silent-dot"
            />
            <text
              v-else
              :x="colX(cell.frame) + colW / 2"
              y="86"
              text-anchor="middle"
              class="pd-said-text"
            >
              {{ cell.text }}
            </text>
          </g>
        </g>

        <!-- Row 3: Radix tree backbone with crisp air gaps around dots & pills -->
        <g>
          <!-- Leading stub before frame 0 dot -->
          <line
            v-if="activeFrame >= 0"
            :x1="colX(0) + 12"
            :x2="colX(0) + colW / 2 - 9"
            y1="138"
            y2="138"
            class="pd-edge"
          />

          <!-- Segments between frame (f-1) and frame f, strictly respecting pill clearances -->
          <template v-for="f in totalFrames - 1" :key="`seg-${f}`">
            <line
              v-if="f <= activeFrame && edgeEndX(f) > edgeStartX(f - 1)"
              :x1="edgeStartX(f - 1)"
              :x2="edgeEndX(f)"
              y1="138"
              y2="138"
              class="pd-edge"
            />
          </template>

          <!-- Blue dots at non-pill frames -->
          <template v-for="i in totalFrames" :key="`dot-${i}`">
            <circle
              v-if="i - 1 <= activeFrame && i - 1 !== callFrame && i - 1 !== resultFrame"
              :cx="frameCenterX(i - 1)"
              cy="138"
              r="4.3"
              class="pd-node"
            />
          </template>

          <!-- Cobalt pill: call token at frame 4 (clean gap on both sides!) -->
          <g :class="['pd-reveal', { 'is-hidden': activeFrame < callFrame }]">
            <rect
              :x="callCenterX - callPillHalfW"
              y="125"
              :width="callPillHalfW * 2"
              height="26"
              rx="13"
              class="pd-call-pill"
            />
            <text :x="callCenterX" y="138" text-anchor="middle" class="pd-badge-text">
              call token
            </text>
          </g>

          <!-- Emerald pill: tool result at frame 10 (clean gap on both sides!) -->
          <g :class="['pd-reveal', { 'is-hidden': activeFrame < resultFrame }]">
            <rect
              :x="resultCenterX - resultPillHalfW"
              y="125"
              :width="resultPillHalfW * 2"
              height="26"
              rx="13"
              class="pd-result-pill"
            />
            <text :x="resultCenterX" y="138" text-anchor="middle" class="pd-badge-text">
              tool result
            </text>
          </g>
        </g>

        <!-- Vertical stem down from call token center to forked box -->
        <g :class="['pd-reveal', { 'is-hidden': activeFrame < callFrame + 1 }]">
          <line :x1="callCenterX" :x2="callCenterX" y1="156" y2="171" class="pd-stem" />
          <circle :cx="callCenterX" cy="179" r="4.2" class="pd-node" />
          <line :x1="callCenterX" :x2="callCenterX" y1="187" y2="201" class="pd-stem" />

          <!-- Fork writes the tool call box (aligned directly below call token) -->
          <rect x="322" y="203" width="218" height="84" rx="12" class="pd-fork-box" />
          <text x="338" y="224" class="pd-fork-title">Fork writes the tool call</text>
          <text x="338" y="247" class="pd-code">{{ jsonLine1 }}</text>
          <text x="338" y="266" class="pd-code">{{ jsonLine2 }}</text>
        </g>

        <!-- Arrow -> Tool runs box -->
        <g :class="['pd-reveal', { 'is-hidden': activeFrame < toolStart }]">
          <line x1="546" x2="564" y1="245" y2="245" class="pd-arrow" />
          <path d="M 559 240 L 565 245 L 559 250" class="pd-arrow" />

          <rect x="570" y="209" width="90" height="72" rx="12" class="pd-tool-box" />
          <text x="615" y="231" text-anchor="middle" class="pd-tool-title">Tool runs</text>

          <g v-if="activeFrame < resultFrame">
            <circle cx="615" cy="257" r="9.5" class="pd-spinner" />
          </g>
          <g v-else>
            <circle cx="615" cy="257" r="10.5" class="pd-done-bg" />
            <path d="M 610.5 257 L 613.8 260.4 L 620 253.8" class="pd-done-check" />
          </g>
        </g>

        <!-- Green result pill "Friday" + return arrow straight up into tool result center -->
        <g :class="['pd-reveal', { 'is-hidden': activeFrame < resultFrame }]">
          <line x1="664" x2="677" y1="245" y2="245" class="pd-return" />
          <rect x="679" y="232" width="70" height="26" rx="13" class="pd-res-chip" />
          <text x="714" y="245" text-anchor="middle" class="pd-res-chip-text">“Friday”</text>
          <path
            :d="`M 751 245 H ${resultCenterX - 8} Q ${resultCenterX} 245 ${resultCenterX} 237 V 157`"
            class="pd-return"
          />
          <path
            :d="`M ${resultCenterX - 5} 163 L ${resultCenterX} 156 L ${resultCenterX + 5} 163`"
            class="pd-return"
          />
        </g>
      </svg>

      <!-- Minimal bottom-right circular dark-icon Play/Pause toggle -->
      <button
        class="ef-fab-play"
        type="button"
        :aria-label="isPlaying ? 'Pause animation' : 'Play animation'"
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

    <figcaption v-if="caption" class="ef-caption">{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

defineProps({
  caption: {
    type: String,
    default: 'Figure 1 (Demo). The interaction model never stops to write the tool call: it spends one call token while a zero-copy fork of the cached radix tree writes and runs the tool asynchronously, returning “Friday” directly into the stream.'
  },
  ariaLabel: {
    type: String,
    default: 'Animated parallel decoding diagram on a shared radix tree.'
  }
});

const totalFrames = 14;
const leftOffset = 148;
const colW = 59;
const callFrame = 4;
const toolStart = 7;
const resultFrame = 10;

const callPillHalfW = 37;
const resultPillHalfW = 38;
const pillAirGap = 6;
const dotAirGap = 9;

const colX = (frame) => leftOffset + frame * colW;
const frameCenterX = (frame) => colX(frame) + colW / 2;

const callCenterX = frameCenterX(callFrame);
const resultCenterX = frameCenterX(resultFrame);

// Cached gray capsule wraps frames 0..3 AND encloses the blue call token pill completely with ~8px margin
const cachePillX = colX(0) + 2;
const cachePillW = (callCenterX + callPillHalfW + 8) - cachePillX;

const clearanceOf = (frame) => {
  if (frame === callFrame) return callPillHalfW + pillAirGap;
  if (frame === resultFrame) return resultPillHalfW + pillAirGap;
  return dotAirGap;
};

const edgeStartX = (frame) => frameCenterX(frame) + clearanceOf(frame);
const edgeEndX = (frame) => frameCenterX(frame) - clearanceOf(frame);

const jsonLine1 = '{"name": "get_order",';
const jsonLine2 = ' "args": {"id": "W123"}}';

const callerCells = [
  { frame: 0, text: 'Where’s' },
  { frame: 1, text: 'my' },
  { frame: 2, text: 'order?' }
];

const modelCells = [
  { frame: 0, kind: 'silent' },
  { frame: 1, kind: 'silent' },
  { frame: 2, kind: 'silent' },
  { frame: 3, text: 'Let', kind: 'said' },
  { frame: 4, text: 'me', kind: 'said' },
  { frame: 5, text: 'check…', kind: 'said' },
  { frame: 6, text: 'one', kind: 'said' },
  { frame: 7, text: 'moment', kind: 'said' },
  { frame: 8, text: 'please.', kind: 'said' },
  { frame: 9, kind: 'silent' },
  { frame: 10, kind: 'silent' },
  { frame: 11, text: 'It', kind: 'said' },
  { frame: 12, text: 'ships', kind: 'said' },
  { frame: 13, text: 'Friday.', kind: 'said' }
];

const figRef = ref(null);
const activeFrame = ref(0);
const isPlaying = ref(false);
const userPaused = ref(false);
let timer = null;
let holdTicks = 0;

const stopTimer = () => {
  if (timer) {
    window.clearInterval(timer);
    timer = null;
  }
  isPlaying.value = false;
};

const startTimer = () => {
  if (timer) return;
  isPlaying.value = true;
  timer = window.setInterval(() => {
    if (activeFrame.value < totalFrames - 1) {
      activeFrame.value += 1;
      holdTicks = 0;
    } else {
      holdTicks += 1;
      if (holdTicks >= 4) {
        activeFrame.value = 0;
        holdTicks = 0;
      }
    }
  }, 620);
};

const togglePlay = () => {
  if (isPlaying.value) {
    userPaused.value = true;
    stopTimer();
  } else {
    userPaused.value = false;
    if (activeFrame.value >= totalFrames - 1) activeFrame.value = 0;
    startTimer();
  }
};

const selectFrame = (frame) => {
  userPaused.value = true;
  stopTimer();
  activeFrame.value = frame;
};

const syncViewportPlayback = () => {
  if (!figRef.value) return;
  const rect = figRef.value.getBoundingClientRect();
  const inView = rect.top < window.innerHeight + 60 && rect.bottom > -60;
  if (inView && !userPaused.value) {
    startTimer();
  } else if (!inView) {
    stopTimer();
  }
};

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    activeFrame.value = totalFrames - 1;
    return;
  }
  syncViewportPlayback();
  window.addEventListener('scroll', syncViewportPlayback, { passive: true });
  window.addEventListener('resize', syncViewportPlayback, { passive: true });
});

onBeforeUnmount(() => {
  stopTimer();
  window.removeEventListener('scroll', syncViewportPlayback);
  window.removeEventListener('resize', syncViewportPlayback);
});
</script>

<style scoped>
.ef-figure {
  margin: 2.2rem 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  color: #242424;
}

.pd-stage {
  position: relative;
  padding: 6px 0 12px;
}

.pd-svg {
  width: 100%;
  height: auto;
  display: block;
  overflow: visible;
  font-variant-numeric: tabular-nums;
}

.pd-labels text {
  fill: #242424;
  font-size: 14px;
  font-weight: 500;
  dominant-baseline: central;
}

.pd-col-hit {
  cursor: pointer;
}

.pd-gridline {
  stroke: rgba(40, 40, 40, 0.08);
  stroke-width: 1;
}

.pd-active-col {
  fill: rgba(3, 135, 231, 0.085);
  transition: x 260ms cubic-bezier(.22, 1, .36, 1);
  pointer-events: none;
}

.pd-reveal {
  transition: opacity 240ms ease;
}

.pd-reveal.is-hidden {
  opacity: 0;
  pointer-events: none;
}

.pd-cache-pill {
  fill: #efefed;
}

.pd-cache-label {
  fill: #6e6e6c;
  font-size: 12.5px;
  font-weight: 480;
}

.pd-caller-rect {
  fill: #ededeb;
}

.pd-caller-text {
  fill: #242424;
  font-size: 12.4px;
  font-weight: 500;
  dominant-baseline: central;
}

.pd-said-rect {
  fill: #2c2c2c;
}

.pd-said-text {
  fill: #ffffff;
  font-size: 12.2px;
  font-weight: 550;
  dominant-baseline: central;
}

.pd-silent-rect {
  fill: #ffffff;
  stroke: #d4d4d2;
  stroke-width: 1;
}

.pd-silent-dot {
  fill: #b4b4b2;
}

.pd-edge {
  stroke: #3b82d6;
  stroke-width: 2.9;
  stroke-linecap: round;
}

.pd-node {
  fill: #3b82d6;
}

.pd-call-pill {
  fill: #1b52b8;
}

.pd-result-pill {
  fill: #2f7d5d;
}

.pd-badge-text {
  fill: #ffffff;
  font-size: 12px;
  font-weight: 600;
  dominant-baseline: central;
}

.pd-stem {
  stroke: #3b82d6;
  stroke-width: 2.3;
  stroke-linecap: round;
}

.pd-fork-box {
  fill: #eef5fc;
}

.pd-fork-title {
  fill: #1f1f1f;
  font-size: 12.6px;
  font-weight: 650;
  dominant-baseline: central;
}

.pd-code {
  fill: #242424;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.6px;
  font-weight: 500;
  dominant-baseline: central;
}

.pd-arrow {
  fill: none;
  stroke: #242424;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pd-tool-box {
  fill: #ffffff;
  stroke: #dcdcd9;
  stroke-width: 1.1;
}

.pd-tool-title {
  fill: #1f1f1f;
  font-size: 12.6px;
  font-weight: 650;
  dominant-baseline: central;
}

.pd-spinner {
  fill: none;
  stroke: #9e9e9c;
  stroke-width: 2;
  stroke-dasharray: 28 50;
  transform-box: fill-box;
  transform-origin: center;
  animation: ef-spin 0.9s linear infinite;
}

@keyframes ef-spin {
  to {
    transform: rotate(360deg);
  }
}

.pd-done-bg {
  fill: #2f7d5d;
}

.pd-done-check {
  fill: none;
  stroke: #ffffff;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pd-res-chip {
  fill: #e7f4ee;
}

.pd-res-chip-text {
  fill: #25684d;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.2px;
  font-weight: 550;
  dominant-baseline: central;
}

.pd-return {
  fill: none;
  stroke: #2f7d5d;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ef-fab-play {
  position: absolute;
  right: 4px;
  bottom: 4px;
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
  color: #626260;
  text-align: left;
}
</style>
