<script setup>
import { Eye, MessageCircle, Play } from 'lucide-vue-next'

defineProps({
  video: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink :to="`/video/${video.id}`" class="video-card">
    <div class="cover-wrap">
      <img :src="video.cover" :alt="video.title" loading="lazy" />
      <span class="duration">{{ video.duration }}</span>
      <div class="overlay-stats">
        <span><Play :size="12" /> {{ video.stats.likes }}</span>
        <span><MessageCircle :size="12" /> {{ video.stats.comments }}</span>
      </div>
    </div>

    <div class="content">
      <h3>{{ video.title }}</h3>
      <p class="author">{{ video.author }}</p>
      <div class="meta">
        <span><Eye :size="13" /> {{ video.stats.views }}</span>
        <span>{{ video.publishedAt }}</span>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
.video-card {
  display: block;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--line-soft);
  background: var(--surface-1);
  color: inherit;
  text-decoration: none;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.video-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--line-strong);
}

.cover-wrap {
  position: relative;
  aspect-ratio: 16 / 9;
  background: var(--surface-2);
}

.cover-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.video-card:hover img {
  transform: scale(1.03);
}

.duration {
  position: absolute;
  right: 0.6rem;
  bottom: 0.6rem;
  border-radius: 6px;
  padding: 0.15rem 0.45rem;
  font-size: 0.74rem;
  color: white;
  background: color-mix(in srgb, black 65%, transparent);
}

.overlay-stats {
  position: absolute;
  left: 0.7rem;
  bottom: 0.6rem;
  display: inline-flex;
  gap: 0.55rem;
  color: white;
  font-size: 0.73rem;
}

.overlay-stats span,
.meta span {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.content {
  padding: 0.85rem 0.9rem 1rem;
}

h3 {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 1rem;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.author {
  margin: 0.5rem 0 0.45rem;
  color: var(--text-muted);
  font-size: 0.84rem;
}

.meta {
  display: flex;
  justify-content: space-between;
  color: var(--text-muted);
  font-size: 0.78rem;
}
</style>
