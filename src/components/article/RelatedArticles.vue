<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <RelatedIcon class="h-5 w-5 mr-2 text-primary" />
        Related Articles
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div class="space-y-4">
        <div 
          v-for="article in articles"
          :key="article.id"
          class="group cursor-pointer"
        >
          <div class="flex gap-3">
            <div class="flex-shrink-0">
              <img 
                :src="article.image" 
                :alt="article.title"
                class="w-16 h-16 rounded object-cover group-hover:scale-105 transition-transform"
              />
            </div>
            <div class="flex-1 min-w-0">
              <Badge variant="outline" class="mb-1">{{ article.category }}</Badge>
              <h4 class="font-medium text-sm mb-1 group-hover:text-primary line-clamp-2">
                {{ article.title }}
              </h4>
              <div class="flex items-center text-xs text-muted-foreground">
                <Clock class="h-3 w-3 mr-1" />
                {{ article.readTime }}
                <span class="mx-2">•</span>
                <Eye class="h-3 w-3 mr-1" />
                {{ article.views }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
    <CardFooter>
      <Button variant="outline" class="w-full">
        View More Related
        <ArrowRight class="ml-2 h-4 w-4" />
      </Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Eye, ArrowRight } from 'lucide-vue-next'

// Create RelatedIcon since it doesn't exist in lucide
const RelatedIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-link">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  `
}

interface Props {
  articles: any[]
}

defineProps<Props>()
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>