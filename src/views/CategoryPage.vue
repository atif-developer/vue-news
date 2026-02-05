<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">{{ categoryName }}</h1>
            <p v-if="categoryDescription" class="mt-2 text-gray-600">{{ categoryDescription }}</p>
            <p class="mt-2 text-sm text-gray-500">
              {{ articles.length }} articles found
            </p>
          </div>
          <div class="flex items-center space-x-2">
            <button @click="sortBy = 'latest'"
              :class="['px-3 py-1 text-sm rounded-md border', sortBy === 'latest' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-white text-gray-700 border-gray-300']">
              Latest
            </button>
            <button @click="sortBy = 'popular'"
              :class="['px-3 py-1 text-sm rounded-md border', sortBy === 'popular' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-white text-gray-700 border-gray-300']">
              Most Popular
            </button>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p class="mt-4 text-gray-600">Loading articles...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center py-12 bg-red-50 rounded-lg">
        <svg class="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <h3 class="mt-2 text-sm font-medium text-red-800">Error loading articles</h3>
        <p class="mt-1 text-sm text-red-600">{{ error }}</p>
      </div>

      <!-- Articles Grid -->
      <div v-else-if="filteredArticles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="article in filteredArticles" :key="article.id"
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <router-link :to="`/Detail/${article.id}`">
            <div class="relative h-48 overflow-hidden">
              <img :src="getArticleImage(article)" :alt="article.title"
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                @error="handleImageError" />
              <div class="absolute top-3 left-3">
                <span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                  {{ article.status }}
                </span>
              </div>
            </div>
          </router-link>
          <!-- Article Image -->

          <!-- Article Content -->
          <div class="p-5">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                {{ article.category_name || 'Uncategorized' }}
              </span>
              <span class="text-xs text-gray-500">
                {{ formatDate(article.created_at) }}
              </span>
            </div>

            <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
              {{ article.title }}
            </h3>

            <p class="text-gray-600 text-sm mb-4 line-clamp-3">
              {{ article.content }}
            </p>
            <div class="flex items-center justify-evenly space-x-2">
              <div v-if="isLoggedIn" class="relative ml-3">
                <Button variant="ghost" size="sm" class="h-8 w-8 p-0" @click.prevent="saveArticle(article.id)">
                  <Bookmark class="h-4 w-4" />
                </Button>
              </div>
              <div v-else>
                <router-link to="/login">
                  <Button variant="ghost" size="sm" class="h-8 w-8 p-0">
                    <Bookmark class="h-4 w-4" />
                  </Button>
                </router-link>
              </div>

              <Button variant="ghost" size="sm" class="h-8 w-8 p-0" @click.prevent="shareArticle">
                <Share2 class="h-4 w-4" />
              </Button>
            </div>
            <!-- Article Stats -->
            <div class="flex items-center justify-between text-sm text-gray-500 border-t pt-3">
              <div class="flex items-center space-x-4">
                <span class="flex items-center">
                  <svg class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {{ article.views || 0 }}
                </span>
                <span class="flex items-center">
                  <svg class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  {{ article.comments_count || 0 }}
                </span>
              </div>
              <span class="font-medium">{{ article.author?.username || 'Unknown' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12 bg-white rounded-lg shadow">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">No articles found</h3>
        <p class="mt-1 text-sm text-gray-500">No articles have been published in "{{ categoryName }}" category yet.</p>
        <div class="mt-6">
          <router-link to="/"
            class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
            Browse all articles
          </router-link>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="filteredArticles.length > 0" class="mt-8 flex justify-center">
        <div class="flex space-x-2">
          <button @click="prevPage" :disabled="currentPage === 1"
            :class="['px-4 py-2 text-sm rounded-md border', currentPage === 1 ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50']">
            Previous
          </button>
          <span class="px-4 py-2 text-sm text-gray-700">
            Page {{ currentPage }} of {{ totalPages }}
          </span>
          <button @click="nextPage" :disabled="currentPage === totalPages"
            :class="['px-4 py-2 text-sm rounded-md border', currentPage === totalPages ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50']">
            Next
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { authApiService, publicApiService } from '@/services/api'
import { Button } from '@/components/ui/button'
import { Bookmark, Share2 } from 'lucide-vue-next'
import Toast from '@/components/Toast'
import { useAuthStore } from '@/stores/auth'

interface Article {
  id: number
  title: string
  content?: string
  image?: string
  category_name: string
  category?: {
    id: number
    name: string
  }
  status?: string
  views?: number
  comments_count?: number
  author?: {
    username?: string
    name?: string
  }
  published_date?: string
  created_at?: string
  updated_at?: string
  featured?: boolean
}

export default defineComponent({
  name: 'CategoryPage',

  props: {
    name: {  // Route se name aayega
      type: String,
      required: true
    }
  },
  components: {
    Button,
    Bookmark,
    Share2
  },

  data() {
    return {
      loading: true,
      articles: [] as Article[],
      categoryName: '',
      categoryDescription: '',
      error: '',
      sortBy: 'latest',
      currentPage: 1,
      pageSize: 9,
      authStore: useAuthStore(),
    }
  },

  computed: {
    filteredArticles(): Article[] {
      let filtered = [...this.articles]

      // Sort articles
      if (this.sortBy === 'latest') {
        filtered.sort((a, b) => {
          const dateA = a.created_at || ''
          const dateB = b.updated_at || ''
          return new Date(dateB).getTime() - new Date(dateA).getTime()
        })
      } else if (this.sortBy === 'popular') {
        filtered.sort((a, b) => (b.views || 0) - (a.views || 0))
      }

      // Pagination
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return filtered.slice(start, end)
    },

    totalPages(): number {
      return Math.ceil(this.articles.length / this.pageSize)
    },
    isLoggedIn() {
      return this.authStore.isAuthenticated
    },
  },

  watch: {
    '$route.params.name': {
      immediate: true,
      handler(newName) {
        if (newName) {
          this.loadCategoryArticles(newName)
        }
      }
    }
  },

  methods: {
    async loadCategoryArticles(categoryName: string) {
      this.loading = true
      this.error = ''
      this.categoryName = this.formatCategoryName(categoryName)
      try {
        const response = await publicApiService.getCategoryArticles(categoryName)
        const data = await response.results
        this.articles = data.results || data || []
      } catch (err: any) {
        console.error('Error loading category articles:', err)
        this.error = err.message || 'Failed to load articles'
        this.articles = []
      } finally {
        this.loading = false
      }
    },

    formatCategoryName(name: string): string {
      // Convert "world-news" to "World News"
      return name
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase())
    },

    getArticleImage(article: Article): string {
      return article.image ||
        'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=200&q=80'
    },

    formatDate(dateString: string | undefined): string {
      if (!dateString) return 'N/A'
      try {
        return new Date(dateString).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })
      } catch {
        return dateString
      }
    },

    handleImageError(event: Event) {
      const img = event.target as HTMLImageElement
      img.src = 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=200&q=80'
    },

    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },

    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    shareArticle(e: Event) {
      e.preventDefault()
      e.stopPropagation()
      if (navigator.share) {
        navigator.share({
          // @ts-ignore
          title: this.articles.title,
          // @ts-ignore
          text: this.articles.content.substring(0, 100) + '...',
          // @ts-ignore
          url: `${window.location.origin}/Detail/${this.articles.id}`
        })
          .then(() => console.log('Shared successfully'))
          .catch((error) => console.log('Error sharing:', error))
      } else {
        // Fallback: Copy to clipboard
        // @ts-ignore
        const shareUrl = `${window.location.origin}/Detail/${this.articles.id}`
        navigator.clipboard.writeText(shareUrl)
          .then(() => {
            console.log('URL copied to clipboard:', shareUrl)
            // Show toast notification
            // this.$toast({
            //   title: 'Link Copied',
            //   description: 'Article link copied to clipboard',
            // })
          })
          .catch(err => console.error('Failed to copy:', err))
      }
    },
    async saveArticle(id: any) {
      try {
        const res = await authApiService.fav_add_remove(id)
        Toast.fire({
          icon: "success",
          title: res.message
        });
      } catch (error) {
        console.log(error)
      }
    },
  },

  mounted() {
    this.loadCategoryArticles(this.name)
  }
})
</script>

<style scoped>
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.line-clamp-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}
</style>