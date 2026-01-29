<template>
  <div class="min-h-screen bg-background">
    <!-- Category Header -->
    <CategoryHeader :category="categoryInfo" />
    
    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Articles -->
        <div class="lg:col-span-2">
          <!-- Top Stories -->
          <TopStories :articles="topStories" />
          
          <!-- All Articles -->
          <AllArticles 
            :articles="filteredArticles" 
            :sort-by="sortBy"
            @sort-change="handleSortChange"
            @load-more="loadMoreArticles"
          />
        </div>
        
        <!-- Sidebar -->
        <div class="space-y-8">
          <!-- Category Stats -->
          <CategoryStats :stats="categoryStats" />
          
          <!-- Popular in Category -->
          <PopularInCategory :articles="popularArticles" />
          
          <!-- Category Editors -->
          <CategoryEditors :editors="categoryEditors" />
          
          <!-- Related Categories -->
          <RelatedCategories :categories="relatedCategories" />
          
          <!-- Newsletter for Category -->
          <CategoryNewsletter />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import CategoryHeader from '@/components/category/CategoryHeader.vue'
import TopStories from '@/components/category/TopStories.vue'
import AllArticles from '@/components/category/AllArticles.vue'
import CategoryStats from '@/components/category/CategoryStats.vue'
import PopularInCategory from '@/components/category/PopularInCategory.vue'
import CategoryEditors from '@/components/category/CategoryEditors.vue'
import RelatedCategories from '@/components/category/RelatedCategories.vue'
import CategoryNewsletter from '@/components/category/CategoryNewsletter.vue'

const route = useRoute()

// Category information
const categoryInfo = ref({
  name: route.params.id as string,
  title: '',
  description: '',
  color: '',
  icon: '',
  totalArticles: 0
})

// State
const sortBy = ref('latest')
const articles = ref<any[]>([])
const topStories = ref<any[]>([])
const popularArticles = ref<any[]>([])
const categoryEditors = ref<any[]>([])
const relatedCategories = ref<any[]>([])

