<script setup>
import { computed, reactive, ref } from 'vue'
import { Search, Bell, Video, Menu, X, UploadCloud } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { categories } from '../mock/data'
import { FEED_MODES, useVideoStore } from '../stores/videoStore'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue', 'toggleSidebar'])
const router = useRouter()
const store = useVideoStore()

const isUploadOpen = ref(false)
const isNotificationOpen = ref(false)
const uploadError = ref('')

const uploadForm = reactive({
  title: '',
  author: '',
  category: 'Lifestyle',
  summary: '',
  tags: '',
  duration: '08:00',
})

const notificationItems = computed(() => {
  const items = []

  if (store.uploadedVideoIds.length > 0) {
    items.push(`${store.uploadedVideoIds.length} uploaded video${store.uploadedVideoIds.length > 1 ? 's' : ''}`)
  }

  if (store.watchLaterVideoIds.length > 0) {
    items.push(`${store.watchLaterVideoIds.length} videos in Watch Later`)
  }

  if (store.favoriteVideoIds.length > 0) {
    items.push(`${store.favoriteVideoIds.length} favorited videos`)
  }

  if (store.historyVideoIds.length > 0) {
    items.push(`Recently watched ${store.historyVideoIds.length} videos`)
  }

  return items.length > 0 ? items : ['All caught up. New activity will appear here.']
})

const handleInput = (event) => {
  const value = event.target.value
  emit('update:modelValue', value)
}

const toggleNotifications = () => {
  isNotificationOpen.value = !isNotificationOpen.value
}

const openUpload = () => {
  uploadError.value = ''
  isUploadOpen.value = true
  isNotificationOpen.value = false
}

const closeUpload = () => {
  isUploadOpen.value = false
}

const resetUploadForm = () => {
  uploadForm.title = ''
  uploadForm.author = ''
  uploadForm.category = 'Lifestyle'
  uploadForm.summary = ''
  uploadForm.tags = ''
  uploadForm.duration = '08:00'
}

const submitUpload = async () => {
  if (!uploadForm.title.trim() || !uploadForm.author.trim()) {
    uploadError.value = 'Title and creator are required.'
    return
  }

  const normalizedTags = uploadForm.tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)

  const newVideo = store.addUploadedVideo({
    title: uploadForm.title.trim(),
    author: uploadForm.author.trim(),
    category: uploadForm.category,
    summary: uploadForm.summary.trim() || 'Fresh upload from creator studio.',
    duration: uploadForm.duration.trim() || '08:00',
    tags: normalizedTags,
  })

  store.setFeedMode(FEED_MODES.FOR_YOU)
  store.setActiveCategory('All')

  resetUploadForm()
  isUploadOpen.value = false

  await router.push({ name: 'home' })

  if (newVideo) {
    store.recordWatch(newVideo.id)
  }
}
</script>

<template>
  <header class="topbar">
    <button
      class="icon-btn mobile-only"
      type="button"
      @click="emit('toggleSidebar')"
      aria-label="Toggle navigation"
    >
      <Menu :size="20" />
    </button>

    <RouterLink to="/" class="brand">
      <span class="brand-mark">B</span>
      <span class="brand-text">BiliPrime</span>
    </RouterLink>

    <label class="search-wrap" aria-label="Search videos">
      <Search :size="18" class="search-icon" />
      <input
        :value="props.modelValue"
        type="search"
        placeholder="Search creators, titles, tags"
        @input="handleInput"
      />
    </label>

    <div class="topbar-actions">
      <button class="action-pill" type="button" @click="openUpload">
        <Video :size="18" />
        <span>Upload</span>
      </button>

      <div class="notify-wrap">
        <button class="icon-btn" type="button" aria-label="Notifications" @click="toggleNotifications">
          <Bell :size="18" />
        </button>

        <div v-if="isNotificationOpen" class="notify-panel">
          <p class="notify-title">Notifications</p>
          <ul>
            <li v-for="item in notificationItems" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>

      <RouterLink to="/me" class="avatar-link" aria-label="Go to my page">
        <img
          class="avatar"
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80"
          alt="Current user avatar"
        />
      </RouterLink>
    </div>
  </header>

  <div v-if="isUploadOpen" class="overlay" @click.self="closeUpload">
    <section class="upload-modal">
      <header class="modal-head">
        <h2>Upload Mock Video</h2>
        <button class="icon-btn close-btn" type="button" aria-label="Close upload" @click="closeUpload">
          <X :size="16" />
        </button>
      </header>

      <div class="modal-body">
        <label>
          <span>Title</span>
          <input v-model="uploadForm.title" type="text" placeholder="Add a title" />
        </label>

        <label>
          <span>Creator</span>
          <input v-model="uploadForm.author" type="text" placeholder="Creator name" />
        </label>

        <label>
          <span>Category</span>
          <select v-model="uploadForm.category">
            <option v-for="category in categories.filter((item) => item !== 'All')" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </label>

        <label>
          <span>Duration</span>
          <input v-model="uploadForm.duration" type="text" placeholder="08:00" />
        </label>

        <label>
          <span>Tags (comma separated)</span>
          <input v-model="uploadForm.tags" type="text" placeholder="devlog, live, tutorial" />
        </label>

        <label>
          <span>Summary</span>
          <textarea v-model="uploadForm.summary" rows="3" placeholder="Short video summary" />
        </label>

        <p v-if="uploadError" class="form-error">{{ uploadError }}</p>
      </div>

      <footer class="modal-actions">
        <button class="ghost-btn" type="button" @click="closeUpload">Cancel</button>
        <button class="submit-btn" type="button" @click="submitUpload">
          <UploadCloud :size="16" />
          Publish Mock Upload
        </button>
      </footer>
    </section>
  </div>
