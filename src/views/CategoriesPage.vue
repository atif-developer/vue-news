<!-- CategoriesPage.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- <NewsNavbar /> -->
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">All Categories</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Browse news articles by category. Click on any category to see all articles in that section.
        </p>
      </div>

      <!-- Categories Grid -->
      <div v-if="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <router-link 
          v-for="category in categories"
          :key="category.id"
          :to="`/category/${category.name}`"
          class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
        >
          <div class="flex items-center justify-between mb-4">
            <div class="p-3 rounded-lg bg-blue-100 text-blue-600">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <span class="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {{ category.news_count || 0 }} articles
            </span>
          </div>
          
          <h3 class="text-lg font-bold text-gray-900 mb-2">{{ category.name }}</h3>
          
          <p v-if="category.description" class="text-gray-600 text-sm mb-4 line-clamp-2">
            {{ category.description }}
          </p>
          <p v-else class="text-gray-400 text-sm mb-4">
            No description available
          </p>
          
          <div class="flex items-center text-sm text-blue-600 font-medium">
            <span>View Articles</span>
            <svg class="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </router-link>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && categories.length === 0" class="text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">No categories found</h3>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
// import NewsNavbar from '@/components/NewsNavbar.vue'
import { publicApiService } from '@/services/api'

export default defineComponent({
  name: 'CategoriesPage',
  components: {
    // NewsNavbar
  },
  data() {
    return {
      loading: true,
      categories: [] as any[]
    }
  },
  methods: {
    async fetchCategories() {
      this.loading = true
      try {
        const res = await publicApiService.getCategories()
        this.categories = res.results || []
      } catch (error) {
        console.error('Error loading categories:', error)
        this.categories = []
      } finally {
        this.loading = false
      }
    }
  },
  mounted() {
    this.fetchCategories()
  }
})
</script>