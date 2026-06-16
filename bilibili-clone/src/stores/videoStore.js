import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { categories, mockVideos } from '../mock/data'

export const FEED_MODES = {
  FOR_YOU: 'for-you',
  TRENDING: 'trending',
  SUBSCRIPTIONS: 'subscriptions',
  LIVE_NOW: 'live-now',
  HISTORY: 'history',
  WATCH_LATER: 'watch-later',
  FAVORITES: 'favorites',
}

const FEED_MODE_LABELS = {
  [FEED_MODES.FOR_YOU]: 'For You',
  [FEED_MODES.TRENDING]: 'Trending',
  [FEED_MODES.SUBSCRIPTIONS]: 'Subscriptions',
  [FEED_MODES.LIVE_NOW]: 'Live Now',
  [FEED_MODES.HISTORY]: 'History',
  [FEED_MODES.WATCH_LATER]: 'Watch Later',
  [FEED_MODES.FAVORITES]: 'Favorites',
}

const parseCompactNumber = (value) => {
  if (typeof value !== 'string') {
    return 0
  }

  const normalized = value.replace(/,/g, '').trim().toUpperCase()
  const amount = Number.parseFloat(normalized)

  if (Number.isNaN(amount)) {
    return 0
  }

  if (normalized.endsWith('M')) {
    return amount * 1_000_000
  }

  if (normalized.endsWith('K')) {
    return amount * 1_000
  }

  return amount
}

const includesQuery = (video, query) => {
  if (!query) {
    return true
  }

  const haystack = `${video.title} ${video.author} ${video.tags.join(' ')}`.toLowerCase()
  return haystack.includes(query)
}

