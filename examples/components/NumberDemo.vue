<template>
  <div class="demo">
    <h2>usePersianNumber</h2>
    <div class="demo-section">
      <div class="input-group">
        <label>Enter Number:</label>
        <input v-model.number="inputValue" type="number" placeholder="1234567" />
      </div>
      <button @click="setNumber(inputValue)">Format</button>
      <p>Formatted: <strong>{{ formatted }}</strong></p>

      <div class="options">
        <label>
          <input type="checkbox" v-model="options.prefix" /> Add Prefix
        </label>
        <label>
          <input type="checkbox" v-model="options.suffix" /> Add Suffix
        </label>
        <label>
          Decimals:
          <input type="number" v-model.number="options.decimals" min="0" max="4" />
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { usePersianNumber, type PersianNumberOptions } from '../../src/composables/usePersianNumber';

const inputValue = ref(1234567);
const options = ref<Partial<PersianNumberOptions>>({
  prefix: false,
  suffix: false,
  decimals: 0
});

const { formatted, setNumber } = usePersianNumber(inputValue.value);

watch(options, (newOptions) => {
  setNumber(inputValue.value);
}, { deep: true });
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
  flex-wrap: wrap;
}

.options label {
  display: flex;
  align-items: center;
  gap: 5px;
}

.options input[type="number"] {
  width: 60px;
  padding: 4px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
