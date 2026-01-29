<template>
  <div>
    <!-- Sort Controls -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
      <div class="mb-4 sm:mb-0">
        <h2 class="text-2xl font-bold">All Articles</h2>
        <p class="text-sm text-muted-foreground">
          Showing {{ articles.length }} articles
        </p>
      </div>
      
      <div class="flex items-center space-x-4">
        <span class="text-sm font-medium">Sort by:</span>
        <div class="flex space-x-2">
          <Button
            v-for="sortOption in sortOptions"
            :key="sortOption.value"
            :variant="sortBy === sortOption.value ? 'default' : 'outline'"
            size="sm"
            @click="$emit('sort-change', sortOption.value)"
          >
            <component :is="sortOption.icon" class="h-4 w-4 mr-2" />
            {{ sortOption.label }}
          </Button>
        </div>
      </div>
    </div>
    
    <!-- Articles List -->
    <div class="space-y-6">
      <div 
        v-for="article in articles"
        :key="article.id"
        class="flex flex-col sm:flex-row gap-6 p-4 border rounded-xl hover:bg-accent/50 transition-colors group"
      >
        <!-- Article Image -->
        <div class="sm:w-48 sm:h-32 flex-shrink-0">
          <img 
            :src="article.image"
            :alt="article.title"
            class="w-full h-32 sm:h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
          />
        </div>
        
        <!-- Article Content -->
        <div class="flex-1">
          <div class="flex items-start justify-between mb-2">
            <div>
              <Badge variant="outline" class="mb-2">
                {{ article.category }}
              </Badge>
              <h3 class="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                {{ article.title }}
              </h3>
            </div>
            <Button variant="ghost" size="sm" class="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <Bookmark class="h-4 w-4" />
            </Button>
          </div>
          
          <p class="text-sm text-muted-foreground mb-4 line-clamp-2">
            {{ article.excerpt }}
          </p>
          
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="flex items-center text-sm">
                <User class="h-3 w-3 mr-1" />
                {{ article.author }}
              </div>
              <div class="flex items-center text-sm text-muted-foreground">
                <Calendar class="h-3 w-3 mr-1" />
                {{ formatDate(article.date) }}
              </div>
              <div class="flex items-center text-sm text-muted-foreground">
                <Clock class="h-3 w-3 mr-1" />
                {{ article.readTime }}
              </div>
            </div>
            
            <div class="flex items-center space-x-4">
              <div class="flex items-center text-sm">
                <Eye class="h-3 w-3 mr-1" />
                {{ formatNumber(article.views) }}
              </div>
              <div class="flex items-center space-x-2">
                <Button variant="ghost" size="sm" class="h-8">
                  <ThumbsUp class="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" class="h-8">
                  <Share2 class="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Load More -->
    <div class="mt-8 text-center">
      <Button 
        variant="outline" 
        class="w-full sm:w-auto"
        @click="$emit('load-more')"
      >
        <Loader class="h-4 w-4 mr-2 animate-spin" />
        Load More Articles
      </Button>
      <p class="text-sm text-muted-foreground mt-2">
        Showing {{ articles.length }} of 500+ articles
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// import { defineProps, defineEmits } from 'vue'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  CalendarClock, 
  TrendingUp, 
  MessageSquare, 
  Eye,
  Calendar,
  Clock,
  User,
  ThumbsUp,
  Share2,
  Bookmark,
  Loader
} from 'lucide-vue-next'

interface Props {
  articles: any[]
  sortBy: string
}

defineProps<Props>()
defineEmits(['sort-change', 'load-more'])

const sortOptions = [
  { value: 'latest', label: 'Latest', icon: CalendarClock },
  { value: 'popular', label: 'Popular', icon: TrendingUp },
  { value: 'trending', label: 'Trending', icon: TrendingUp },
  { value: 'most-commented', label: 'Most Comments', icon: MessageSquare }
]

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