export const useVideoStore = defineStore('video', () => {
  const videos = ref([...mockVideos])
  const activeCategory = ref('All')
  const searchQuery = ref('')
  const feedMode = ref(FEED_MODES.FOR_YOU)

  const likedVideoIds = ref([])
  const favoriteVideoIds = ref([])
  const watchLaterVideoIds = ref([])
  const historyVideoIds = ref([])
  const subscribedAuthors = ref([])
  const uploadedVideoIds = ref([])

  const featuredVideo = computed(() => videos.value[0])
  const feedModeLabel = computed(() => FEED_MODE_LABELS[feedMode.value] ?? 'For You')

  const categoryAndSearchFilteredVideos = computed(() => {
    const byCategory =
      activeCategory.value === 'All'
        ? videos.value
        : videos.value.filter((video) => video.category === activeCategory.value)

    const query = searchQuery.value.trim().toLowerCase()
    return byCategory.filter((video) => includesQuery(video, query))
  })

  const filteredVideos = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    const byMode = categoryAndSearchFilteredVideos.value

    switch (feedMode.value) {
      case FEED_MODES.TRENDING:
        return [...byMode]
          .sort((a, b) => parseCompactNumber(b.stats.views) - parseCompactNumber(a.stats.views))
          .slice(0, 24)
      case FEED_MODES.SUBSCRIPTIONS:
        return byMode.filter((video) => subscribedAuthors.value.includes(video.author))
      case FEED_MODES.LIVE_NOW:
        return byMode.filter((video) => {
          const liveHint = `${video.title} ${video.tags.join(' ')}`.toLowerCase()
          return liveHint.includes('live')
        })
      case FEED_MODES.HISTORY:
        return historyVideoIds.value
          .map((id) => videos.value.find((video) => video.id === id))
          .filter(Boolean)
          .filter((video) => {
            const inCategory = activeCategory.value === 'All' || video.category === activeCategory.value
            return inCategory && includesQuery(video, query)
          })
      case FEED_MODES.WATCH_LATER:
        return byMode.filter((video) => watchLaterVideoIds.value.includes(video.id))
      case FEED_MODES.FAVORITES:
        return byMode.filter((video) => favoriteVideoIds.value.includes(video.id))
      case FEED_MODES.FOR_YOU:
      default:
        return byMode
    }
  })

  const trendingVideos = computed(() => {
    const source = feedMode.value === FEED_MODES.TRENDING ? filteredVideos.value : videos.value

    return [...source]
      .sort((a, b) => parseCompactNumber(b.stats.views) - parseCompactNumber(a.stats.views))
      .slice(0, 5)
  })

  const getVideoById = (id) => videos.value.find((video) => video.id === id)

  const getRelatedVideos = (id) => {
    const current = getVideoById(id)

    if (!current) {
      return videos.value.slice(0, 5)
    }

    return videos.value
      .filter((video) => video.id !== id)
      .sort((a, b) => {
        const aScore = a.tags.filter((tag) => current.tags.includes(tag)).length
        const bScore = b.tags.filter((tag) => current.tags.includes(tag)).length
        return bScore - aScore
      })
      .slice(0, 6)
  }

  const setFeedMode = (mode) => {
    if (Object.values(FEED_MODES).includes(mode)) {
      feedMode.value = mode
    }
  }

  const setActiveCategory = (category) => {
    if (categories.includes(category)) {
      activeCategory.value = category
    }
  }

  const toggleVideoCollection = (collectionRef, videoId) => {
    const hasVideo = collectionRef.value.includes(videoId)

    collectionRef.value = hasVideo
      ? collectionRef.value.filter((id) => id !== videoId)
      : [videoId, ...collectionRef.value]
  }

  const toggleLike = (videoId) => {
    toggleVideoCollection(likedVideoIds, videoId)
  }

  const toggleFavorite = (videoId) => {
    toggleVideoCollection(favoriteVideoIds, videoId)
  }

  const toggleWatchLater = (videoId) => {
    toggleVideoCollection(watchLaterVideoIds, videoId)
  }

  const isLiked = (videoId) => likedVideoIds.value.includes(videoId)
  const isFavorited = (videoId) => favoriteVideoIds.value.includes(videoId)
  const isInWatchLater = (videoId) => watchLaterVideoIds.value.includes(videoId)

  const toggleSubscription = (author) => {
    if (!author) {
      return
    }

    const alreadySubscribed = subscribedAuthors.value.includes(author)
    subscribedAuthors.value = alreadySubscribed
      ? subscribedAuthors.value.filter((name) => name !== author)
      : [author, ...subscribedAuthors.value]
  }

  const isSubscribed = (author) => subscribedAuthors.value.includes(author)

  const recordWatch = (videoId) => {
    const targetVideo = getVideoById(videoId)

    if (!targetVideo) {
      return
    }

    historyVideoIds.value = [videoId, ...historyVideoIds.value.filter((id) => id !== videoId)]
  }

  const addUploadedVideo = ({
    title,
    author,
    category = 'Lifestyle',
    summary = 'Fresh upload from creator studio.',
    cover,
    videoUrl,
    authorAvatar,
    duration = '06:40',
    tags = [],
  }) => {
    const highestVideoId = videos.value.reduce((max, item) => Math.max(max, item.id), 0)
    const nextId = highestVideoId + 1

    const newVideo = {
      id: nextId,
      title: title || 'Untitled Upload',
      cover:
        cover ||
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      videoUrl: videoUrl || 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      author: author || 'Creator Studio',
      authorAvatar:
        authorAvatar ||
        'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=200&q=80',
      publishedAt: 'Just now',
      duration,
      category: categories.includes(category) ? category : 'Lifestyle',
      tags: ['upload', ...tags],
      summary,
      stats: { views: '0', likes: '0', comments: '0' },
    }

    videos.value = [newVideo, ...videos.value]
    uploadedVideoIds.value = [newVideo.id, ...uploadedVideoIds.value]

    return newVideo
  }

  return {
    videos,
    activeCategory,
    searchQuery,
    feedMode,
    feedModeLabel,
    likedVideoIds,
    favoriteVideoIds,
    watchLaterVideoIds,
    historyVideoIds,
    subscribedAuthors,
    uploadedVideoIds,
    featuredVideo,
    categoryAndSearchFilteredVideos,
    filteredVideos,
    trendingVideos,
    getVideoById,
    getRelatedVideos,
    setFeedMode,
    setActiveCategory,
    toggleLike,
    toggleFavorite,
    toggleWatchLater,
    toggleSubscription,
    isLiked,
    isFavorited,
    isInWatchLater,
    isSubscribed,
    recordWatch,
    addUploadedVideo,
  }
})
