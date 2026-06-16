import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { categories, mockVideos } from '../mock/data'

export const useVideoStore = defineStore('video', () => {
  const videos = ref(mockVideos)
  const activeCategory = ref<(typeof categories)[number]>('All')
  const searchQuery = ref('')

  const featuredVideo = computed(() => videos.value[0])

  const filteredVideos = computed(() => {
    const byCategory =
      activeCategory.value === 'All'
        ? videos.value
        : videos.value.filter((video) => video.category === activeCategory.value)

    const query = searchQuery.value.trim().toLowerCase()
    if (!query) {
      return byCategory
    }

    return byCategory.filter((video) => {
      const haystack = `${video.title} ${video.author} ${video.tags.join(' ')}`.toLowerCase()
      return haystack.includes(query)
    })
  })

  const trendingVideos = computed(() => videos.value.slice(0, 5))

  const getVideoById = (id: number) => videos.value.find((video) => video.id === id)

  const getRelatedVideos = (id: number) => {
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

  return {
    videos,
    activeCategory,
    searchQuery,
    featuredVideo,
    filteredVideos,
    trendingVideos,
    getVideoById,
    getRelatedVideos,
  }
})
