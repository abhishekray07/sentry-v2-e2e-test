<script setup lang="ts">
import { ref, watch } from 'vue';

const counter = ref(0);

watch(counter, (newVal) => {
  // BUG: throws when counter reaches 1
  if (newVal > 0) {
    throw new Error('Watcher validation failed: counter exceeded limit');
  }
});

function increment() {
  counter.value++;
}
</script>

<template>
  <div data-testid="watcher-bug">
    <p>Counter: {{ counter }}</p>
    <button data-testid="increment-btn" @click="increment">Increment</button>
  </div>
</template>
