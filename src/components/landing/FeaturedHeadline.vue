<template>
  <div class="mb-12">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">Featured Headlines</h2>
      <Button variant="outline" size="sm">
        More Features
        <ArrowRight class="ml-2 h-4 w-4" />
      </Button>
    </div>
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Main Featured -->
      <div class="relative overflow-hidden rounded-xl group">
        <img 
          src="https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=800&h=500&fit=crop"
          alt="Featured News"
          class="w-full h-64 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
          <Badge class="mb-3 bg-white text-gray-900 font-bold">
            EXCLUSIVE FEATURE
          </Badge>
          <h3 class="text-2xl lg:text-3xl font-bold mb-3">
            The Future of Work: How Remote Jobs Are Changing Cities
          </h3>
          <p class="text-gray-200 mb-4">
            An in-depth analysis of how remote work is reshaping urban economies and lifestyles worldwide.
          </p>
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <Avatar>
                <AvatarFallback>MJ</AvatarFallback>
              </Avatar>
              <div>
                <p class="font-medium">Michael Johnson</p>
                <p class="text-sm opacity-75">Urban Economics Editor</p>
              </div>
            </div>
            <Button variant="secondary" size="sm">
              Read Story
              <ArrowRight class="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <!-- Secondary Features -->
      <div class="space-y-6">
        <div 
          v-for="feature in secondaryFeatures"
          :key="feature.id"
          class="flex gap-4 group cursor-pointer"
        >
          <div class="flex-shrink-0 w-32 h-32 overflow-hidden rounded-lg">
            <img 
              :src="feature.image"
              :alt="feature.title"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div>
            <Badge variant="outline" class="mb-2">{{ feature.category }}</Badge>
            <h4 class="font-bold mb-2 group-hover:text-primary transition-colors">
              {{ feature.title }}
            </h4>
            <div class="flex items-center text-sm text-muted-foreground">
              <Calendar class="h-3 w-3 mr-1" />
              {{ formatDate(feature.date) }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ArrowRight, Calendar } from 'lucide-vue-next'
import { ref } from 'vue'

const secondaryFeatures = ref([
  {
    id: 1,
    title: 'Space Tourism: The Next Frontier Takes Off',
    category: 'Science',
    date: '2024-01-14',
    image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=200&h=200&fit=crop'
  },
  {
    id: 2,
    title: 'Sustainable Fashion: Brands Leading the Change',
    category: 'Lifestyle',
    date: '2024-01-13',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=200&h=200&fit=crop'
  },
  {
    id: 3,
    title: 'The Rise of Plant-Based Diets in 2024',
    category: 'Health',
    date: '2024-01-12',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop'
  }
])

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM d')
}
</script>