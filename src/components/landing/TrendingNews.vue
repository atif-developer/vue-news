<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <TrendingUp class="h-5 w-5 mr-2 text-orange-500" />
        Trending Now
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div class="space-y-4">
        <div v-for="(item, index) in trendingNews" :key="item.id" class="flex items-start">
          <div class="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary/10 rounded-full mr-3">
            <span class="text-sm font-bold text-primary">{{ index + 1 }}</span>
          </div>
          <div>
            <h4 class="font-medium text-sm hover:text-primary transition-colors cursor-pointer mb-1">
              {{ item.title }}
            </h4>
            <div class="flex items-center text-xs text-muted-foreground">
              <span>{{ item.category }}</span>
              <span class="mx-2">•</span>
              <span>{{ item.views }} views</span>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp } from 'lucide-vue-next'
import { ref } from 'vue';

const trendingNews = ref([
  {
    id: 1,
    title: 'AI Regulation Talks Begin in Congress',
    category: 'Politics',
    views: '1.2M'
  },
  {
    id: 2,
    title: 'Tesla Announces New Electric SUV',
    category: 'Business',
    views: '980K'
  },
  {
    id: 3,
    title: 'Olympic Trials Break Records',
    category: 'Sports',
    views: '850K'
  },
  {
    id: 4,
    title: 'New COVID Variant Detected',
    category: 'Health',
    views: '750K'
  },
  {
    id: 5,
    title: 'Streaming Service Price Hike',
    category: 'Entertainment',
    views: '620K'
  }
])
</script>