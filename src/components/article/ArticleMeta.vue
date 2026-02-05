<template>
  <div class="flex flex-col lg:flex-row lg:items-center justify-between mb-8 p-6 bg-card rounded-xl border">
    <!-- Author Info -->
    <div class="flex items-center mb-4 lg:mb-0">
      <Avatar class="h-14 w-14 mr-4">
        <AvatarImage :src="article?.author?.profile_image" />
        <AvatarFallback>{{ article.author?.username }}</AvatarFallback>
      </Avatar>
      <div>
        <h3 class="font-bold text-lg">{{ article.author?.username }}</h3>
        <p class="text-sm text-muted-foreground">role {{ article.author?.role }}</p>
        <div class="flex items-center mt-1">
          <Twitter class="h-3 w-3 mr-2 text-blue-500" />
          <Linkedin class="h-3 w-3 text-blue-700" />
        </div>
      </div>
    </div>
    
    <!-- Social Share -->
    <div class="flex items-center space-x-3">
      <span class="text-sm font-medium text-muted-foreground">Share:</span>
      <Button variant="outline" size="sm" class="h-10 w-10 p-0">
        <Twitter class="h-4 w-4" />
      </Button>
      <Button variant="outline" size="sm" class="h-10 w-10 p-0">
        <Facebook class="h-4 w-4" />
      </Button>
      <Button variant="outline" size="sm" class="h-10 w-10 p-0">
        <Linkedin class="h-4 w-4" />
      </Button>
      <Button variant="outline" size="sm" class="h-10 w-10 p-0">
        <Link class="h-4 w-4" />
      </Button>
      <Button variant="outline" size="sm" class="h-10 w-10 p-0">
        <Mail class="h-4 w-4" />
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Twitter, Facebook, Linkedin, Link, Mail } from 'lucide-vue-next'

interface Props {
  article: {
    image: string
    author: string,
    role : string,
    charAt(arg0: number): unknown


    // author: {
    //   name: string
    //   role: string
    //   avatar: string
    // }
  }
}

defineProps<Props>()
</script>