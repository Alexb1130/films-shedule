<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { routes } from '@/router'
</script>

<template>
    <aside class="sidebar">
      <div v-for="r in routes" :key="r.path">
        <RouterLink :to="r.path">{{ r.text }}</RouterLink>
      </div>
    </aside>
    <main>
      <RouterView />
    </main>
</template>
<style lang="css" scoped>
.sidebar {
  min-height: 100vh;
  border-right: 1px solid var(--vt-c-white-soft);
}
</style>
