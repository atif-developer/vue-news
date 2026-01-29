<template>
  <div class="prose prose-lg dark:prose-invert max-w-none mb-12">
    <!-- Article Images -->
    <div v-if="images && images.length > 0" class="mb-8">
      <div class="relative overflow-hidden rounded-2xl">
        <img :src="images[0]?.url" :alt="images[0]?.caption"
          class="w-full h-auto max-h-[500px] object-cover"
        />
        <div v-if="images[0]?.caption" class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
          <p class="text-sm">{{ images[0].caption }}</p>
          <p v-if="images[0].credit" class="text-xs opacity-75 mt-1">Credit: {{ images[0].credit }}</p>
        </div>
      </div>
    </div>
    
    <!-- Article Content -->
    <div v-html="content"></div>
    
    <!-- Image Gallery -->
    <div v-if="images && images.length > 1" class="grid grid-cols-2 gap-4 mt-8">
      <div 
        v-for="(image, index) in images.slice(1)" 
        :key="index"
        class="relative overflow-hidden rounded-lg"
      >
        <img 
          :src="image.url" 
          :alt="image.caption"
          class="w-full h-48 object-cover"
        />
        <div v-if="image.caption" class="absolute bottom-0 left-0 right-0 bg-black/50 p-3 text-white text-xs">
          {{ image.caption }}
        </div>
      </div>
    </div>
    
    <!-- Key Takeaways -->
    <div class="mt-12 p-6 bg-primary/5 rounded-2xl border border-primary/20">
      <h3 class="text-xl font-bold mb-4 flex items-center">
        <Lightbulb class="h-5 w-5 mr-2 text-primary" />
        Key Takeaways
      </h3>
      <ul class="space-y-3">
        <li class="flex items-start">
          <CheckCircle class="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
          <span>AI can detect diseases with 98% accuracy, often months earlier than traditional methods</span>
        </li>
        <li class="flex items-start">
          <CheckCircle class="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
          <span>The healthcare AI market is projected to reach $45.2 billion by 2026</span>
        </li>
        <li class="flex items-start">
          <CheckCircle class="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
          <span>AI-powered personalized treatment plans improve patient outcomes by 30%</span>
        </li>
        <li class="flex items-start">
          <CheckCircle class="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
          <span>Major ethical considerations include data privacy and algorithmic bias</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CheckCircle, Lightbulb } from 'lucide-vue-next'

interface Props {
  content: string
  images?: Array<{
    url: string
    caption?: string
    credit?: string
  }>
}

defineProps<Props>()
</script>

<style scoped>
.prose {
  color: inherit;
}

/* .prose h2 {
  @apply;
} */

/* .prose h3 {
  @apply text-xl mt-6 mb-3;
}

.prose p {
  @apply leading-relaxed;
}

.prose blockquote {
  @apply border-l-4 border-primary pl-6 py-2 my-6 italic bg-primary/5 rounded-r-lg;
}

.prose ul {
  @apply list-disc pl-6 mb-4;
}

.prose li {
  @apply mb-2;
} */
</style>