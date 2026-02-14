<script setup lang="ts">
import { ref } from 'vue';

const userName = ref<string | null>(null);
const loading = ref(false);

async function loadUser() {
  loading.value = true;
  // BUG: calls .json() on a failed fetch response that has no body
  const response = await fetch('/api/nonexistent-user');
  // When the endpoint doesn't exist (404/network error), response.json() throws
  const data = await response.json();
  userName.value = data.name;
  loading.value = false;
}
</script>

<template>
  <div data-testid="fetch-user">
    <button data-testid="load-user-btn" @click="loadUser">Load User</button>
    <p v-if="loading">Loading...</p>
    <p v-else-if="userName" data-testid="fetched-name">{{ userName }}</p>
  </div>
</template>
