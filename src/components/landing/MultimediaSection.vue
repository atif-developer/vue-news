<template>
  <div class="mb-16">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center">
        <h2 class="text-2xl font-bold mr-4">Multimedia</h2>
        <div class="flex space-x-2">
          <Badge variant="outline" class="cursor-pointer hover:bg-primary/10" @click="activeMedia = 'video'">
            <Video class="h-3 w-3 mr-1" />
            Videos
          </Badge>
          <Badge variant="outline" class="cursor-pointer hover:bg-primary/10" @click="activeMedia = 'photo'">
            <Camera class="h-3 w-3 mr-1" />
            Photos
          </Badge>
          <Badge variant="outline" class="cursor-pointer hover:bg-primary/10" @click="activeMedia = 'podcast'">
            <Headphones class="h-3 w-3 mr-1" />
            Podcasts
          </Badge>
        </div>
      </div>
      <Button variant="outline" size="sm">
        View All
        <ArrowRight class="ml-2 h-4 w-4" />
      </Button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Featured Video -->
      <div class="lg:col-span-2">
        <Card class="overflow-hidden group">
          <div class="relative">
            <img 
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=450&fit=crop"
              alt="Video thumbnail"
              class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div class="absolute top-4 left-4">
              <Badge class="bg-red-600 text-white font-bold">
                <Play class="h-3 w-3 mr-1" />
                LIVE
              </Badge>
            </div>
            <div class="absolute bottom-4 left-4 right-4">
              <Button class="w-12 h-12 rounded-full bg-white/90 hover:bg-white">
                <Play class="h-6 w-6 text-gray-900" />
              </Button>
            </div>
            <div class="absolute bottom-4 right-4 text-white">
              <div class="flex items-center bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                <Clock class="h-3 w-3 mr-1" />
                24:32
              </div>
            </div>
          </div>
          <CardContent class="p-6">
            <Badge variant="outline" class="mb-3">EXCLUSIVE INTERVIEW</Badge>
            <h3 class="text-xl font-bold mb-2">Inside the AI Revolution: A Conversation with Tech Leaders</h3>
            <p class="text-muted-foreground mb-4">
              Exclusive interviews with CEOs of leading AI companies discussing the future of technology.
            </p>
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="flex items-center text-sm text-muted-foreground">
                  <Eye class="h-3 w-3 mr-1" />
                  2.4M views
                </div>
                <div class="flex items-center text-sm text-muted-foreground">
                  <Calendar class="h-3 w-3 mr-1" />
                  3 days ago
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Share2 class="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Multimedia Gallery -->
      <div class="space-y-4">
        <div 
          v-for="item in multimediaItems"
          :key="item.id"
          class="flex gap-4 group cursor-pointer p-3 rounded-lg hover:bg-accent transition-colors"
          @click="activeMedia = item.type"
        >
          <div class="relative flex-shrink-0">
            <img 
              :src="item.image"
              :alt="item.title"
              class="w-20 h-20 rounded object-cover"
            />
            <div class="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
              <Play v-if="item.type === 'video'" class="h-6 w-6 text-white" />
              <Camera v-if="item.type === 'photo'" class="h-6 w-6 text-white" />
              <Headphones v-if="item.type === 'podcast'" class="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <Badge variant="outline" class="mb-1">{{ item.category }}</Badge>
            <h4 class="font-medium text-sm mb-1 group-hover:text-primary">
              {{ item.title }}
            </h4>
            <div class="flex items-center text-xs text-muted-foreground">
              <span>{{ item.duration }}</span>
              <span class="mx-2">•</span>
              <span>{{ item.views }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Video, Camera, Headphones, Play, Clock, Eye, Calendar, Share2, ArrowRight } from 'lucide-vue-next'

const activeMedia = ref('video')

const multimediaItems = ref([
  {
    id: 1,
    type: 'video',
    title: 'Climate Change Documentary: The Facts',
    category: 'Environment',
    duration: '45:21',
    views: '1.2M views',
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w-200&h=200&fit=crop'
  },
  {
    id: 2,
    type: 'photo',
    title: '2024 Sports Awards Gallery',
    category: 'Sports',
    duration: '24 photos',
    views: '850K views',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=200&h=200&fit=crop'
  },
  {
    id: 3,
    type: 'podcast',
    title: 'Business Leaders Podcast: Season 5',
    category: 'Business',
    duration: '58:14',
    views: '340K listens',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&h=200&fit=crop'
  },
  {
    id: 4,
    type: 'video',
    title: 'Tech Review: New Smartphone Lineup',
    category: 'Technology',
    duration: '32:45',
    views: '1.8M views',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop'
  }
])
</script>