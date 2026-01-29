<template>
  <div class="overflow-hidden relative w-full">
    <!-- First marquee -->
    <div class="animate-marquee whitespace-nowrap flex">
      <span 
        v-for="(text, index) in marqueeItems" 
        :key="`first-${index}`"
        class="mx-8 text-sm font-medium"
      >
        {{ text }}
      </span>
    </div>
    
    <!-- Second marquee (duplicate for seamless loop) -->
    <div class="animate-marquee2 whitespace-nowrap flex absolute top-0">
      <span 
        v-for="(text, index) in marqueeItems" 
        :key="`second-${index}`"
        class="mx-8 text-sm font-medium"
      >
        {{ text }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  texts: string[]
  speed?: 'slow' | 'normal' | 'fast'
}

const props = withDefaults(defineProps<Props>(), {
  speed: 'normal'
})

const marqueeItems = computed(() => {
  // Duplicate the array to ensure seamless looping
  return [...props.texts, ...props.texts]
})

// Animation speed based on prop
const animationDuration = computed(() => {
  switch (props.speed) {
    case 'slow': return '60s'
    case 'fast': return '20s'
    default: return '40s'
  }
})
</script>

<style scoped>
.animate-marquee {
  animation: marquee v-bind(animationDuration) linear infinite;
  display: flex;
}

.animate-marquee2 {
  animation: marquee2 v-bind(animationDuration) linear infinite;
  display: flex;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes marquee2 {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(50%);
  }
}
</style>