// Computed
const categoryStats = computed(() => ({
  totalArticles: articles.value.length,
  thisWeek: articles.value.filter(a => 
    new Date(a.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  ).length,
  trending: articles.value.filter(a => a.trending).length,
  averageViews: Math.round(
    articles.value.reduce((sum, a) => sum + a.views, 0) / articles.value.length
  ) || 0
}))

const filteredArticles = computed(() => {
  let filtered = [...articles.value]
  
  // Filter by category
  filtered = filtered.filter(article => 
    article.category.toLowerCase() === categoryInfo.value.name.toLowerCase()
  )
  
  // Sort
  switch (sortBy.value) {
    case 'latest':
      filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      break
    case 'popular':
      filtered.sort((a, b) => b.views - a.views)
      break
    case 'trending':
      filtered.sort((a, b) => b.engagement - a.engagement)
      break
    case 'most-commented':
      filtered.sort((a, b) => b.comments - a.comments)
      break
  }
  
  return filtered
})

// Methods
const handleSortChange = (sortType: string) => {
  sortBy.value = sortType
}

const loadMoreArticles = () => {
  // In a real app, this would load more articles from an API
  console.log('Loading more articles...')
}

// Initialize category based on route parameter
const initializeCategory = () => {
  const categoryName = (route.params.id as string).toLowerCase()
  
  const categories = {
    politics: {
      title: 'Politics',
      description: 'Latest political news, analysis, and commentary on government, elections, and policy.',
      color: 'bg-blue-500',
      icon: 'Landmark',
      totalArticles: 1245
    },
    technology: {
      title: 'Technology',
      description: 'Breaking tech news, product reviews, and insights into the digital revolution.',
      color: 'bg-purple-500',
      icon: 'Cpu',
      totalArticles: 1892
    },
    business: {
      title: 'Business',
      description: 'Market updates, company news, and economic analysis from around the world.',
      color: 'bg-green-500',
      icon: 'Briefcase',
      totalArticles: 1567
    },
    sports: {
      title: 'Sports',
      description: 'Live scores, game highlights, and sports news from all major leagues.',
      color: 'bg-red-500',
      icon: 'Trophy',
      totalArticles: 2341
    },
    entertainment: {
      title: 'Entertainment',
      description: 'Movie reviews, celebrity news, music releases, and entertainment industry updates.',
      color: 'bg-pink-500',
      icon: 'Film',
      totalArticles: 1789
    },
    health: {
      title: 'Health',
      description: 'Medical news, wellness tips, and healthcare industry developments.',
      color: 'bg-teal-500',
      icon: 'Heart',
      totalArticles: 1123
    },
    science: {
      title: 'Science',
      description: 'Latest scientific discoveries, research breakthroughs, and space exploration news.',
      color: 'bg-indigo-500',
      icon: 'FlaskConical',
      totalArticles: 987
    },
    world: {
      title: 'World',
      description: 'International news, global affairs, and stories from around the globe.',
      color: 'bg-yellow-500',
      icon: 'Globe',
      totalArticles: 2045
    }
  }
  
  // Default category if not found
  const category = categories[categoryName as keyof typeof categories] || {
    title: categoryName.charAt(0).toUpperCase() + categoryName.slice(1),
    description: `Latest news and articles about ${categoryName}`,
    color: 'bg-gray-500',
    icon: 'Newspaper',
    totalArticles: 0
  }
  
  categoryInfo.value = {
    name: categoryName,
    ...category
  }
  
  // Load articles for this category
  loadCategoryArticles(categoryName)
}

const loadCategoryArticles = (categoryName: string) => {
  // Mock data - In a real app, this would be an API call
  const mockArticles = [
    {
      id: 1,
      title: 'New Legislation Passes House Vote',
      excerpt: 'The new bill aims to reform healthcare policies with bipartisan support.',
      category: 'Politics',
      author: 'Political Desk',
      date: '2024-01-15',
      readTime: '4 min',
      image: 'https://images.unsplash.com/photo-1551135049-8a33b2fb2f5e?w=400&h=250&fit=crop',
      views: 42345,
      comments: 234,
      trending: true,
      engagement: 95
    },
    {
      id: 2,
      title: 'Market Analysis: Tech Stocks Rally',
      excerpt: 'Major tech companies see significant gains following positive earnings reports.',
      category: 'Business',
      author: 'Finance Desk',
      date: '2024-01-15',
      readTime: '3 min',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop',
      views: 38456,
      comments: 189,
      trending: true,
      engagement: 87
    },
    {
      id: 3,
      title: 'AI Breakthrough Announced',
      excerpt: 'Researchers develop new AI model capable of complex reasoning tasks.',
      category: 'Technology',
      author: 'Tech Desk',
      date: '2024-01-15',
      readTime: '5 min',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop',
      views: 51234,
      comments: 342,
      trending: true,
      engagement: 98
    },
    {
      id: 4,
      title: 'Championship Game Sets Records',
      excerpt: 'Historic victory with record-breaking viewership numbers.',
      category: 'Sports',
      author: 'Sports Desk',
      date: '2024-01-14',
      readTime: '2 min',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=250&fit=crop',
      views: 78234,
      comments: 456,
      trending: true,
      engagement: 96
    }
  ]
  
  articles.value = mockArticles.filter(article => 
    article.category.toLowerCase() === categoryName.toLowerCase()
  )
  
  // Set top stories (first 3 articles)
  topStories.value = articles.value.slice(0, 3)
  
  // Set popular articles (sorted by views)
  popularArticles.value = [...articles.value]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5)
  
  // Set category editors
  categoryEditors.value = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Senior Editor',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d1?w=200&h=200&fit=crop',
      articles: 45,
      expertise: 'Policy Analysis'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Political Analyst',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      articles: 32,
      expertise: 'Election Coverage'
    }
  ]
  
  // Set related categories
  relatedCategories.value = [
    { name: 'Economy', articles: 234, color: 'bg-green-100 text-green-800' },
    { name: 'International', articles: 189, color: 'bg-blue-100 text-blue-800' },
    { name: 'Technology', articles: 312, color: 'bg-purple-100 text-purple-800' }
  ]
}

// Watch for route changes
watch(() => route.params.id, () => {
  initializeCategory()
})

// Initialize on mount
onMounted(() => {
  initializeCategory()
})
</script>