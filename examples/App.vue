<template>
  <div class="app">
    <div class="header">
      <h1>@vue-persian/composables</h1>
      <p>Vue 3 Persian Language Composables Library</p>
    </div>

    <div class="nav">
      <button @click="currentDemo = 'direction'" :class="{ active: currentDemo === 'direction' }">Direction</button>
      <button @click="currentDemo = 'digits'" :class="{ active: currentDemo === 'digits' }">Digits</button>
      <button @click="currentDemo = 'number'" :class="{ active: currentDemo === 'number' }">Number</button>
      <button @click="currentDemo = 'date'" :class="{ active: currentDemo === 'date' }">Date</button>
      <button @click="currentDemo = 'currency'" :class="{ active: currentDemo === 'currency' }">Currency</button>
      <button @click="currentDemo = 'text'" :class="{ active: currentDemo === 'text' }">Text</button>
      <button @click="currentDemo = 'input'" :class="{ active: currentDemo === 'input' }">Input</button>
    </div>

    <div class="content">
      <DirectionDemo v-if="currentDemo === 'direction'" />
      <DigitsDemo v-if="currentDemo === 'digits'" />
      <NumberDemo v-if="currentDemo === 'number'" />
      <DateDemo v-if="currentDemo === 'date'" />
      <CurrencyDemo v-if="currentDemo === 'currency'" />
      <TextDemo v-if="currentDemo === 'text'" />
      <InputDemo v-if="currentDemo === 'input'" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import DirectionDemo from './components/DirectionDemo.vue';
import DigitsDemo from './components/DigitsDemo.vue';
import NumberDemo from './components/NumberDemo.vue';
import DateDemo from './components/DateDemo.vue';
import CurrencyDemo from './components/CurrencyDemo.vue';
import TextDemo from './components/TextDemo.vue';
import InputDemo from './components/InputDemo.vue';

const currentDemo = ref('direction');
</script>

<style scoped>
.app {
  font-family: Vazir, Tahoma, sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  margin: 0;
  color: #42b883;
}

.header p {
  color: #666;
  margin-top: 10px;
}

.nav {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  justify-content: center;
}

.nav button {
  padding: 10px 20px;
  border: 2px solid #42b883;
  background: white;
  color: #42b883;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.nav button:hover {
  background: #42b883;
  color: white;
}

.nav button.active {
  background: #42b883;
  color: white;
}

.content {
  background: #f5f5f5;
  padding: 30px;
  border-radius: 10px;
}
</style>
