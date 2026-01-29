<template>
  <div class="mb-8">
    <h3 class="text-lg font-bold mb-4 flex items-center">
      <Tag class="h-5 w-5 mr-2 text-primary" />
      Topics in this Article
    </h3>
    <div class="flex flex-wrap gap-2">
      <Badge 
        v-for="tag in tags" 
        :key="tag"
        variant="secondary"
        class="px-4 py-2 hover:bg-primary/10 cursor-pointer"
        @click="$router.push(`/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`)"
      >
        #{{ tag }}
      </Badge>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import { Tag } from 'lucide-vue-next'

interface Props {
  tags: string[]
}

defineProps<Props>()
</script>