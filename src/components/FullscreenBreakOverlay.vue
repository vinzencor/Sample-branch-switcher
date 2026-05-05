<template>
  <div class="overlay">
    <div class="overlay-content">
      <div class="top-text">
        <p class="overlay-eyebrow">Break Time</p>
        <h1 class="overlay-title">Step away & recharge</h1>
        <p class="overlay-sub">Close your eyes, stretch, or grab some water.</p>
      </div>

      <CircularBorderTimer
        :progress="store.breakProgress"
        :formatted-time="store.formattedBreak"
      />

      <SnoozeExtendControls />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBreakStore } from '../stores/breakStore'
import CircularBorderTimer from './CircularBorderTimer.vue'
import SnoozeExtendControls from './SnoozeExtendControls.vue'

const store = useBreakStore()
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(9, 9, 15, 0.97);
  backdrop-filter: blur(16px);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fade-in 0.4s ease;
}

@keyframes fade-in {
  from { opacity: 0; transform: scale(0.97); }
  to   { opacity: 1; transform: scale(1); }
}

.overlay-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.5rem;
  text-align: center;
  padding: 2rem;
}

.overlay-eyebrow {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #f59e0b;
  margin-bottom: 0.5rem;
}

.overlay-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #f1f5f9;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.overlay-sub {
  font-size: 0.9rem;
  color: #475569;
}
</style>
