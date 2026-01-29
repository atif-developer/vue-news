<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <TrendingUp class="h-5 w-5 mr-2 text-orange-500" />
        Trending Now
      </CardTitle>
      <CardDescription>
        Most read articles in the past 24 hours
      </CardDescription>
    </CardHeader>
    <CardContent>
      <!-- Time Filters -->
      <div class="flex space-x-2 mb-4 overflow-x-auto pb-2">
        <Button
          v-for="filter in timeFilters"
          :key="filter.value"
          :variant="activeFilter === filter.value ? 'default' : 'outline'"
          size="sm"
          @click="activeFilter = filter.value"
          class="flex-shrink-0"
        >
          {{ filter.label }}
        </Button>
      </div>
      
      <!-- Trending List -->
      <div class="space-y-4">
        <div 
          v-for="(article, index) in filteredArticles"
          :key="article.id"
          class="group cursor-pointer"
        >
          <div class="flex items-start gap-3 p-2 rounded-lg hover:bg-accent transition-colors">
            <!-- Ranking Number -->
            <div class="flex-shrink-0">
              <div class="w-8 h-8 flex items-center justify-center rounded-full" 
                   :class="getRankingColor(index)">
                <span class="text-sm font-bold text-white">{{ index + 1 }}</span>
              </div>
            </div>
            
            <!-- Article Info -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center mb-1">
                <Badge variant="outline" class="mr-2 text-xs">
                  {{ article.category }}
                </Badge>
                <TrendingUp 
                  v-if="article.trending" 
                  class="h-3 w-3 text-orange-500"
                />
              </div>
              
              <h4 class="font-medium text-sm mb-2 group-hover:text-primary line-clamp-2">
                {{ article.title }}
              </h4>
              
              <!-- Stats -->
              <div class="flex items-center justify-between">
                <div class="flex items-center text-xs text-muted-foreground">
                  <Clock class="h-3 w-3 mr-1" />
                  {{ article.readTime }}
                </div>
                <div class="flex items-center space-x-3">
                  <div class="flex items-center text-xs">
                    <Eye class="h-3 w-3 mr-1" />
                    {{ formatNumber(article.views) }}
                  </div>
                  <div class="flex items-center text-xs">
                    <TrendingUp class="h-3 w-3 mr-1" />
                    {{ article.trendingPercentage }}%
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <Separator v-if="index < filteredArticles.length - 1" class="my-4" />
        </div>
      </div>
      
      <!-- View More -->
      <div class="mt-6 text-center">
        <Button variant="ghost" size="sm" class="w-full">
          View All Trending
          <ArrowRight class="ml-2 h-4 w-4" />
        </Button>
      </div>
    </CardContent>
    
    <!-- Live Updates Badge -->
    <CardFooter class="bg-orange-50 dark:bg-orange-950/20 border-t">
      <div class="flex items-center justify-between w-full">
        <div class="flex items-center">
          <div class="w-2 h-2 bg-orange-500 rounded-full animate-pulse mr-2"></div>
          <span class="text-sm font-medium text-orange-700 dark:text-orange-300">
            Live Updates
          </span>
        </div>
        <span class="text-xs text-muted-foreground">
          Updated {{ lastUpdated }}
        </span>
      </div>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { format, formatDistanceToNow } from 'date-fns'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { TrendingUp, Clock, Eye, ArrowRight } from 'lucide-vue-next'

interface Props {
  articles: Array<{
    id: number
    title: string
    category: string
    readTime: string
    views: number
    trending: boolean
    trendingPercentage: number
    timestamp: string
  }>
}

const props = defineProps<Props>()

// State
const activeFilter = ref('24h')
const lastUpdated = ref('just now')

// Time filters
const timeFilters = [
  { value: '1h', label: '1 Hour' },
  { value: '24h', label: '24 Hours' },
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' }
]

// Sample trending articles if none provided
const defaultArticles = ref([
  {
    id: 1,
    title: 'New COVID Variant: What We Know So Far',
    category: 'Health',
    readTime: '4 min',
    views: 125430,
    trending: true,
    trendingPercentage: 245,
    timestamp: new Date(Date.now() - 30 * 60000).toISOString() // 30 minutes ago
  },
  {
    id: 2,
    title: 'Tech Giants Announce Major AI Partnership',
    category: 'Technology',
    readTime: '5 min',
    views: 98750,
    trending: true,
    trendingPercentage: 189,
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString() // 2 hours ago
  },
  {
    id: 3,
    title: 'Stock Market Surges on Economic Data',
    category: 'Business',
    readTime: '3 min',
    views: 75620,
    trending: true,
    trendingPercentage: 156,
    timestamp: new Date(Date.now() - 5 * 3600000).toISOString() // 5 hours ago
  },
  {
    id: 4,
    title: 'Historic Sports Championship Breaks Records',
    category: 'Sports',
    readTime: '2 min',
    views: 234150,
    trending: true,
    trendingPercentage: 312,
    timestamp: new Date(Date.now() - 1 * 3600000).toISOString() // 1 hour ago
  },
  {
    id: 5,
    title: 'Climate Summit Reaches Historic Agreement',
    category: 'Environment',
    readTime: '6 min',
    views: 54320,
    trending: true,
    trendingPercentage: 134,
    timestamp: new Date(Date.now() - 3 * 3600000).toISOString() // 3 hours ago
  }
])

// Use provided articles or default
const articlesList = computed(() => {
  return props.articles && props.articles.length > 0 ? props.articles : defaultArticles.value
})

// Filter articles based on selected time filter
const filteredArticles = computed(() => {
  const now = new Date()
  let cutoffTime: Date
  
  switch (activeFilter.value) {
    case '1h':
      cutoffTime = new Date(now.getTime() - 60 * 60000)
      break
    case '24h':
      cutoffTime = new Date(now.getTime() - 24 * 60 * 60000)
      break
    case '7d':
      cutoffTime = new Date(now.getTime() - 7 * 24 * 60 * 60000)
      break
    case '30d':
      cutoffTime = new Date(now.getTime() - 30 * 24 * 60 * 60000)
      break
    default:
      cutoffTime = new Date(now.getTime() - 24 * 60 * 60000)
  }
  
  return articlesList.value
    .filter(article => new Date(article.timestamp) > cutoffTime)
    .sort((a, b) => b.trendingPercentage - a.trendingPercentage)
    .slice(0, 5)
})

// Get ranking color based on position
const getRankingColor = (index: number) => {
  switch (index) {
    case 0:
      return 'bg-gradient-to-br from-yellow-500 to-orange-500'
    case 1:
      return 'bg-gradient-to-br from-gray-400 to-gray-500'
    case 2:
      return 'bg-gradient-to-br from-amber-700 to-amber-800'
    default:
      return 'bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700'
  }
}

// Format large numbers
const formatNumber = (num: number) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

// Update "last updated" timestamp
const updateLastUpdated = () => {
  lastUpdated.value = formatDistanceToNow(new Date(), { addSuffix: true })
}

// Auto-update timestamp
let updateInterval: number

onMounted(() => {
  updateLastUpdated()
  updateInterval = setInterval(updateLastUpdated, 60000) // Update every minute
})

onUnmounted(() => {
  if (updateInterval) {
    clearInterval(updateInterval)
  }
})
</script>

<style scoped>
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>