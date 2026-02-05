<!-- AllArticlesPage.vue -->
<template>
    <div class="min-h-screen bg-gray-50">
        <!-- Optional: Navbar agar chahiye toh -->
        <!-- <NewsNavbar /> -->

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <!-- Page Header -->
            <div class="mb-8">
                <div class="flex items-center justify-between">
                    <div>
                        <h1 class="text-3xl font-bold text-gray-900">All Articles</h1>
                        <p class="mt-2 text-gray-600">Browse all news articles published on our platform</p>
                        <p class="mt-2 text-sm text-gray-500">
                            {{ totalArticles }} articles • {{ filteredArticles.length }} showing
                        </p>
                    </div>

                    <!-- Filters -->
                    <div class="flex items-center space-x-4">
                        <!-- Category Filter -->
                        <div class="relative">
                            <select v-model="selectedCategory" v-on:change="onCategoryChange"
                                class="pl-3 pr-8 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white">
                                <option value="">All Categories</option>
                                <option v-for="category in categories" :key="category.id" :value="category.name">
                                    {{ category.name }}
                                </option>
                            </select>
                        </div>

                        <!-- Sort Options -->
                        <div class="flex space-x-2">
                            <button @click="setSort('latest')"
                                :class="['px-3 py-2 text-sm rounded-md border', sortBy === 'latest' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50']">
                                Latest
                            </button>
                            <button @click="setSort('popular')"
                                :class="['px-3 py-2 text-sm rounded-md border', sortBy === 'popular' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50']">
                                Most Popular
                            </button>
                        </div>

                        <!-- View Toggle -->
                        <div class="hidden md:flex items-center space-x-1 border border-gray-300 rounded-md p-1">
                            <button @click="viewMode = 'grid'"
                                :class="['p-2 rounded', viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700']">
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                            </button>
                            <button @click="viewMode = 'list'"
                                :class="['p-2 rounded', viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700']">
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Search Bar -->
                <div class="mt-6 max-w-md">
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input v-model="searchQuery" type="text" placeholder="Search articles..."
                            class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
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
                <button @click="fetchArticles"
                    class="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                    Try Again
                </button>
            </div>

            <!-- Articles Grid View -->
            <div v-else-if="viewMode === 'grid' && filteredArticles.length > 0"
                class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ArticleCard v-for="article in paginatedArticles" :key="article.id" :article="article"
                    variant="default" />
            </div>

            <!-- Articles List View -->
            <div v-else-if="viewMode === 'list' && filteredArticles.length > 0" class="space-y-4">
                <ArticleListCard v-for="article in paginatedArticles" :key="article.id" :article="article" />
            </div>

            <!-- Empty State -->
            <div v-else-if="!loading && filteredArticles.length === 0"
                class="text-center py-12 bg-white rounded-lg shadow">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <h3 class="mt-2 text-sm font-medium text-gray-900">No articles found</h3>
                <p class="mt-1 text-sm text-gray-500">
                    {{ searchQuery || selectedCategory ? 'Try changing your filters or search query' : 'No articles have been published yet' }}
                </p>
                <div class="mt-6">
                    <button v-if="searchQuery || selectedCategory" @click="clearFilters"
                        class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Clear Filters
                    </button>
                    <router-link v-else to="/"
                        class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Go to Home
                    </router-link>
                </div>
            </div>

            <!-- Pagination -->
            <div v-if="filteredArticles.length > 0"
                class="mt-8 flex items-center justify-between border-t border-gray-200 pt-8">
                <div class="flex-1 flex justify-between sm:hidden">
                    <button @click="prevPage" :disabled="currentPage === 1"
                        :class="['relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md', currentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50']">
                        Previous
                    </button>
                    <button @click="nextPage" :disabled="currentPage === totalPages"
                        :class="['ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md', currentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50']">
                        Next
                    </button>
                </div>
                <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                        <p class="text-sm text-gray-700">
                            Showing <span class="font-medium">{{ startIndex + 1 }}</span> to
                            <span class="font-medium">{{ endIndex }}</span> of
                            <span class="font-medium">{{ filteredArticles.length }}</span> results
                        </p>
                    </div>
                    <div>
                        <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                            <button @click="prevPage" :disabled="currentPage === 1"
                                :class="['relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium', currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50']">
                                <span class="sr-only">Previous</span>
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>

                            <!-- Page Numbers -->
                            <button v-for="page in visiblePages" :key="page" @click="goToPage(page)"
                                :class="['relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium', currentPage === page ? 'z-10 bg-blue-50 border-blue-500 text-blue-600' : 'text-gray-500 hover:bg-gray-50']">
                                {{ page }}
                            </button>

                            <button @click="nextPage" :disabled="currentPage === totalPages"
                                :class="['relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium', currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50']">
                                <span class="sr-only">Next</span>
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ArticleCard from '@/components/landing/ArticleCard.vue'
import ArticleListCard from '@/components/article/ArticleListCard.vue'
import { publicApiService } from '@/services/api'

interface Article {
  id: number
  title: string
  description?: string
  content?: string
  image?: string
  image_url?: string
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
  readTime: string
}

interface Category {
  id: number
  name: string
}

