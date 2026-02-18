<script setup lang="ts">
import { ref, watch } from 'vue';

const counter = ref(0);

watch(counter, (newVal, oldVal) => {
  // Validation: prevent counter from exceeding 0
  if (newVal > 0) {
    counter.value = oldVal;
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
