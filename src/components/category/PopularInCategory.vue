<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <Flame class="h-5 w-5 mr-2 text-orange-500" />
        Popular in {{ $route.params.id }}
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div class="space-y-4">
        <div 
          v-for="(article, index) in articles"
          :key="article.id"
          class="flex gap-3 group cursor-pointer p-2 rounded-lg hover:bg-accent transition-colors"
        >
          <div class="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary/10 rounded">
            <span class="text-xs font-bold text-primary">{{ index + 1 }}</span>
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-medium text-sm mb-1 group-hover:text-primary line-clamp-2">
              {{ article.title }}
            </h4>
            <div class="flex items-center text-xs text-muted-foreground">
              <span>{{ formatDate(article.date) }}</span>
              <span class="mx-2">•</span>
              <div class="flex items-center">
                <Eye class="h-3 w-3 mr-1" />
                {{ formatNumber(article.views) }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
// import { defineProps } from 'vue'
import { format } from 'date-fns'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Flame, Eye } from 'lucide-vue-next'

interface Props {
  articles: any[]
}

defineProps<Props>()

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM d')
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