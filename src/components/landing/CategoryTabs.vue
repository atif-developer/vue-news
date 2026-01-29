<template>
  <div class="mb-12">
    <Tabs v-model="activeCategory" class="w-full">
      <TabsList class="grid grid-cols-2 md:grid-cols-8 mb-6">
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="politics">Politics</TabsTrigger>
        <TabsTrigger value="business">Business</TabsTrigger>
        <TabsTrigger value="tech">Technology</TabsTrigger>
        <TabsTrigger value="sports">Sports</TabsTrigger>
        <TabsTrigger value="health">Health</TabsTrigger>
        <TabsTrigger value="science">Science</TabsTrigger>
        <TabsTrigger value="entertainment">Entertainment</TabsTrigger>
      </TabsList>
      
      <TabsContent :value="activeCategory" v-for="category in categories" :key="category.value">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="article in getCategoryArticles(category.value)" :key="article.id">
            <div class="flex gap-4">
              <div class="flex-shrink-0">
                <img 
                  :src="article.image" 
                  :alt="article.title"
                  class="w-24 h-24 object-cover rounded"
                />
              </div>
              <div>
                <Badge variant="outline" class="mb-2">{{ article.category }}</Badge>
                <h4 class="font-bold mb-2 hover:text-primary transition-colors cursor-pointer">
                  {{ article.title }}
                </h4>
                <div class="flex items-center text-sm text-muted-foreground">
                  <span>{{ formatDate(article.date) }}</span>
                  <span class="mx-2">•</span>
                  <span>{{ article.readTime }} read</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { format } from 'date-fns'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

const activeCategory = ref('all')

const categories = [
  { value: 'all', label: 'All News' },
  { value: 'politics', label: 'Politics' },
  { value: 'business', label: 'Business' },
  { value: 'tech', label: 'Technology' },
  { value: 'sports', label: 'Sports' },
  { value: 'health', label: 'Health' },
  { value: 'science', label: 'Science' },
  { value: 'entertainment', label: 'Entertainment' }
]

const categoryArticles = ref({
  politics: [
    {
      id: 1,
      title: 'New Legislation Passes House Vote',
      category: 'Politics',
      date: '2024-01-15',
      readTime: '3 min',
      image: 'https://images.unsplash.com/photo-1551135049-8a33b2fb2f5e?w=200&h=200&fit=crop'
    }
  ],
  business: [
    {
      id: 2,
      title: 'Market Hits All-Time High',
      category: 'Business',
      date: '2024-01-15',
      readTime: '2 min',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&h=200&fit=crop'
    }
  ],
  tech: [
    {
      id: 3,
      title: 'New Smartphone Launch Announced',
      category: 'Technology',
      date: '2024-01-15',
      readTime: '4 min',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop'
    }
  ]
})

const getCategoryArticles = (category: string) => {
  if (category === 'all') {
    return Object.values(categoryArticles.value).flat()
  }
  return categoryArticles.value[category as keyof typeof categoryArticles.value] || []
}

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM d')
}
</script>