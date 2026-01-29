<template>
  <div class="mb-12">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">Top Stories</h2>
      <div class="flex items-center space-x-2">
        <Button variant="outline" size="sm">
          <Play class="h-4 w-4 mr-2" />
          Watch All
        </Button>
      </div>
    </div>
    
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div 
        v-for="(article, index) in articles"
        :key="article.id"
        class="group cursor-pointer"
      >
        <div class="relative overflow-hidden rounded-xl mb-4">
          <img 
            :src="article.image"
            :alt="article.title"
            class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div class="absolute top-4 left-4">
            <div class="w-8 h-8 flex items-center justify-center bg-white rounded-full font-bold">
              {{ index + 1 }}
            </div>
          </div>
          <div class="absolute bottom-4 left-4">
            <Badge class="bg-white text-gray-900 font-bold">
              <TrendingUp class="h-3 w-3 mr-1" />
              TRENDING
            </Badge>
          </div>
        </div>
        
        <h3 class="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {{ article.title }}
        </h3>
        <p class="text-sm text-muted-foreground mb-3 line-clamp-2">
          {{ article.excerpt }}
        </p>
        
        <div class="flex items-center justify-between text-sm">
          <div class="flex items-center">
            <Calendar class="h-3 w-3 mr-1" />
            {{ formatDate(article.date) }}
          </div>
          <div class="flex items-center space-x-3">
            <div class="flex items-center">
              <Eye class="h-3 w-3 mr-1" />
              {{ formatNumber(article.views) }}
            </div>
            <div class="flex items-center">
              <MessageCircle class="h-3 w-3 mr-1" />
              {{ article.comments }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// import { defineProps } from 'vue'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Play, TrendingUp, Calendar, Eye, MessageCircle } from 'lucide-vue-next'

interface Props {
  articles: any[]
}

defineProps<Props>()

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM d, yyyy')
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

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>