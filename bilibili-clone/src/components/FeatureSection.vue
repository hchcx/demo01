<script setup lang="ts">
export interface Feature {
  id: string | number
  title: string
  description: string
}

const { features = [], title = '' } = defineProps<{
  features?: Feature[]
  title?: string
}>()
</script>

<template>
  <section class="legacy-placeholder" :aria-label="title">
    <article v-for="feature in features" :key="feature.id">
      {{ feature.title }}
    </article>
  </section>
</template>

<style scoped>
.legacy-placeholder {
  display: none;
}
</style>
