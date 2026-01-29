<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <Tags class="h-5 w-5 mr-2 text-primary" />
        Related Categories
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div class="space-y-3">
        <router-link
          v-for="category in categories"
          :key="category.name"
          :to="`/category/${category.name.toLowerCase()}`"
          class="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors group"
        >
          <div class="flex items-center">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center mr-3" :class="category.color">
              <span class="font-bold text-sm">{{ category.name.charAt(0) }}</span>
            </div>
            <div>
              <h4 class="font-medium group-hover:text-primary">{{ category.name }}</h4>
              <p class="text-xs text-muted-foreground">{{ category.articles }} articles</p>
            </div>
          </div>
          <ArrowRight class="h-4 w-4 text-muted-foreground group-hover:text-primary" />
        </router-link>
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
import { Tags, ArrowRight } from 'lucide-vue-next'

interface Props {
  categories: any[]
}

defineProps<Props>()
</script>