</template>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  display: grid;
  grid-template-columns: auto auto 1fr auto;
  align-items: center;
  gap: 1rem;
  min-height: 72px;
  padding: 0 1.25rem;
  background: color-mix(in srgb, var(--surface-1) 88%, transparent);
  border-bottom: 1px solid var(--line-soft);
  backdrop-filter: blur(14px);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: inherit;
  text-decoration: none;
}

.brand-mark {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--accent), var(--accent-strong));
  color: white;
  font-weight: 800;
}

.brand-text {
  font-family: var(--font-heading);
  font-weight: 700;
  letter-spacing: 0.02em;
}

.search-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.search-wrap input {
  width: min(640px, 100%);
  height: 44px;
  border-radius: 999px;
  border: 1px solid var(--line-soft);
  background: var(--surface-2);
  color: var(--text-primary);
  padding: 0 1rem 0 2.75rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-wrap input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 14%, transparent);
  outline: none;
}

.search-icon {
  position: absolute;
  left: 0.95rem;
  color: var(--text-muted);
}

.topbar-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
}

.action-pill {
  height: 40px;
  border-radius: 999px;
  border: 1px solid var(--line-soft);
  padding: 0 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--text-primary);
  background: var(--surface-2);
  transition: background 0.2s ease, border-color 0.2s ease;
}

.action-pill:hover {
  background: var(--surface-3);
  border-color: var(--line-strong);
}

.notify-wrap {
  position: relative;
}

.notify-panel {
  position: absolute;
  right: 0;
  top: calc(100% + 0.45rem);
  width: 280px;
  border-radius: 14px;
  border: 1px solid var(--line-soft);
  background: var(--surface-1);
  box-shadow: var(--shadow-lg);
  padding: 0.75rem;
}

.notify-title {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.notify-panel ul {
  margin: 0.6rem 0 0;
  padding-left: 1rem;
  color: var(--text-secondary);
  display: grid;
  gap: 0.45rem;
}

.notify-panel li {
  font-size: 0.82rem;
}

.icon-btn {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid var(--line-soft);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  background: var(--surface-2);
  transition: background 0.2s ease, color 0.2s ease;
}

.icon-btn:hover {
  background: var(--surface-3);
  color: var(--text-primary);
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  object-fit: cover;
  border: 2px solid var(--line-soft);
}

.avatar-link {
  border-radius: 999px;
  display: inline-flex;
  transition: transform 0.2s ease;
}

.avatar-link:hover {
  transform: translateY(-1px);
}

.mobile-only {
  display: none;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(7, 11, 24, 0.5);
  display: grid;
  place-items: center;
  padding: 1rem;
}

.upload-modal {
  width: min(560px, 100%);
  border-radius: 18px;
  border: 1px solid var(--line-soft);
  background: linear-gradient(160deg, var(--surface-1), var(--surface-2));
  box-shadow: var(--shadow-xl);
  overflow: hidden;
}

.modal-head,
.modal-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--line-soft);
}

.modal-actions {
  border-bottom: 0;
  border-top: 1px solid var(--line-soft);
}

.modal-head h2 {
  margin: 0;
  font-size: 1.02rem;
  font-family: var(--font-heading);
}

.close-btn {
  width: 32px;
  height: 32px;
}

.modal-body {
  padding: 1rem;
  display: grid;
  gap: 0.75rem;
}

.modal-body label {
  display: grid;
  gap: 0.35rem;
}

.modal-body span {
  font-size: 0.8rem;
  color: var(--text-secondary);
  font-weight: 600;
}

.modal-body input,
.modal-body select,
.modal-body textarea {
  width: 100%;
  border: 1px solid var(--line-soft);
  border-radius: 10px;
  background: var(--surface-1);
  color: var(--text-primary);
  padding: 0.55rem 0.65rem;
}

.form-error {
  margin: 0;
  color: #d92d20;
  font-size: 0.8rem;
}

.ghost-btn,
.submit-btn {
  height: 38px;
  border-radius: 999px;
  border: 1px solid var(--line-soft);
  padding: 0 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.ghost-btn {
  background: var(--surface-1);
}

.submit-btn {
  color: white;
  border-color: transparent;
  background: linear-gradient(135deg, var(--accent), var(--accent-strong));
}

@media (max-width: 900px) {
  .topbar {
    grid-template-columns: auto auto 1fr auto;
    gap: 0.6rem;
    min-height: 64px;
    padding: 0 0.8rem;
  }

  .brand-text,
  .action-pill span {
    display: none;
  }

  .mobile-only {
    display: inline-flex;
  }

  .search-wrap input {
    width: 100%;
  }

  .notify-panel {
    right: -50px;
    width: 240px;
  }
}
</style>

