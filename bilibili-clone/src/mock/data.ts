import type { Video } from '../types/video'

export const categories = [
  'All',
  'Anime',
  'Gaming',
  'Music',
  'Tech',
  'Lifestyle',
  'Documentary',
  'Movies',
] as const

export const quickNav = [
  'For You',
  'Trending',
  'Subscriptions',
  'Live Now',
  'History',
  'Watch Later',
  'Favorites',
]

export const mockVideos: Video[] = [
  {
    id: 101,
    title: 'Inside a 3D Anime Pipeline: Storyboard to Final Frame',
    cover:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    author: 'Studio Northlight',
    authorAvatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    publishedAt: '2 days ago',
    duration: '18:24',
    category: 'Anime',
    tags: ['animation', 'behind-the-scenes', 'workflow'],
    summary: 'A deep production breakdown of modern anime rendering and compositing.',
    stats: { views: '1.4M', likes: '86K', comments: '5.2K' },
  },
  {
    id: 102,
    title: 'RTX Build Guide 2026: Quiet, Cool, and Future-Proof',
    cover:
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    author: 'Byte Architect',
    authorAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    publishedAt: '5 days ago',
    duration: '24:12',
    category: 'Tech',
    tags: ['pc build', 'hardware', 'guide'],
    summary: 'Balanced parts list, thermal strategy, and benchmark walkthrough.',
    stats: { views: '972K', likes: '54K', comments: '3.8K' },
  },
  {
    id: 103,
    title: 'Street Food Midnight Tour: 12 Dishes, 1 Night',
    cover:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    author: 'Nora Travels',
    authorAvatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    publishedAt: '1 week ago',
    duration: '16:09',
    category: 'Lifestyle',
    tags: ['food', 'travel', 'vlog'],
    summary: 'From neon alleys to hidden kitchens, this route is worth every stop.',
    stats: { views: '680K', likes: '41K', comments: '1.9K' },
  },
  {
    id: 104,
    title: 'Live Session: Lo-fi and Strings in a Single Take',
    cover:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    author: 'Aria Lane',
    authorAvatar:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80',
    publishedAt: '3 days ago',
    duration: '12:58',
    category: 'Music',
    tags: ['live', 'lofi', 'studio'],
    summary: 'A warm analog set with layered textures and no post-processing tricks.',
    stats: { views: '1.1M', likes: '77K', comments: '4.6K' },
  },
  {
    id: 105,
    title: 'Strategy Breakdown: Last 3 Rounds That Changed the Match',
    cover:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    author: 'Map Control',
    authorAvatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    publishedAt: '9 hours ago',
    duration: '09:41',
    category: 'Gaming',
    tags: ['analysis', 'fps', 'esports'],
    summary: 'Positioning, utility economy, and tempo shifts explained frame by frame.',
    stats: { views: '436K', likes: '32K', comments: '2.1K' },
  },
  {
    id: 106,
    title: 'Mini Documentary: How Cities Design for Night Walkability',
    cover:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    author: 'Urban Atlas',
    authorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    publishedAt: '4 days ago',
    duration: '20:33',
    category: 'Documentary',
    tags: ['city', 'design', 'mobility'],
    summary: 'A visual study of safety, signage, and human-centered public spaces.',
    stats: { views: '523K', likes: '28K', comments: '1.3K' },
  },
  {
    id: 107,
    title: 'Cinematic Lighting on a Budget: Five Practical Setups',
    cover:
      'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    author: 'Frame Theory',
    authorAvatar:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    publishedAt: '6 days ago',
    duration: '14:05',
    category: 'Movies',
    tags: ['filmmaking', 'lighting', 'tutorial'],
    summary: 'Simple modifiers and placement tricks for premium-looking shots.',
    stats: { views: '812K', likes: '49K', comments: '2.7K' },
  },
  {
    id: 108,
    title: 'Week in Motion Design: UI Transitions That Feel Expensive',
    cover:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    author: 'Motion Craft',
    authorAvatar:
      'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=200&q=80',
    publishedAt: '11 days ago',
    duration: '11:26',
    category: 'Tech',
    tags: ['ui', 'motion', 'design'],
    summary: 'Timing curves, hierarchy, and staging principles for richer interactions.',
    stats: { views: '389K', likes: '26K', comments: '980' },
  },
]
