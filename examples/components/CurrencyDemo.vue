<template>
  <div class="demo">
    <h2>usePersianCurrency</h2>
    <div class="demo-section">
      <div class="input-group">
        <label>Amount (Rials):</label>
        <input v-model.number="inputValue" type="number" placeholder="1000000" />
      </div>
      <button @click="setAmount(inputValue)">Convert</button>
      <p>Currency: <strong>{{ currency }}</strong></p>

      <div class="options">
        <label>Unit:</label>
        <select v-model="unit">
          <option value="toman">Toman</option>
          <option value="rial">Rial</option>
        </select>
        <label>
          <input type="checkbox" v-model="showUnit" /> Show Unit
        </label>
      </div>

      <button @click="convertUnit">Switch Unit</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { usePersianCurrency, type PersianCurrencyOptions } from '../../src/composables/usePersianCurrency';

const inputValue = ref(1000000);
const unit = ref<'rial' | 'toman'>('toman');
const showUnit = ref(true);

const options = ref<Partial<PersianCurrencyOptions>>({
  unit: unit.value,
  showUnit: showUnit.value
});

const { currency, setAmount, convertUnit } = usePersianCurrency(inputValue.value, options.value);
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

.input-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.input-group label {
  font-weight: bold;
}

.input-group input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

button {
  padding: 10px 20px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #35a372;
}

.options {
  display: flex;
  gap: 20px;
  align-items: center;
  flex-wrap: wrap;
}

.options select {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
