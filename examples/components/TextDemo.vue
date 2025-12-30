<template>
  <div class="demo">
    <h2>usePersianText</h2>
    <div class="demo-section">
      <div class="input-group">
        <label>Enter Text:</label>
        <textarea v-model="inputText" rows="3" placeholder="سلامي كتاب"></textarea>
      </div>
      <button @click="setText(inputText)">Normalize</button>

      <p>Normalized: <strong>{{ normalized }}</strong></p>
      <p>Yeh Normalized: <strong>{{ yehNormalized }}</strong></p>
      <p>Keh Normalized: <strong>{{ kehNormalized }}</strong></p>
      <p>ZWNJ Handled: <strong>{{ zwnjHandled }}</strong></p>

      <div class="options">
        <label>
          <input type="checkbox" v-model="options.normalizeYeh" /> Normalize Yeh
        </label>
        <label>
          <input type="checkbox" v-model="options.normalizeKeh" /> Normalize Keh
        </label>
        <label>
          <input type="checkbox" v-model="options.handleZWNJ" /> Handle ZWNJ
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { usePersianText, type TextNormalizationOptions } from '../../src/composables/usePersianText';

const inputText = ref('سلامي كتاب');
const options = ref<Partial<TextNormalizationOptions>>({
  normalizeYeh: true,
  normalizeKeh: true,
  handleZWNJ: true
});

const { normalized, yehNormalized, kehNormalized, zwnjHandled, setText } = usePersianText(inputText.value, options.value);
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

.input-group textarea {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  font-family: inherit;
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
</style>
