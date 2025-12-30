<template>
  <div class="demo">
    <h2>usePersianDigits</h2>
    <div class="demo-section">
      <div class="input-group">
        <label>Enter Number:</label>
        <input v-model="inputValue" type="text" placeholder="12345" />
      </div>
      <button @click="setPersian(inputValue)">Convert to Persian</button>
      <p>Persian: <strong>{{ persian }}</strong></p>
      <p>Western: <strong>{{ western }}</strong></p>
      <p>Has Persian Digits: <strong>{{ hasPersianDigits }}</strong></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { usePersianDigits } from '../../src/composables/usePersianDigits';

const inputValue = ref('');
const { persian, western, setPersian, hasPersianDigits } = usePersianDigits();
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
</style>
