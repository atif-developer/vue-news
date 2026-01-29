<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <Users class="h-5 w-5 mr-2 text-primary" />
        Category Editors
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div class="space-y-6">
        <div 
          v-for="editor in editors"
          :key="editor.id"
          class="flex items-center gap-4 group cursor-pointer p-3 rounded-lg hover:bg-accent transition-colors"
        >
          <Avatar class="h-12 w-12">
            <AvatarImage :src="editor.avatar" />
            <AvatarFallback>{{ editor.name.charAt(0) }}</AvatarFallback>
          </Avatar>
          <div class="flex-1">
            <h4 class="font-bold">{{ editor.name }}</h4>
            <p class="text-sm text-muted-foreground">{{ editor.role }}</p>
            <div class="flex items-center mt-1">
              <span class="text-xs bg-primary/10 text-primary px-2 py-1 rounded mr-2">
                {{ editor.expertise }}
              </span>
              <span class="text-xs text-muted-foreground">
                {{ editor.articles }} articles
              </span>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            class="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MessageSquare class="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <Separator class="my-6" />
      
      <div class="text-center">
        <Button variant="outline" size="sm" class="w-full">
          <Mail class="h-4 w-4 mr-2" />
          Contact Editors
        </Button>
        <p class="text-xs text-muted-foreground mt-2">
          Want to contribute? Our editors review all submissions
        </p>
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
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Users, MessageSquare, Mail } from 'lucide-vue-next'

interface Props {
  editors: any[]
}

defineProps<Props>()
</script>