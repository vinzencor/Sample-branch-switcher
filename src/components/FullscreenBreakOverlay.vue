<template>
  <div class="fullscreen-break-overlay">
    <div class="break-message">
      <h1>Time for a Break!</h1>
      <p>Take a moment to relax and recharge.</p>
    </div>
    <div class="timer-container">
      <CircularBorderTimer :time="remainingTime" />
    </div>
    <SnoozeExtendControls @snooze="snoozeBreak" @extend="extendBreak" />
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import CircularBorderTimer from './CircularBorderTimer.vue';
import SnoozeExtendControls from './SnoozeExtendControls.vue';
import { useBreakTimer } from '../composables/useBreakTimer';

export default defineComponent({
  components: {
    CircularBorderTimer,
    SnoozeExtendControls,
  },
  setup() {
    const { remainingTime, snoozeBreak, extendBreak } = useBreakTimer();

    return {
      remainingTime,
      snoozeBreak,
      extendBreak,
    };
  },
});
</script>

<style scoped>
.fullscreen-break-overlay {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: black;
  color: white;
  height: 100vh;
  width: 100vw;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
}

.break-message {
  text-align: center;
  margin-bottom: 20px;
}

.timer-container {
  margin: 20px 0;
}
</style>