export default defineComponent({
  name: 'AllArticlesPage',
  
  components: {
    ArticleCard,
    ArticleListCard
  },
  
  data() {
    return {
      loading: true,
      allArticles: [] as Article[], // Store ALL articles
      categoryArticles: [] as Article[], // Store category-specific articles
      categories: [] as Category[],
      error: '',
      
      // Filters
      searchQuery: '',
      selectedCategory: '',
      sortBy: 'latest',
      viewMode: 'grid',
      
      // Pagination
      currentPage: 1,
      pageSize: 12,
      visiblePageCount: 5
    }
  },
  
  computed: {
    // Get current articles based on category selection
    currentArticles(): Article[] {
      if (this.selectedCategory) {
        // Return category-specific articles
        return this.categoryArticles
      } else {
        // Return all articles
        return this.allArticles
      }
    },
    
    totalArticles(): number {
      return this.allArticles.length
    },

    // Selected category display name
    selectedCategoryName(): string {
      if (!this.selectedCategory) return ''
      const category = this.categories.find(c => c.name === this.selectedCategory)
      return category?.name || this.selectedCategory
    },
    
    filteredArticles(): Article[] {
      // Use currentArticles instead of allArticles
      let filtered = [...this.currentArticles]
      
      // Search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(article => 
          article.title?.toLowerCase().includes(query) ||
          article.content?.toLowerCase().includes(query) ||
          article.category_name?.toLowerCase().includes(query)
        )
      }
      
      // Sort
      switch (this.sortBy) {
        case 'latest':
          filtered.sort((a, b) => {
            const dateA = a.published_date || a.created_at || a.updated_at || ''
            const dateB = b.published_date || b.created_at || b.updated_at || ''
            return new Date(dateB).getTime() - new Date(dateA).getTime()
          })
          break
          
        case 'popular':
          filtered.sort((a, b) => (b.views || 0) - (a.views || 0))
          break
          
        case 'title':
          filtered.sort((a, b) => (a.title || '').localeCompare(b.title || ''))
          break
      }
      
      return filtered
    },
    
    paginatedArticles(): Article[] {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.filteredArticles.slice(start, end)
    },
    
    totalPages(): number {
      return Math.ceil(this.filteredArticles.length / this.pageSize)
    },
    
    startIndex(): number {
      return (this.currentPage - 1) * this.pageSize
    },
    
    endIndex(): number {
      return Math.min(this.startIndex + this.pageSize, this.filteredArticles.length)
    },
    
    visiblePages(): number[] {
      const pages: number[] = []
      const halfVisible = Math.floor(this.visiblePageCount / 2)
      
      let startPage = Math.max(1, this.currentPage - halfVisible)
      let endPage = Math.min(this.totalPages, startPage + this.visiblePageCount - 1)
      
      if (endPage - startPage + 1 < this.visiblePageCount) {
        startPage = Math.max(1, endPage - this.visiblePageCount + 1)
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }
      
      return pages
    }
  },
  
  watch: {
    searchQuery() {
      this.currentPage = 1
    },
    
    selectedCategory() {
      this.currentPage = 1
    },
    
    sortBy() {
      this.currentPage = 1
    }
  },
  
  methods: {
    async fetchAllArticles() {
      this.loading = true
      this.error = ''
      
      try {
        console.log('Fetching ALL articles...')
        const response = await publicApiService.newsListing()
        this.allArticles = response.results || response
        await this.fetchCategories()
      } catch (err: any) {
        console.error('Error fetching all articles:', err)
        this.error = err.message || 'Failed to load articles'
        this.allArticles = []
      } finally {
        this.loading = false
      }
    },
    
    async fetchCategories() {
      try {
        const response = await publicApiService.getCategories()
        this.categories = response.results || response
      } catch (err) {
        console.error('Error fetching categories:', err)
        this.categories = []
      }
    },
    
    // Handle category change
    async onCategoryChange() {
      
      if (this.selectedCategory) {
        // Fetch articles for selected category
        this.loading = true
        try {
          const res = await publicApiService.getCategoryArticles(this.selectedCategory)
          this.categoryArticles = res.results || res || []
        } catch (error) {
          console.error('Error fetching category articles:', error)
          this.categoryArticles = []
        } finally {
          this.loading = false
        }
      } else {
        // Clear category articles if "All Categories" is selected
        this.categoryArticles = []
        console.log('Showing all articles')
      }
      
      // Reset to first page
      this.currentPage = 1
    },
    
    setSort(sortType: string) {
      this.sortBy = sortType
    },
    
    clearFilters() {
      console.log('Clearing all filters...')
      this.searchQuery = ''
      this.selectedCategory = ''
      this.categoryArticles = [] // Clear category articles
      this.sortBy = 'latest'
      this.currentPage = 1
      
      // If you want to refetch all articles when clearing filters
      // this.fetchAllArticles()
    },
    
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
        this.scrollToTop()
      }
    },
    
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
        this.scrollToTop()
      }
    },
    
    goToPage(page: number) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page
        this.scrollToTop()
      }
    },
    
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    fetchArticles(){

    }
  },
  
  mounted() {
    this.fetchAllArticles()
  }
})
</script>