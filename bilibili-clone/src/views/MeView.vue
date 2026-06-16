<script setup>
import { computed } from 'vue'
import { Sparkles, Clock3, BookmarkPlus, Heart, Users } from 'lucide-vue-next'
import VideoRailItem from '../components/VideoRailItem.vue'
import { useVideoStore } from '../stores/videoStore'

const store = useVideoStore()

const currentUser = {
  name: 'Aki Lin',
  handle: '@akilin',
  intro: 'Building my daily queue of anime, creator tutorials, and late-night documentaries.',
  avatar:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=180&q=80',
  banner:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
}

const videosFromIds = (ids) =>
  ids
    .map((id) => store.getVideoById(id))
    .filter(Boolean)

const favoriteVideos = computed(() => videosFromIds(store.favoriteVideoIds))
const watchLaterVideos = computed(() => videosFromIds(store.watchLaterVideoIds))
const historyVideos = computed(() => videosFromIds(store.historyVideoIds))

const subscriptions = computed(() =>
  store.subscribedAuthors.map((author) => {
    const latest = store.videos.find((video) => video.author === author)
    return {
      author,
      latest,
    }
  }),
)

const statItems = computed(() => [
  { label: 'Favorites', value: favoriteVideos.value.length, icon: Heart },
  { label: 'Watch Later', value: watchLaterVideos.value.length, icon: BookmarkPlus },
  { label: 'History', value: historyVideos.value.length, icon: Clock3 },
  { label: 'Subscriptions', value: subscriptions.value.length, icon: Users },
])
</script>

<template>
  <div class="me-page">
    <section class="profile-card">
      <img class="banner" :src="currentUser.banner" alt="Profile header background" />

      <div class="profile-content">
        <img class="avatar" :src="currentUser.avatar" :alt="currentUser.name" />
        <div>
          <p class="handle">{{ currentUser.handle }}</p>
          <h1>{{ currentUser.name }}</h1>
          <p class="intro">{{ currentUser.intro }}</p>
        </div>
      </div>
    </section>

    <section class="stats-grid" aria-label="Quick stats">
      <article v-for="item in statItems" :key="item.label" class="stat-card">
        <component :is="item.icon" :size="16" />
        <p>{{ item.label }}</p>
        <strong>{{ item.value }}</strong>
      </article>
    </section>

    <section class="section-card">
      <header class="section-head">
        <h2><Heart :size="18" /> Favorites</h2>
      </header>
      <div v-if="favoriteVideos.length" class="list-wrap">
        <VideoRailItem v-for="video in favoriteVideos" :key="`fav-${video.id}`" :video="video" />
      </div>
      <p v-else class="empty-tip">No favorites yet. Tap the heart icon on any video to save it here.</p>
    </section>

    <section class="section-card">
      <header class="section-head">
        <h2><BookmarkPlus :size="18" /> Watch Later</h2>
      </header>
      <div v-if="watchLaterVideos.length" class="list-wrap">
        <VideoRailItem v-for="video in watchLaterVideos" :key="`later-${video.id}`" :video="video" />
      </div>
      <p v-else class="empty-tip">Your watch-later queue is empty. Add videos to keep a queue for later.</p>
    </section>

    <section class="section-card">
      <header class="section-head">
        <h2><Clock3 :size="18" /> History</h2>
      </header>
      <div v-if="historyVideos.length" class="list-wrap">
        <VideoRailItem v-for="video in historyVideos" :key="`history-${video.id}`" :video="video" />
      </div>
      <p v-else class="empty-tip">No watch history yet. Start playback and recent videos will appear here.</p>
    </section>

    <section class="section-card">
      <header class="section-head">
        <h2><Users :size="18" /> Subscriptions</h2>
      </header>
      <div v-if="subscriptions.length" class="sub-grid">
        <article v-for="item in subscriptions" :key="item.author" class="sub-item">
          <img
            :src="item.latest?.authorAvatar || currentUser.avatar"
            :alt="item.author"
          />
          <div>
            <p class="sub-author">{{ item.author }}</p>
            <p class="sub-meta">
              {{ item.latest ? `Latest: ${item.latest.title}` : 'No uploads available' }}
            </p>
          </div>
        </article>
      </div>
      <p v-else class="empty-tip">
        No subscriptions yet. Click the subscribe button on a creator in the video detail page.
      </p>
    </section>

    <p class="footer-note">
      <Sparkles :size="15" />
      My Page updates instantly based on your actions across feed and video detail.
    </p>
  </div>
</template>

<style scoped>
.me-page {
  display: grid;
  gap: 1rem;
}

.profile-card,
.section-card,
.stat-card {
  border: 1px solid var(--line-soft);
  border-radius: 20px;
  background: var(--surface-1);
}

.profile-card {
  overflow: hidden;
}

.banner {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.profile-content {
  padding: 0 1rem 1rem;
  margin-top: -34px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: center;
}

.avatar {
  width: 76px;
  height: 76px;
  border-radius: 999px;
  border: 3px solid var(--surface-1);
  object-fit: cover;
}

.handle,
h1,
.intro {
  margin: 0;
}

.handle {
  color: var(--accent-strong);
  font-size: 0.83rem;
}

h1 {
  margin-top: 0.25rem;
  font-family: var(--font-heading);
  font-size: clamp(1.35rem, 2.3vw, 1.8rem);
}

.intro {
  margin-top: 0.35rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
}

.stat-card {
  padding: 0.75rem 0.85rem;
  display: grid;
  gap: 0.35rem;
}

.stat-card p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.82rem;
}

.stat-card strong {
  font-size: 1.2rem;
  font-family: var(--font-heading);
}

.section-card {
  padding: 0.9rem;
}

.section-head h2 {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-heading);
  font-size: 1.05rem;
}

.list-wrap {
  margin-top: 0.7rem;
  display: grid;
  gap: 0.45rem;
}

.empty-tip {
  margin: 0.75rem 0 0;
  border: 1px dashed var(--line-soft);
  border-radius: 12px;
  padding: 0.75rem;
  color: var(--text-muted);
  font-size: 0.84rem;
}

.sub-grid {
  margin-top: 0.7rem;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 0.6rem;
}

.sub-item {
  border-radius: 14px;
  border: 1px solid var(--line-soft);
  background: var(--surface-2);
  padding: 0.65rem;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.55rem;
  align-items: center;
}

.sub-item img {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  object-fit: cover;
}

.sub-author,
.sub-meta {
  margin: 0;
}

.sub-author {
  font-weight: 600;
}

.sub-meta {
  margin-top: 0.22rem;
  color: var(--text-muted);
  font-size: 0.78rem;
  line-height: 1.4;
}

.footer-note {
  margin: 0;
  border-radius: 14px;
  border: 1px solid var(--line-soft);
  background: linear-gradient(145deg, var(--surface-2), var(--surface-3));
  padding: 0.7rem 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--text-secondary);
  font-size: 0.82rem;
}

@media (max-width: 1000px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .profile-content {
    grid-template-columns: 1fr;
  }

  .avatar {
    width: 68px;
    height: 68px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
