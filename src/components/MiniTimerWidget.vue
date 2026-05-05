<template>
  <div class="mini-timer-widget">
    <div class="timer-display">
      <span>{{ formattedTime }}</span>
    </div>
    <div class="controls">
      <button @click="startTimer">Start</button>
      <button @click="stopTimer">Stop</button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';

export default defineComponent({
  name: 'MiniTimerWidget',
  setup() {
    const timeLeft = ref(0);
    const timer = ref<NodeJS.Timeout | null>(null);

    const formattedTime = computed(() => {
      const minutes = Math.floor(timeLeft.value / 60);
      const seconds = timeLeft.value % 60;
      return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    });

    const startTimer = (duration: number) => {
      timeLeft.value = duration;
      if (timer.value) {
        clearInterval(timer.value);
      }
      timer.value = setInterval(() => {
        if (timeLeft.value > 0) {
          timeLeft.value--;
        } else {
          clearInterval(timer.value);
          timer.value = null;
          // Trigger break overlay here
        }
      }, 1000);
    };

    const stopTimer = () => {
      if (timer.value) {
        clearInterval(timer.value);
        timer.value = null;
      }
    };

    return {
      formattedTime,
      startTimer,
      stopTimer,
    };
  },
});
</script>

<style scoped>
.mini-timer-widget {
  background-color: black;
  color: white;
  width: 100px;
  height: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
}

.timer-display {
  font-size: 24px;
}

.controls {
  display: flex;
  justify-content: space-between;
  width: 100%;
}
</style>