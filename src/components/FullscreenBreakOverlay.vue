<template>
  <Teleport to="body">
    <div class="overlay" ref="overlayEl">
      <!-- Animated background particles -->
      <div class="particles">
        <span v-for="i in 12" :key="i" class="particle" :style="particleStyle(i)"></span>
      </div>

      <div class="overlay-content">
        <!-- Header -->
        <div class="top-section">
          <div class="eyebrow-row">
            <span class="pulse-dot"></span>
            <span class="eyebrow-text">Break Time</span>
          </div>
          <h1 class="title">Step away &amp; recharge</h1>
          <p class="subtitle">Close your eyes, stretch, or grab some water.</p>
        </div>

        <!-- Big circular timer -->
        <div class="timer-section">
          <CircularBorderTimer
            :progress="store.breakProgress"
            :formatted-time="store.formattedBreak"
            :size="260"
          />
        </div>

        <!-- Controls -->
        <SnoozeExtendControls />

        <!-- Tip -->
        <p class="tip">{{ currentTip }}</p>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useBreakStore } from '../stores/breakStore'
import CircularBorderTimer from './CircularBorderTimer.vue'
import SnoozeExtendControls from './SnoozeExtendControls.vue'

const store = useBreakStore()
const overlayEl = ref<HTMLElement | null>(null)

const tips = [
  '💧 Drink a full glass of water.',
  '🧘 Take 5 deep belly breaths.',
  '👀 Look at something 20 feet away for 20 seconds.',
  '🚶 Stand up and walk around for a minute.',
  '🙆 Roll your shoulders and stretch your neck.',
  '🌿 Step outside and get some fresh air.',
]
const currentTip = tips[Math.floor(Math.random() * tips.length)]

function particleStyle(i: number) {
  const angle = (i / 12) * 360
  const delay = (i * 0.18).toFixed(2)
  const size = 3 + (i % 4)
  return {
    '--angle': `${angle}deg`,
    '--delay': `${delay}s`,
    '--size': `${size}px`,
  }
}

// Re-enter fullscreen if user hits Escape
function onFullscreenChange() {
  if (!document.fullscreenElement && store.isBreakActive) {
    setTimeout(() => {
      document.documentElement.requestFullscreen?.().catch(() => {})
    }, 300)
  }
}

// Block keyboard shortcuts during break (except allowed)
function onKeydown(e: KeyboardEvent) {
  if (store.isBreakActive) {
    // Allow: Tab, Enter, Space (for button interaction), Escape (handled above)
    const allowed = ['Tab', 'Enter', ' ', 'Escape']
    if (!allowed.includes(e.key)) {
      e.preventDefault()
      e.stopPropagation()
    }
  }
}

onMounted(() => {
  document.addEventListener('fullscreenchange', onFullscreenChange)
  document.addEventListener('keydown', onKeydown, true)
  overlayEl.value?.focus()
})

onUnmounted(() => {
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  document.removeEventListener('keydown', onKeydown, true)
})
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483647; /* max z-index */
  background: #09090f;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: overlay-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  overflow: hidden;
  outline: none;
}

@keyframes overlay-in {
  from { opacity: 0; transform: scale(1.04); }
  to   { opacity: 1; transform: scale(1); }
}

/* Particles */
.particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: rgba(245, 158, 11, 0.35);
  transform: rotate(var(--angle)) translateX(38vmin);
  animation: orbit 12s linear infinite;
  animation-delay: calc(var(--delay) * -1s);
}

.particle:nth-child(even) {
  background: rgba(124, 58, 237, 0.25);
  transform: rotate(var(--angle)) translateX(44vmin);
  animation-duration: 18s;
}

@keyframes orbit {
  from { opacity: 0.2; }
  50%  { opacity: 0.8; }
  to   { opacity: 0.2; }
}

/* Ambient glow */
.overlay::before {
  content: '';
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(245, 158, 11, 0.04) 0%, transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

/* Content */
.overlay-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  text-align: center;
  padding: 2rem 1.5rem;
  max-width: 480px;
  width: 100%;
}

.top-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.eyebrow-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.pulse-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #f59e0b;
  box-shadow: 0 0 12px #f59e0b, 0 0 24px rgba(245, 158, 11, 0.4);
  animation: pulse-anim 1.5s ease-in-out infinite;
}

@keyframes pulse-anim {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.5); opacity: 0.5; }
}

.eyebrow-text {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #f59e0b;
}

.title {
  font-size: clamp(1.8rem, 4vw, 2.75rem);
  font-weight: 700;
  color: #f8fafc;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.subtitle {
  font-size: 0.9rem;
  color: #475569;
  max-width: 320px;
}

.timer-section {
  display: flex;
  align-items: center;
  justify-content: center;
}

.tip {
  font-size: 0.8rem;
  color: #334155;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 999px;
  padding: 0.45rem 1.1rem;
  max-width: 340px;
}
</style>
