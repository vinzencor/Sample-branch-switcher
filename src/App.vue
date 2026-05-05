<template>
  <div id="app" class="app-container">
    <MiniTimerWidget />
    <BreakSetupForm />
    <FullscreenBreakOverlay v-if="isBreakActive" @snooze="snoozeBreak" @extend="extendBreak" />
    <CircularBorderTimer v-if="isBreakActive" :timeLeft="timeLeft" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import MiniTimerWidget from './components/MiniTimerWidget.vue';
import BreakSetupForm from './components/BreakSetupForm.vue';
import FullscreenBreakOverlay from './components/FullscreenBreakOverlay.vue';
import CircularBorderTimer from './components/CircularBorderTimer.vue';

export default defineComponent({
  components: {
    MiniTimerWidget,
    BreakSetupForm,
    FullscreenBreakOverlay,
    CircularBorderTimer,
  },
  setup() {
    const isBreakActive = ref(false);
    const timeLeft = ref(0);

    const startBreak = (duration: number) => {
      isBreakActive.value = true;
      timeLeft.value = duration;
      const timer = setInterval(() => {
        if (timeLeft.value > 0) {
          timeLeft.value--;
        } else {
          clearInterval(timer);
          isBreakActive.value = false;
        }
      }, 1000);
    };

    const snoozeBreak = () => {
      isBreakActive.value = false;
      // Logic to snooze the break
    };

    const extendBreak = () => {
      // Logic to extend the break
    };

    return {
      isBreakActive,
      timeLeft,
      startBreak,
      snoozeBreak,
      extendBreak,
    };
  },
});
</script>

<style scoped>
.app-container {
  background-color: black;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
}
</style>