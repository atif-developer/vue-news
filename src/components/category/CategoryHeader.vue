<template>
  <div class="relative overflow-hidden" :class="category.color">
    <div class="absolute inset-0 bg-black/30"></div>
    
    <div class="relative container mx-auto px-4 py-12 lg:py-16">
      <div class="max-w-3xl">
        <div class="flex items-center mb-4">
          <div class="p-3 rounded-lg bg-white/20 backdrop-blur-sm mr-4">
            <component 
              :is="getIconComponent(category.icon)" 
              class="h-8 w-8 text-white"
            />
          </div>
          <div>
            <Badge class="bg-white/20 backdrop-blur-sm text-white border-white/30">
              CATEGORY
            </Badge>
          </div>
        </div>
        
        <h1 class="text-4xl lg:text-5xl font-bold text-white mb-4">
          {{ category.title }}
        </h1>
        
        <p class="text-xl text-white/90 mb-6">
          {{ category.description }}
        </p>
        
        <div class="flex flex-wrap gap-4 items-center">
          <div class="flex items-center text-white">
            <Newspaper class="h-5 w-5 mr-2" />
            <span class="font-medium">{{ category.totalArticles.toLocaleString() }} Articles</span>
          </div>
          
          <div class="flex items-center space-x-2">
            <Button variant="outline" class="border-white text-white hover:bg-white/20">
              <Bell class="h-4 w-4 mr-2" />
              Get Alerts
            </Button>
            <Button variant="outline" class="border-white text-white hover:bg-white/20">
              <Rss class="h-4 w-4 mr-2" />
              RSS Feed
            </Button>
            <Button variant="outline" class="border-white text-white hover:bg-white/20">
              <Share2 class="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Category Navigation -->
    <div class="relative bg-white/10 backdrop-blur-sm border-t border-white/20">
      <div class="container mx-auto px-4">
        <div class="flex overflow-x-auto py-3 space-x-6">
          <router-link
            v-for="nav in navigation"
            :key="nav.name"
            :to="nav.href"
            class="text-white hover:text-white/80 whitespace-nowrap font-medium text-sm"
            :class="{ 'border-b-2 border-white': $route.path === nav.href }"
          >
            {{ nav.name }}
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// import { defineProps } from 'vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import * as Icons from 'lucide-vue-next'

interface Props {
  category: {
    name: string
    title: string
    description: string
    color: string
    icon: string
    totalArticles: number
  }
}

defineProps<Props>()

const navigation = [
  { name: 'Latest', href: '#' },
  { name: 'Popular', href: '#' },
  { name: 'Analysis', href: '#' },
  { name: 'Opinion', href: '#' },
  { name: 'Interviews', href: '#' },
  { name: 'Features', href: '#' },
  { name: 'Videos', href: '#' },
  { name: 'Podcasts', href: '#' }
]

const getIconComponent = (iconName: string) => {
  const iconComponents: { [key: string]: any } = {
    Landmark: Icons.Landmark,
    Cpu: Icons.Cpu,
    Briefcase: Icons.Briefcase,
    Trophy: Icons.Trophy,
    Film: Icons.Film,
    Heart: Icons.Heart,
    FlaskConical: Icons.FlaskConical,
    Globe: Icons.Globe,
    Newspaper: Icons.Newspaper
  }
  
  return iconComponents[iconName] || Icons.Newspaper
}
</script>