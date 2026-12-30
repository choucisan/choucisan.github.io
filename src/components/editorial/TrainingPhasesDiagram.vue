<template>
  <figure class="ef-figure ef-wide">
    <div class="ef-head">
      <div>
        <p v-if="title" class="ef-title">{{ title }}</p>
        <p v-if="subtitle" class="ef-subtitle">{{ subtitle }}</p>
      </div>
    </div>

    <div class="phases-board ef-wide-stage is-medium" data-toc-collision role="region" :aria-label="ariaLabel">
      <div class="phases-row">
        <template v-for="(phase, idx) in phases" :key="phase.id">
          <button
            type="button"
            :class="[
              'phase-card',
              {
                'is-selected': selectedId === phase.id,
                'is-accent': phase.accent
              }
            ]"
            @click="selectedId = phase.id"
          >
            <span class="phase-name">
              <span class="phase-num">{{ idx + 1 }}.</span> {{ phase.name }}
            </span>
            <span class="phase-detail">{{ phase.summary }}</span>

            <span v-if="phase.checkpoint" :class="['phase-ckpt', { 'is-accent': phase.accent }]">
              <span class="phase-ckpt-stem" aria-hidden="true">↓</span>
              <span class="phase-ckpt-badge">{{ phase.checkpoint }}</span>
            </span>
          </button>

          <div v-if="idx < phases.length - 1" class="phase-arrow" aria-hidden="true">
            <svg viewBox="0 0 36 14">
              <line x1="0" y1="7" x2="33" y2="7" />
              <path d="M 28 3 L 34 7 L 28 11" />
            </svg>
          </div>
        </template>
      </div>

      <!-- Interactive detail drawer for the selected phase -->
      <div v-if="selectedPhase" class="phase-inspector">
        <div class="phase-inspector-head">
          <span class="phase-inspector-title">{{ selectedPhase.name }}</span>
          <span v-if="selectedPhase.checkpoint" class="phase-inspector-tag">{{ selectedPhase.checkpoint }}</span>
        </div>
        <p class="phase-inspector-body">{{ selectedPhase.note }}</p>
        <div class="phase-inspector-meta">
          <span><strong>Objective:</strong> {{ selectedPhase.objective }}</span>
          <span><strong>Data / Signal:</strong> {{ selectedPhase.data }}</span>
        </div>
      </div>
    </div>

    <figcaption v-if="caption" class="ef-caption">{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  title: { type: String, default: 'Phases of training' },
  subtitle: { type: String, default: 'Click any phase to inspect its training objective and output checkpoint' },
  caption: {
    type: String,
    default: 'Figure 6 (Demo). Three-stage LLM training pipeline highlighting where the Base checkpoint branches off prior to SFT / midtraining and reinforcement learning.'
  },
  ariaLabel: { type: String, default: 'Interactive training phases diagram from pretraining to SFT and RL.' },
  phases: {
    type: Array,
    default: () => [
      {
        id: 'pretrain',
        name: 'Pretraining',
        summary: 'Next-token prediction on raw web and multimodal corpora',
        checkpoint: 'Base Checkpoint',
        accent: true,
        objective: 'Autoregressive cross-entropy over trillions of tokens',
        data: 'Filtered web text, code, math, scientific papers & multimodal streams',
        note: 'The Base model captures broad world knowledge and in-context completion behavior before any chat template or assistant persona is imposed.'
      },
      {
        id: 'sft',
        name: 'SFT / Midtraining',
        summary: 'Supervised fine-tuning on chat, reasoning, and agentic traces',
        checkpoint: '',
        accent: false,
        objective: 'Next-token prediction masked to assistant turns and tool calls',
        data: 'Curated dialogues, long-context tasks, verified code & tool trajectories',
        note: 'Teaches structured instruction following, multi-turn formatting, and reliable schema adherence before online reward optimization.'
      },
      {
        id: 'rl',
        name: 'Reinforcement Learning',
        summary: 'Reward-based training on the model’s own rollouts',
        checkpoint: 'Post-Trained Model',
        accent: false,
        objective: 'Policy optimization (e.g. GRPO / DAPO) with verifiable & preference rewards',
        data: 'On-policy rollouts graded by unit tests, formal verifiers, and rubrics',
        note: 'Sharpens deep search, calibration, and self-correction by directly rewarding end-to-end task outcomes.'
      }
    ]
  }
});

const selectedId = ref(props.phases[0]?.id || '');
const selectedPhase = computed(() => props.phases.find((p) => p.id === selectedId.value) || props.phases[0]);
</script>

<style scoped>
.ef-figure {
  margin: 2.2rem 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  color: #282828;
}

.ef-head {
  max-width: 660px;
  margin: 0 auto 14px;
  text-align: left;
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

.phases-board {
  display: grid;
  gap: 16px;
}

.phases-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 34px minmax(0, 1fr) 34px minmax(0, 1fr);
  align-items: start;
  gap: 4px;
}

.phase-card {
  appearance: none;
  text-align: left;
  width: 100%;
  padding: 14px 14px 16px;
  border: 1px solid #e2e2e0;
  border-radius: 10px;
  background: #ffffff;
  color: #282828;
  font: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: border-color 180ms ease, background 180ms ease;
}

.phase-card:hover {
  border-color: #a8a8a6;
}

.phase-card.is-accent {
  border-color: rgba(1, 85, 191, 0.36);
  background: rgba(1, 85, 191, 0.035);
}

.phase-card.is-selected {
  border-color: #0155bf;
  box-shadow: 0 0 0 1px rgba(1, 85, 191, 0.16);
}

.phase-name {
  font-size: 14px;
  font-weight: 600;
  color: #1f1f1f;
}

.phase-card.is-accent .phase-name {
  color: #0155bf;
}

.phase-num {
  color: #8c8c8a;
  font-weight: 500;
  margin-right: 2px;
}

.phase-detail {
  font-size: 12.5px;
  line-height: 1.45;
  color: #676767;
}

.phase-ckpt {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: #555553;
}

.phase-ckpt-stem {
  color: #9a9a98;
}

.phase-ckpt-badge {
  padding: 2px 8px;
  border-radius: 999px;
  background: #f3f3f2;
  border: 1px solid #e2e2e0;
  font-weight: 500;
}

.phase-ckpt.is-accent .phase-ckpt-badge {
  background: rgba(1, 85, 191, 0.1);
  border-color: rgba(1, 85, 191, 0.28);
  color: #0155bf;
}

.phase-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 76px;
}

.phase-arrow svg {
  width: 30px;
  height: 14px;
  fill: none;
  stroke: #9e9e9c;
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.phase-inspector {
  padding: 14px 16px;
  border-radius: 10px;
  background: #f8f8f7;
  border: 1px solid #ebebea;
}

.phase-inspector-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.phase-inspector-title {
  font-size: 13.5px;
  font-weight: 600;
  color: #1f1f1f;
}

.phase-inspector-tag {
  font-size: 11.5px;
  padding: 2px 8px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #dededc;
  color: #0155bf;
}

.phase-inspector-body {
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.55;
  color: #4f4f4f;
}

.phase-inspector-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  font-size: 12px;
  color: #676767;
}

.phase-inspector-meta strong {
  color: #282828;
  font-weight: 600;
}

.ef-caption {
  max-width: 660px;
  margin: 12px auto 0;
  font-size: 13px;
  line-height: 1.5;
  color: #676767;
  text-align: left;
}

@media (max-width: 720px) {
  .phases-row {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .phase-arrow {
    height: 18px;
    transform: rotate(90deg);
  }
}
</style>
