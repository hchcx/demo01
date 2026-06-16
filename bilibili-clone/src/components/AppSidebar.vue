<script setup>
import { Home, Flame, Tv, Clock3, Bookmark, Heart, UserRound } from 'lucide-vue-next'
import { useRoute, useRouter } from 'vue-router'
import { quickNav } from '../mock/data'
import { FEED_MODES, useVideoStore } from '../stores/videoStore'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue'])
const router = useRouter()
const route = useRoute()
const store = useVideoStore()

const iconMap = [Home, Flame, Tv, Clock3, Bookmark, Heart, Flame]
const navFeedModeMap = {
  'For You': FEED_MODES.FOR_YOU,
  Trending: FEED_MODES.TRENDING,
  Subscriptions: FEED_MODES.SUBSCRIPTIONS,
  'Live Now': FEED_MODES.LIVE_NOW,
  History: FEED_MODES.HISTORY,
  'Watch Later': FEED_MODES.WATCH_LATER,
  Favorites: FEED_MODES.FAVORITES,
}

const closeSidebar = () => {
  emit('update:modelValue', false)
}

const switchFeed = async (item) => {
  const mode = navFeedModeMap[item]

  if (!mode) {
    closeSidebar()
    return
  }

  store.setFeedMode(mode)
  closeSidebar()

  if (route.name !== 'home') {
    await router.push({ name: 'home' })
  }
}

const openMyPage = async () => {
  closeSidebar()

  if (route.name !== 'me') {
    await router.push({ name: 'me' })
  }
}
</script>

<template>
  <aside class="sidebar" :class="{ open: props.modelValue }">
    <nav class="nav-group" aria-label="Primary">
      <button
        v-for="(item, index) in quickNav"
        :key="item"
        class="nav-item"
        :class="{ active: store.feedMode === navFeedModeMap[item] }"
        type="button"
        @click="switchFeed(item)"
      >
        <component :is="iconMap[index]" :size="17" />
        <span>{{ item }}</span>
      </button>
    </nav>

    <button
      class="nav-item me-entry"
      :class="{ active: route.name === 'me' }"
      type="button"
      @click="openMyPage"
    >
      <UserRound :size="17" />
      <span>My Page</span>
    </button>

    <div class="sub-block">
      <p class="sub-title">Subscription Highlights</p>
      <p class="sub-text">4 channels uploaded in the last hour.</p>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 248px;
  flex-shrink: 0;
  padding: 1.1rem 0.8rem;
  border-right: 1px solid var(--line-soft);
  background: var(--surface-1);
}

.nav-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.nav-item {
  min-height: 44px;
  border-radius: 12px;
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0 0.8rem;
  color: var(--text-secondary);
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.nav-item:hover {
  background: var(--surface-2);
  color: var(--text-primary);
  border-color: var(--line-soft);
}

.nav-item.active {
  color: var(--text-primary);
  border-color: transparent;
  background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, white), var(--surface-2));
}

.me-entry {
  width: 100%;
  margin-top: 0.6rem;
}

.sub-block {
  margin-top: 1.25rem;
  border-radius: 14px;
  padding: 0.85rem;
  background: linear-gradient(160deg, var(--surface-2), var(--surface-3));
  border: 1px solid var(--line-soft);
}

.sub-title {
  font-family: var(--font-heading);
  font-size: 0.92rem;
  margin-bottom: 0.35rem;
}

.sub-text {
  font-size: 0.82rem;
  color: var(--text-muted);
  line-height: 1.45;
}

@media (max-width: 900px) {
  .sidebar {
    position: fixed;
    left: 0;
    top: 64px;
    bottom: 0;
    z-index: 25;
    transform: translateX(-100%);
    transition: transform 0.2s ease;
    box-shadow: var(--shadow-xl);
  }

  .sidebar.open {
    transform: translateX(0);
  }
}
</style>
