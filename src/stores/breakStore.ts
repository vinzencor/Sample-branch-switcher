import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBreakStore = defineStore('break', () => {
  const breakDuration = ref(5)   // minutes
  const breakInterval = ref(25)  // minutes
  const intervalCountdown = ref(0) // seconds until next break
  const breakCountdown = ref(0)    // seconds remaining in current break
  const isBreakActive = ref(false)
  const isRunning = ref(false)
  let _timer: ReturnType<typeof setInterval> | null = null

  const formattedInterval = computed(() => {
    const v = intervalCountdown.value
    return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`
  })

  const formattedBreak = computed(() => {
    const v = breakCountdown.value
    return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`
  })

  // 1 → 0 as break countdown depletes
  const breakProgress = computed(() => {
    const total = breakDuration.value * 60
    return total === 0 ? 0 : breakCountdown.value / total
  })

  // 1 → 0 as interval countdown depletes
  const intervalProgress = computed(() => {
    const total = breakInterval.value * 60
    return total === 0 ? 0 : intervalCountdown.value / total
  })

  function _tick() {
    if (isBreakActive.value) {
      if (breakCountdown.value > 0) {
        breakCountdown.value--
      } else {
        isBreakActive.value = false
        intervalCountdown.value = breakInterval.value * 60
      }
    } else {
      if (intervalCountdown.value > 0) {
        intervalCountdown.value--
      } else {
        isBreakActive.value = true
        breakCountdown.value = breakDuration.value * 60
      }
    }
  }

  function startSession() {
    if (_timer) clearInterval(_timer)
    intervalCountdown.value = breakInterval.value * 60
    breakCountdown.value = 0
    isBreakActive.value = false
    isRunning.value = true
    _timer = setInterval(_tick, 1000)
  }

  function stopSession() {
    if (_timer) { clearInterval(_timer); _timer = null }
    isRunning.value = false
    isBreakActive.value = false
    intervalCountdown.value = 0
    breakCountdown.value = 0
  }

  function snoozeBreak(minutes = 5) {
    isBreakActive.value = false
    intervalCountdown.value = minutes * 60
  }

  function extendBreak(minutes = 5) {
    breakCountdown.value += minutes * 60
  }

  function dismissBreak() {
    isBreakActive.value = false
    intervalCountdown.value = breakInterval.value * 60
  }

  return {
    breakDuration, breakInterval,
    intervalCountdown, breakCountdown,
    isBreakActive, isRunning,
    formattedInterval, formattedBreak,
    breakProgress, intervalProgress,
    startSession, stopSession,
    snoozeBreak, extendBreak, dismissBreak,
  }
})