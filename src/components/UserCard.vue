<script setup lang="ts">
import type { User } from '../types';

defineProps<{ user: User }>();
</script>

<template>
  <div class="user-card" data-testid="user-card">
    <h2>{{ user.username }}</h2>
    <!-- BUG: user.profile can be null, accessing .name throws TypeError -->
    <p data-testid="user-name">{{ user.profile?.name }}</p>
    <p data-testid="user-email">{{ user.profile?.email }}</p>
  </div>
</template>
