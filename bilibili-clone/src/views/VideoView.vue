<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  Heart,
  Share2,
  BookmarkPlus,
  ThumbsUp,
  CirclePlay,
  PauseCircle,
  Bell,
  Loader2,
  AlertCircle,
} from 'lucide-vue-next'
import VideoRailItem from '../components/VideoRailItem.vue'
import { useVideoStore } from '../stores/videoStore'

const route = useRoute()
const store = useVideoStore()

const videoId = computed(() => Number(route.params.id))
const video = computed(() => store.getVideoById(videoId.value))
const relatedVideos = computed(() => store.getRelatedVideos(videoId.value))
const copiedShare = ref(false)
const videoElement = ref(null)
const isVideoLoading = ref(true)
const isPlaying = ref(false)
const playbackError = ref('')

const FALLBACK_VIDEO_URLS = [
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://www.w3schools.com/html/mov_bbb.mp4',
  'https://www.w3schools.com/html/movie.mp4',
]

const liked = computed(() => store.isLiked(videoId.value))
const favorited = computed(() => store.isFavorited(videoId.value))
const savedForLater = computed(() => store.isInWatchLater(videoId.value))
const subscribed = computed(() => (video.value ? store.isSubscribed(video.value.author) : false))
const playbackUrl = computed(() => {
  if (!video.value) {
    return ''
  }

  if (video.value.videoUrl) {
    return video.value.videoUrl
  }

  return FALLBACK_VIDEO_URLS[video.value.id % FALLBACK_VIDEO_URLS.length]
})

const playbackStatusText = computed(() => {
  if (playbackError.value) {
    return 'Playback failed'
  }

  if (isVideoLoading.value) {
    return 'Loading video...'
  }

  return isPlaying.value ? 'Now playing' : 'Ready to play'
})

const resetPlaybackState = () => {
  isVideoLoading.value = true
  isPlaying.value = false
  playbackError.value = ''
}

const toggleLike = () => {
  store.toggleLike(videoId.value)
}

const toggleFavorite = () => {
  store.toggleFavorite(videoId.value)
}

const toggleWatchLater = () => {
  store.toggleWatchLater(videoId.value)
}

const toggleSubscribe = () => {
  if (!video.value) {
    return
  }

  store.toggleSubscription(video.value.author)
}

const shareCurrentVideo = async () => {
  await navigator.clipboard?.writeText(window.location.href)
  copiedShare.value = true
  window.setTimeout(() => {
    copiedShare.value = false
  }, 1500)
}

const togglePlayback = async () => {
  if (!videoElement.value || playbackError.value) {
    return
  }

  if (videoElement.value.paused) {
    try {
      await videoElement.value.play()
    } catch {
      playbackError.value = 'Unable to start playback. Please try again.'
    }
    return
  }

  videoElement.value.pause()
}

const handleVideoError = () => {
  isVideoLoading.value = false
  isPlaying.value = false
  playbackError.value = 'Failed to load this video source.'
}

