<template>
  <div class="demo">
    <h2>useDirection</h2>
    <div class="demo-section">
      <p>Current Direction: <strong>{{ direction }}</strong></p>
      <p>Is RTL: <strong>{{ isRtl }}</strong></p>
      <div class="buttons">
        <button @click="setDirection('rtl')">Set RTL</button>
        <button @click="setDirection('ltr')">Set LTR</button>
        <button @click="toggleDirection">Toggle</button>
      </div>
      <div class="preview" :dir="direction">
        <p>این یک نمونه متن است جهت نمایش راست‌چین یا چپ‌چین</p>
        <p>This is a sample text to show RTL or LTR</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDirection } from '../../src/composables/useDirection';

const { direction, setDirection, toggleDirection, isRtl } = useDirection();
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

.buttons {
  display: flex;
  gap: 10px;
}

.buttons button {
  padding: 8px 16px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.buttons button:hover {
  background: #35a372;
}

.preview {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 4px;
  margin-top: 10px;
}
</style>
