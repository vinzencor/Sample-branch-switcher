<template>
  <div class="circular-border-timer">
    <svg class="timer-circle" viewBox="0 0 100 100">
      <circle class="timer-circle-bg" cx="50" cy="50" r="45" />
      <circle class="timer-circle-progress" 
              cx="50" cy="50" r="45" 
              :stroke-dasharray="circumference" 
              :stroke-dashoffset="offset" 
              :style="{ transition: 'stroke-dashoffset 1s linear' }" />
    </svg>
    <div class="timer-display">{{ formattedTime }}</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, watch } from 'vue';

export default defineComponent({
  props: {
    duration: {
      type: Number,
      required: true
    }
  },
  setup(props) {
    const timeLeft = ref(props.duration);
    const circumference = 2 * Math.PI * 45;
    const offset = computed(() => circumference - (timeLeft.value / props.duration) * circumference);
    
    const formattedTime = computed(() => {
      const minutes = Math.floor(timeLeft.value / 60);
      const seconds = timeLeft.value % 60;
      return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    });

    const timer = setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--;
      } else {
        clearInterval(timer);
      }
    }, 1000);

    watch(() => props.duration, (newDuration) => {
      timeLeft.value = newDuration;
    });

    return {
      formattedTime,
      offset,
      circumference
    };
  },
  beforeUnmount() {
    clearInterval(timer);
  }
});
</script>

<style scoped>
.circular-border-timer {
  position: relative;
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: black;
  border-radius: 50%;
}

.timer-circle {
  transform: rotate(-90deg);
}

.timer-circle-bg {
  fill: none;
  stroke: #e6e6e6;
  stroke-width: 5;
}

.timer-circle-progress {
  fill: none;
  stroke: #4caf50;
  stroke-width: 5;
}

.timer-display {
  color: white;
  font-size: 1.5em;
  position: absolute;
}
</style>