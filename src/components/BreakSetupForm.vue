<template>
  <div class="break-setup-form">
    <h2>Break Reminder Setup</h2>
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="breakTime">Break Time (minutes):</label>
        <input type="number" v-model="breakTime" id="breakTime" min="1" required />
      </div>
      <div class="form-group">
        <label for="interval">Interval (minutes):</label>
        <input type="number" v-model="interval" id="interval" min="1" required />
      </div>
      <button type="submit" class="submit-button">Set Break Reminder</button>
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'BreakSetupForm',
  setup() {
    const breakTime = ref(5);
    const interval = ref(25);

    const submitForm = () => {
      // Logic to handle the break time and interval setup
      console.log(`Break Time: ${breakTime.value} minutes, Interval: ${interval.value} minutes`);
      // Here you would typically emit an event or call a store action to save the settings
    };

    return {
      breakTime,
      interval,
      submitForm,
    };
  },
});
</script>

<style scoped>
.break-setup-form {
  background-color: black;
  color: white;
  padding: 20px;
  border-radius: 8px;
  width: 300px;
  margin: auto;
}

.form-group {
  margin-bottom: 15px;
}

.submit-button {
  background-color: #ff4081;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 5px;
  cursor: pointer;
}

.submit-button:hover {
  background-color: #ff80ab;
}
</style>