export interface VideoStat {
  views: string
  likes: string
  comments: string
}

export interface Video {
  id: number
  title: string
  cover: string
  videoUrl?: string
  author: string
  authorAvatar: string
  publishedAt: string
  duration: string
  category: string
  tags: string[]
  summary: string
  stats: VideoStat
}
