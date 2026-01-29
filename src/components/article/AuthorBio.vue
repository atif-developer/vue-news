<template>
  <div class="mb-12 p-6 bg-card rounded-2xl border">
    <div class="flex flex-col md:flex-row md:items-start gap-6">
      <!-- Author Avatar -->
      <div class="flex-shrink-0">
        <Avatar class="h-20 w-20">
          <AvatarImage :src="author.avatar" />
          <AvatarFallback>{{ author.name.charAt(0) }}</AvatarFallback>
        </Avatar>
      </div>
      
      <!-- Author Info -->
      <div class="flex-1">
        <div class="flex flex-col md:flex-row md:items-center justify-between mb-4">
          <div>
            <h3 class="text-xl font-bold">{{ author.name }}</h3>
            <p class="text-muted-foreground">{{ author.role }}</p>
          </div>
          <div class="flex items-center space-x-3 mt-2 md:mt-0">
            <Button variant="outline" size="sm">
              <Twitter class="h-4 w-4 mr-2" />
              Follow
            </Button>
            <Button variant="outline" size="sm">
              <Mail class="h-4 w-4 mr-2" />
              Contact
            </Button>
          </div>
        </div>
        
        <!-- Author Bio -->
        <p class="text-muted-foreground mb-4">{{ author.bio }}</p>
        
        <!-- Author Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="text-center p-3 bg-primary/5 rounded-lg">
            <div class="text-lg font-bold text-primary">156</div>
            <div class="text-xs text-muted-foreground">Articles</div>
          </div>
          <div class="text-center p-3 bg-blue-500/5 rounded-lg">
            <div class="text-lg font-bold text-blue-500">2.4M</div>
            <div class="text-xs text-muted-foreground">Total Reads</div>
          </div>
          <div class="text-center p-3 bg-green-500/5 rounded-lg">
            <div class="text-lg font-bold text-green-500">4.9</div>
            <div class="text-xs text-muted-foreground">Avg. Rating</div>
          </div>
          <div class="text-center p-3 bg-purple-500/5 rounded-lg">
            <div class="text-lg font-bold text-purple-500">15</div>
            <div class="text-xs text-muted-foreground">Years Exp.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Twitter, Mail } from 'lucide-vue-next'

interface Props {
  author: {
    name: string
    role: string
    avatar: string
    bio: string
  }
}

defineProps<Props>()
</script>