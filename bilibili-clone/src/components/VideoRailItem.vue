<script setup>
defineProps({
  video: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink :to="`/video/${video.id}`" class="rail-item">
    <div class="thumb">
      <img :src="video.cover" :alt="video.title" loading="lazy" />
      <span>{{ video.duration }}</span>
    </div>
    <div class="info">
      <p class="title">{{ video.title }}</p>
      <p class="meta">{{ video.author }}</p>
      <p class="meta">{{ video.stats.views }} views</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.rail-item {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 0.75rem;
  color: inherit;
  text-decoration: none;
  padding: 0.4rem;
  border-radius: 12px;
  transition: background 0.2s ease;
}

.rail-item:hover {
  background: var(--surface-2);
}

.thumb {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumb span {
  position: absolute;
  right: 0.35rem;
  bottom: 0.35rem;
  background: color-mix(in srgb, black 65%, transparent);
  color: white;
  border-radius: 6px;
  font-size: 0.7rem;
  padding: 0.1rem 0.35rem;
}

.title {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.meta {
  margin: 0.25rem 0 0;
  color: var(--text-muted);
  font-size: 0.77rem;
}

@media (max-width: 900px) {
  .rail-item {
    grid-template-columns: 140px 1fr;
  }
}
</style>
