<template>
  <div class="snooze-extend-controls">
    <button @click="snooze" class="snooze-button">Snooze</button>
    <button @click="extend" class="extend-button">Extend</button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'SnoozeExtendControls',
  methods: {
    snooze() {
      this.$emit('snooze');
    },
    extend() {
      this.$emit('extend');
    }
  }
});
</script>

<style scoped>
.snooze-extend-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.snooze-button,
.extend-button {
  background-color: black;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
}

.snooze-button:hover,
.extend-button:hover {
  background-color: #444;
}
</style>