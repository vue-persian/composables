<template>
  <div class="demo">
    <h2>usePersianDate</h2>
    <div class="demo-section">
      <p>Jalali Date: <strong>{{ jalali.jy }}/{{ jalali.jm }}/{{ jalali.jd }}</strong></p>
      <p>Persian Date (Full): <strong>{{ persianDate }}</strong></p>

      <div class="options">
        <label>Format:</label>
        <select v-model="selectedFormat">
          <option value="full">Full</option>
          <option value="long">Long</option>
          <option value="short">Short</option>
          <option value="time">Time</option>
          <option value="datetime">DateTime</option>
        </select>
      </div>

      <div class="buttons">
        <button @click="setToday">Set Today</button>
        <button @click="setJalaliDate(1402, 12, 29)">Set 1402/12/29</button>
        <button @click="setJalaliDate(1403, 1, 1)">Set 1403/01/01</button>
      </div>

      <p>Gregorian: <strong>{{ toGregorian().gy }}/{{ toGregorian().gm }}/{{ toGregorian().gd }}</strong></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePersianDate, type PersianDateOptions } from '../../src/composables/usePersianDate';

const selectedFormat = ref<keyof PersianDateOptions>('full');

const dateOptions = computed<Partial<PersianDateOptions>>(() => ({
  format: selectedFormat.value
}));

const { persianDate, jalali, setToday, setJalaliDate, toGregorian } = usePersianDate(new Date(), dateOptions.value);
</script>

<style scoped>
.demo {
  background: white;
  padding: 20px;
  border-radius: 8px;
}

.demo-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.options {
  display: flex;
  align-items: center;
  gap: 10px;
}

.options select {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.buttons button {
  padding: 10px 20px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.buttons button:hover {
  background: #35a372;
}
</style>
