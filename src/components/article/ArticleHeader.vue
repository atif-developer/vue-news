<template>
  <div class="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white">
    <!-- Background Image -->
    <div 
      v-if="article.image"
      class="absolute inset-0 bg-cover bg-center opacity-20"
      :style="{ backgroundImage: `url(${article.image})` }"
    ></div>
    <div class="absolute inset-0 bg-black opacity-50"></div>
    
    <div class="relative container mx-auto px-4 py-12 lg:py-16">
      <div class="max-w-4xl mx-auto">
        <!-- Category Navigation -->
        <div class="flex items-center mb-6">
          <router-link 
            to="/" 
            class="text-white/80 hover:text-white flex items-center text-sm"
          >
            <Home class="h-4 w-4 mr-2" />
            Home
          </router-link>
          <ChevronRight class="h-4 w-4 mx-3 text-white/60" />
          <router-link 
            :to="`/category/${article.category_id}`"
            class="text-white/80 hover:text-white flex items-center text-sm"
          >
            {{ article.category_name }}
          </router-link>
          <ChevronRight class="h-4 w-4 mx-3 text-white/60" />
          <span class="text-white text-sm">subcategory</span>
        </div>
        
        <!-- Article Title -->
        <h1 class="text-3xl lg:text-5xl font-bold mb-6 leading-tight">
          {{ article.title }}
        </h1>
        
        <!-- Article Excerpt -->
        <p class="text-xl text-white/90 mb-8 max-w-3xl">
          {{ article.content }}
        </p>
        
        <!-- Article Stats -->
        <div class="flex flex-wrap items-center gap-6 text-white/80 mb-8">
          <div class="flex items-center">
            <Eye class="h-5 w-5 mr-2" />
            <span class="font-medium">100k views</span>
          </div>
          <div class="flex items-center">
            <Clock class="h-5 w-5 mr-2" />
            <span class="font-medium">8 min read</span>
          </div>
          <div class="flex items-center">
            <Calendar class="h-5 w-5 mr-2" />
            <span class="font-medium">
              jan 15, 2026
              <!-- {{ formatDate(article.publishedDate) }} -->
            </span>
          </div>
          <div v-if="article.updatedDate" class="flex items-center">
            <Edit class="h-5 w-5 mr-2" />
            <span class="text-sm">Updated jan 15, 2026
              <!-- {{ formatDate(article.updatedDate) }} -->
            </span>
          </div>
        </div>
        
        <!-- Featured Badge -->
        <div class="flex flex-wrap gap-3 mb-8">
          <Badge v-if="article.featured" class="bg-yellow-500 text-white">
            <Star class="h-3 w-3 mr-1" />
            FEATURED
          </Badge>
          <Badge v-if="article.trending" class="bg-red-500 text-white">
            <TrendingUp class="h-3 w-3 mr-1" />
            TRENDING
          </Badge>
          <Badge class="bg-white/20 backdrop-blur-sm">
            {{ article.category_name }}
          </Badge>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns'
import { Badge } from '@/components/ui/badge'
import { 
  Home, 
  ChevronRight, 
  Eye, 
  Clock, 
  Calendar, 
  Edit, 
  Star, 
  TrendingUp 
} from 'lucide-vue-next'

interface Props {
  article: {
    title: string
    content: string
    category_name: string
    subcategory: string
    publishedDate: string
    updatedDate?: string
    readTime: string
    views: number
    featured: boolean
    trending: boolean
    image?: string
    category_id: number
  }
}

defineProps<Props>()

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMMM d, yyyy')
}

const formatNumber = (num: number) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}
</script>