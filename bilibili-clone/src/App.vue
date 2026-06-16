<script setup>
import { ref, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'
import { useVideoStore } from './stores/videoStore'

const route = useRoute()
const store = useVideoStore()
const sidebarOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    sidebarOpen.value = false
  },
)
</script>

<template>
  <div class="app-root">
    <AppHeader
      v-model="store.searchQuery"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
    />

    <div class="layout-shell">
      <AppSidebar v-model="sidebarOpen" />
      <main class="main-content">
        <RouterView />
      </main>
    </div>

    <button
      v-if="sidebarOpen"
      class="sidebar-backdrop"
      type="button"
      @click="sidebarOpen = false"
      aria-label="Close menu"
    />
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
  color: var(--text-primary);
}

.layout-shell {
  display: flex;
  min-height: calc(100vh - 72px);
}

.main-content {
  flex: 1;
  min-width: 0;
  padding: 1.2rem 1.3rem 1.8rem;
}

.sidebar-backdrop {
  position: fixed;
  inset: 64px 0 0;
  background: rgba(3, 6, 14, 0.45);
  z-index: 24;
}

@media (max-width: 900px) {
  .layout-shell {
    min-height: calc(100vh - 64px);
  }

  .main-content {
    padding: 0.95rem 0.8rem 1.2rem;
  }
}
</style>
