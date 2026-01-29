<template>
  <div class="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white">
    <div class="absolute inset-0 bg-black opacity-50"></div>
    
    <div class="container mx-auto px-4 py-16 lg:py-24 relative">
      <div class="max-w-3xl">
        <Badge variant="secondary" class="mb-4 bg-white text-gray-900 font-bold">
          EXCLUSIVE
        </Badge>
        
        <h1 class="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
          AI Revolution: How Artificial Intelligence is Transforming Every Industry
        </h1>
        
        <p class="text-xl lg:text-2xl opacity-90 mb-8">
          From healthcare to finance, discover how AI is reshaping our world. Exclusive interviews with industry leaders and groundbreaking research.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 mb-8">
          <div class="flex items-center space-x-4">
            <Avatar>
              <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b786d4d1?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div>
              <p class="font-medium">Jane Doe</p>
              <p class="text-sm opacity-75">Senior Technology Editor</p>
            </div>
          </div>
          <div class="text-sm opacity-75">
            <Calendar class="inline h-4 w-4 mr-1" />
            {{ formatDate(new Date()) }} • 
            <Clock class="inline h-4 w-4 ml-4 mr-1" />
            5 min read
          </div>
        </div>
        
        <div class="flex flex-wrap gap-3">
          <Button size="lg" class="bg-white text-gray-900 hover:bg-gray-100">
            <Play class="h-4 w-4 mr-2" />
            Watch Video Report
          </Button>
          <Button size="lg" variant="outline" class="border-white text-white hover:bg-white/10">
            <BookOpen class="h-4 w-4 mr-2" />
            Read Full Story
          </Button>
          <Button size="lg" variant="outline" class="border-white text-white hover:bg-white/10">
            <Share2 class="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>
    </div>
    
    <!-- Floating Stats -->
    <div class="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm">
      <div class="container mx-auto px-4 py-4">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="text-center">
            <div class="text-2xl font-bold">2.4M</div>
            <div class="text-sm opacity-75">Views</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold">24K</div>
            <div class="text-sm opacity-75">Shares</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold">1.2K</div>
            <div class="text-sm opacity-75">Comments</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold">98%</div>
            <div class="text-sm opacity-75">Positive Rating</div>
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Calendar, Clock, Play, BookOpen, Share2 } from 'lucide-vue-next'

const formatDate = (date: Date) => {
  return format(date, 'MMMM d, yyyy')
}
</script>