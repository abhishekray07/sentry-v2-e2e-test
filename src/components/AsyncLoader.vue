<script setup lang="ts">
import { ref, onMounted } from 'vue';

const data = ref<string | null>(null);

onMounted(async () => {
  try {
    // BUG: this throws and produces an unhandled rejection
    // because Vue's errorHandler doesn't catch async lifecycle errors
    const response = await Promise.reject(new Error('Async data load failed'));
    data.value = response as string;
  } catch (error) {
    // Handle the error to prevent unhandled promise rejection
    console.error('Failed to load data:', error);
  }
});
</script>

<template>
  <div data-testid="async-loader">
    <p v-if="data">{{ data }}</p>
    <p v-else>Loading...</p>
  </div>
</template>
