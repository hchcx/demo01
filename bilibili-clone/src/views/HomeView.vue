<script setup>
import { computed } from 'vue'
import FeedFilters from '../components/FeedFilters.vue'
import VideoCard from '../components/VideoCard.vue'
import VideoRailItem from '../components/VideoRailItem.vue'
import { useVideoStore } from '../stores/videoStore'

const store = useVideoStore()
const activeCount = computed(() => store.filteredVideos.length)

const setCategory = (category) => {
  store.setActiveCategory(category)
}
</script>

<template>
  <div class="home-page">
    <section class="featured" v-if="store.featuredVideo">
      <RouterLink :to="`/video/${store.featuredVideo.id}`" class="featured-media">
        <img :src="store.featuredVideo.cover" :alt="store.featuredVideo.title" />
      </RouterLink>

      <div class="featured-content">
        <p class="kicker">Editor's Pick</p>
        <h1>{{ store.featuredVideo.title }}</h1>
        <p class="summary">{{ store.featuredVideo.summary }}</p>
        <div class="featured-meta">
          <span>{{ store.featuredVideo.author }}</span>
          <span>{{ store.featuredVideo.stats.views }} views</span>
          <span>{{ store.featuredVideo.publishedAt }}</span>
        </div>
        <RouterLink :to="`/video/${store.featuredVideo.id}`" class="watch-btn">Watch now</RouterLink>
      </div>
    </section>

    <section class="feed-section">
      <div class="feed-main">
        <div class="feed-head">
          <div>
            <h2>{{ store.feedModeLabel }}</h2>
            <p>{{ activeCount }} videos in this feed</p>
          </div>
        </div>

        <FeedFilters :active-category="store.activeCategory" @change="setCategory" />

        <div class="video-grid">
          <VideoCard v-for="video in store.filteredVideos" :key="video.id" :video="video" />
        </div>

        <div v-if="!activeCount" class="empty-feed">
          <h3>No videos in {{ store.feedModeLabel }}</h3>
          <p>Try another sidebar mode, category, or search keyword.</p>
        </div>
      </div>

      <aside class="feed-rail">
        <h3>Trending now</h3>
        <div class="rail-list">
          <VideoRailItem
            v-for="video in store.trendingVideos"
            :key="`trending-${video.id}`"
            :video="video"
          />
        </div>
      </aside>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  display: grid;
  gap: 1rem;
}

.featured {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 1rem;
  padding: 0.95rem;
  border-radius: 22px;
  border: 1px solid var(--line-soft);
  background: linear-gradient(150deg, var(--surface-1), var(--surface-2));
  box-shadow: var(--shadow-sm);
}

.featured-media {
  border-radius: 16px;
  overflow: hidden;
  min-height: 300px;
}

.featured-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.kicker {
  margin: 0;
  color: var(--accent-strong);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
}

h1 {
  margin: 0.5rem 0;
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  line-height: 1.16;
}

.summary {
  margin: 0;
  color: var(--text-secondary);
  line-height: 1.62;
}

.featured-meta {
  margin-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  color: var(--text-muted);
  font-size: 0.82rem;
}

.watch-btn {
  margin-top: 1rem;
  width: fit-content;
  height: 42px;
  padding: 0 1rem;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--accent), var(--accent-strong));
  color: white;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  font-weight: 600;
  transition: transform 0.2s ease;
}

.watch-btn:hover {
  transform: translateY(-1px);
}

.feed-section {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 1rem;
}

.feed-main,
.feed-rail {
  border: 1px solid var(--line-soft);
  border-radius: 20px;
  background: var(--surface-1);
}

.feed-main {
  padding: 1rem;
}

.feed-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 0.85rem;
}

h2,
h3 {
  margin: 0;
  font-family: var(--font-heading);
}

.feed-head p {
  margin: 0.3rem 0 0;
  color: var(--text-muted);
  font-size: 0.82rem;
}

.video-grid {
  margin-top: 0.95rem;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 0.85rem;
}

.empty-feed {
  margin-top: 0.95rem;
  border: 1px dashed var(--line-soft);
  border-radius: 14px;
  background: var(--surface-2);
  padding: 1rem;
}

.empty-feed h3 {
  margin: 0;
  font-size: 0.98rem;
}

.empty-feed p {
  margin: 0.4rem 0 0;
  color: var(--text-muted);
  font-size: 0.86rem;
}

.feed-rail {
  padding: 0.95rem;
}

.rail-list {
  margin-top: 0.75rem;
  display: grid;
  gap: 0.5rem;
}

@media (max-width: 1200px) {
  .feed-section {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  .featured {
    grid-template-columns: 1fr;
    padding: 0.8rem;
  }

  .featured-media {
    min-height: 220px;
  }

  .feed-main,
  .feed-rail {
    border-radius: 16px;
  }
}
</style>
