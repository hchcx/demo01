<script setup>
import { categories } from '../mock/data'

const props = defineProps({
  activeCategory: {
    type: String,
    default: 'All',
  },
})

const emit = defineEmits(['change'])
</script>

<template>
  <div class="feed-filters" role="tablist" aria-label="Video categories">
    <button
      v-for="category in categories"
      :key="category"
      class="filter-pill"
      :class="{ active: category === props.activeCategory }"
      type="button"
      @click="emit('change', category)"
    >
      {{ category }}
    </button>
  </div>
</template>

<style scoped>
.feed-filters {
  display: flex;
  gap: 0.55rem;
  overflow-x: auto;
  padding-bottom: 0.25rem;
  scrollbar-width: thin;
}

.filter-pill {
  height: 38px;
  padding: 0 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--line-soft);
  background: var(--surface-2);
  color: var(--text-secondary);
  white-space: nowrap;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.filter-pill:hover {
  background: var(--surface-3);
  color: var(--text-primary);
}

.filter-pill.active {
  background: linear-gradient(135deg, var(--accent), var(--accent-strong));
  color: white;
  border-color: transparent;
  box-shadow: var(--shadow-md);
}
</style>