watch(
  () => videoId.value,
  (id) => {
    if (Number.isFinite(id)) {
      store.recordWatch(id)
      resetPlaybackState()
    }
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="video" class="video-page">
    <section class="player-column">
      <div class="player-frame" aria-label="Video player">
        <video
          ref="videoElement"
          class="video-player"
          :src="playbackUrl"
          :poster="video.cover"
          controls
          preload="metadata"
          @loadeddata="isVideoLoading = false"
          @canplay="isVideoLoading = false"
          @waiting="isVideoLoading = true"
          @playing="isVideoLoading = false"
          @play="isPlaying = true"
          @pause="isPlaying = false"
          @error="handleVideoError"
        />

        <button
          class="play-btn"
          type="button"
          :aria-label="isPlaying ? 'Pause video' : 'Play video'"
          @click="togglePlayback"
        >
          <PauseCircle v-if="isPlaying" :size="56" />
          <CirclePlay v-else :size="56" />
        </button>

        <p class="player-state" :class="{ error: playbackError }">
          <Loader2 v-if="isVideoLoading && !playbackError" :size="14" class="spin" />
          <AlertCircle v-else-if="playbackError" :size="14" />
          {{ playbackStatusText }}
        </p>
      </div>

      <h1>{{ video.title }}</h1>

      <div class="meta-row">
        <div class="author-chip">
          <img :src="video.authorAvatar" :alt="video.author" />
          <div>
            <p class="author-name">{{ video.author }}</p>
            <p class="author-sub">{{ video.publishedAt }} - {{ video.category }}</p>
          </div>

          <button
            type="button"
            class="subscribe-btn"
            :class="{ active: subscribed }"
            @click="toggleSubscribe"
          >
            <Bell :size="14" />
            {{ subscribed ? 'Subscribed' : 'Subscribe' }}
          </button>
        </div>

        <div class="action-row">
          <button type="button" :class="{ active: liked }" @click="toggleLike">
            <ThumbsUp :size="16" /> {{ liked ? 'Liked' : 'Like' }} - {{ video.stats.likes }}
          </button>
          <button type="button" :class="{ active: favorited }" @click="toggleFavorite">
            <Heart :size="16" /> {{ favorited ? 'Favorited' : 'Favorite' }}
          </button>
          <button type="button" :class="{ active: savedForLater }" @click="toggleWatchLater">
            <BookmarkPlus :size="16" /> {{ savedForLater ? 'Saved' : 'Watch Later' }}
          </button>
          <button type="button" :class="{ active: copiedShare }" @click="shareCurrentVideo">
            <Share2 :size="16" /> {{ copiedShare ? 'Link Copied' : 'Share' }}
          </button>
        </div>
      </div>

      <article class="description">
        <p>{{ video.summary }}</p>
        <p>
          This demo keeps interactions lightweight while preserving the core UX flow of a premium
          video detail page: strong visual hierarchy, clear creator context, and related navigation.
        </p>
      </article>
    </section>

    <aside class="related-column">
      <h2>Up next</h2>
      <div class="related-list">
        <VideoRailItem v-for="item in relatedVideos" :key="item.id" :video="item" />
      </div>
    </aside>
  </div>

  <div v-else class="empty-state">
    <h2>Video not found</h2>
    <RouterLink to="/">Back to home feed</RouterLink>
  </div>
</template>

<style scoped>
.video-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 350px;
  gap: 1rem;
}

.player-column,
.related-column {
  border: 1px solid var(--line-soft);
  border-radius: 20px;
  background: var(--surface-1);
}

.player-column {
  padding: 1rem;
}

.player-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
  background: #080b14;
}

.video-player {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.play-btn {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 96px;
  height: 96px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: white;
  background: color-mix(in srgb, black 45%, transparent);
  transition: transform 0.2s ease, background 0.2s ease;
  opacity: 0.92;
}

.play-btn:hover {
  transform: scale(1.04);
  background: color-mix(in srgb, var(--accent) 50%, transparent);
}

.player-state {
  position: absolute;
  left: 0.7rem;
  bottom: 0.7rem;
  margin: 0;
  border-radius: 999px;
  padding: 0.25rem 0.6rem;
  background: color-mix(in srgb, #030814 75%, transparent);
  color: white;
  font-size: 0.74rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.player-state.error {
  background: color-mix(in srgb, #7a1129 80%, transparent);
}

.spin {
  animation: spin 1s linear infinite;
}

h1 {
  margin: 0.95rem 0 0;
  font-family: var(--font-heading);
  font-size: clamp(1.22rem, 2vw, 1.7rem);
  line-height: 1.3;
}

.meta-row {
  margin-top: 0.9rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
}

.author-chip {
  display: inline-flex;
  gap: 0.65rem;
  align-items: center;
}

.author-chip img {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  object-fit: cover;
}

.author-name,
.author-sub {
  margin: 0;
}

.author-name {
  font-weight: 600;
}

.author-sub {
  color: var(--text-muted);
  font-size: 0.8rem;
}

.subscribe-btn {
  height: 36px;
  margin-left: 0.5rem;
  border-radius: 999px;
  border: 1px solid var(--line-soft);
  background: var(--surface-2);
  color: var(--text-secondary);
  padding: 0 0.8rem;
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
}

.action-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.action-row button {
  height: 36px;
  border-radius: 999px;
  border: 1px solid var(--line-soft);
  background: var(--surface-2);
  color: var(--text-secondary);
  padding: 0 0.75rem;
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.action-row button:hover,
.subscribe-btn:hover {
  background: var(--surface-3);
  color: var(--text-primary);
}

.action-row button.active,
.subscribe-btn.active {
  border-color: transparent;
  color: white;
  background: linear-gradient(135deg, var(--accent), var(--accent-strong));
}

.description {
  margin-top: 0.95rem;
  border-radius: 14px;
  border: 1px solid var(--line-soft);
  background: var(--surface-2);
  padding: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.62;
}

.related-column {
  padding: 0.95rem;
}

h2 {
  margin: 0;
  font-family: var(--font-heading);
}

.related-list {
  margin-top: 0.7rem;
  display: grid;
  gap: 0.5rem;
}

.empty-state {
  min-height: 46vh;
  display: grid;
  place-content: center;
  gap: 0.6rem;
  text-align: center;
}

.empty-state a {
  color: var(--accent-strong);
}

@media (max-width: 1200px) {
  .video-page {
    grid-template-columns: 1fr;
  }

  .player-column,
  .related-column {
    border-radius: 16px;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
