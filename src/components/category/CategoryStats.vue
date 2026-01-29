<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <BarChart3 class="h-5 w-5 mr-2 text-primary" />
        Category Stats
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div class="text-center p-4 bg-primary/5 rounded-lg">
            <div class="text-2xl font-bold text-primary">{{ stats.totalArticles.toLocaleString() }}</div>
            <div class="text-sm text-muted-foreground">Total Articles</div>
          </div>
          <div class="text-center p-4 bg-blue-500/5 rounded-lg">
            <div class="text-2xl font-bold text-blue-500">{{ stats.thisWeek }}</div>
            <div class="text-sm text-muted-foreground">This Week</div>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div class="text-center p-4 bg-green-500/5 rounded-lg">
            <div class="text-2xl font-bold text-green-500">{{ stats.trending }}</div>
            <div class="text-sm text-muted-foreground">Trending Now</div>
          </div>
          <div class="text-center p-4 bg-purple-500/5 rounded-lg">
            <div class="text-2xl font-bold text-purple-500">{{ stats.averageViews.toLocaleString() }}</div>
            <div class="text-sm text-muted-foreground">Avg. Views</div>
          </div>
        </div>
        
        <Separator />
        
        <div>
          <h4 class="font-medium mb-3">Top Topics This Month</h4>
          <div class="space-y-3">
            <div v-for="topic in topics" :key="topic.name" class="flex items-center justify-between">
              <span class="text-sm">{{ topic.name }}</span>
              <div class="flex items-center">
                <span class="text-sm font-medium mr-2">{{ topic.count }}</span>
                <div class="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    class="bg-primary h-2 rounded-full" 
                    :style="{ width: topic.percentage + '%' }"
                  ></div>
                </div>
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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { BarChart3 } from 'lucide-vue-next'

interface Props {
  stats: {
    totalArticles: number
    thisWeek: number
    trending: number
    averageViews: number
  }
}

defineProps<Props>()

const topics = [
  { name: 'Election Coverage', count: 45, percentage: 85 },
  { name: 'Policy Analysis', count: 32, percentage: 65 },
  { name: 'International Relations', count: 28, percentage: 55 },
  { name: 'Economic Policy', count: 24, percentage: 45 },
  { name: 'Healthcare Reform', count: 18, percentage: 35 }
]
</script>