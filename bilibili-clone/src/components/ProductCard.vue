<script setup lang="ts">
export interface Product {
  id: string | number
  name: string
  tagline: string
  image: string
}

defineProps<{
  product: Product
}>()
</script>

<template>
  <article class="legacy-placeholder"></article>
</template>

<style scoped>
.legacy-placeholder {
  display: none;
}
</style>
