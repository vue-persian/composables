<template>
  <div class="demo">
    <h2>usePersianInput</h2>
    <div class="demo-section">
      <div class="input-group">
        <label>Type or Paste:</label>
        <input v-bind="inputAttrs" @input="handleInput" @paste="handlePaste" placeholder="12345" />
      </div>

      <p>Value: <strong>{{ value }}</strong></p>

      <div class="options">
        <label>
          <input type="checkbox" v-model="autoConvert" /> Auto Convert Digits
        </label>
        <label>
          <input type="checkbox" v-model="normalize" /> Normalize Text
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePersianInput } from '../../src/composables/usePersianInput';

const autoConvert = ref(true);
const normalize = ref(false);

const { value, inputAttrs, handleInput, handlePaste } = usePersianInput({
  autoConvert: autoConvert.value,
  normalize: normalize.value
});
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
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 18px;
  text-align: right;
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
</style>
