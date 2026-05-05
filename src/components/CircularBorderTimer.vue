<template>
  <div class="circular-timer">
    <svg class="ring-svg" viewBox="0 0 200 200">
      <!-- Track ring -->
      <circle
        class="ring-track"
        cx="100" cy="100" r="88"
      />
      <!-- Progress ring -->
      <circle
        class="ring-progress"
        cx="100" cy="100" r="88"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
      />
    </svg>
    <div class="inner">
      <div class="inner-time">{{ formattedTime }}</div>
      <div class="inner-label">remaining</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  progress: number    // 0 (done) → 1 (full)
  formattedTime: string
}>()

const RADIUS = 88
const circumference = 2 * Math.PI * RADIUS

// When progress=1 → dashOffset=0 (full ring drawn)
// When progress=0 → dashOffset=circumference (nothing drawn)
const dashOffset = computed(() => circumference * (1 - props.progress))
</script>

<style scoped>
.circular-timer {
  position: relative;
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring-svg {
  position: absolute;
  inset: 0;
  transform: rotate(-90deg);
  width: 100%;
  height: 100%;
}

.ring-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.05);
  stroke-width: 8;
}

.ring-progress {
  fill: none;
  stroke: #f59e0b;
  stroke-width: 8;
  stroke-linecap: round;
  filter: drop-shadow(0 0 8px rgba(245, 158, 11, 0.7));
  transition: stroke-dashoffset 1s linear;
}

.inner {
  position: relative;
  text-align: center;
}

.inner-time {
  font-size: 2rem;
  font-weight: 700;
  color: #f1f5f9;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.inner-label {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #475569;
  margin-top: 0.25rem;
}
</style>
