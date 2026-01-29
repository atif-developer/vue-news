<template>
  <div class="bg-red-600 text-white py-2 px-4">
    <div class="container mx-auto flex items-center justify-between">
      <div class="flex items-center space-x-4 w-full md:w-auto">
        <Badge variant="secondary" class="bg-white text-red-600 font-bold flex-shrink-0">
          <AlertTriangle class="h-4 w-4 mr-1" />
          BREAKING
        </Badge>
        
        <!-- Marquee Container -->
        <div class="flex-1 overflow-hidden max-w-full">
          <MarqueeText :texts="breakingNews" speed="normal" />
        </div>
      </div>
      
      <div class="hidden md:flex items-center space-x-4 flex-shrink-0">
        <span class="text-sm opacity-90">{{ currentTime }}</span>
        <span class="text-sm opacity-90">{{ currentDate }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { format } from 'date-fns'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle } from 'lucide-vue-next'
import MarqueeText from './MarqueeText.vue'

const breakingNews = ref([
  '🚨 Major Earthquake Hits Coastal Region - Emergency Services Responding',
  '📈 Stock Market Surges 5% After Federal Announcement',
  '🌍 New Climate Agreement Signed by 150 Nations in Paris Summit',
  '🤖 Tech Giant Announces Revolutionary AI Assistant',
  '⚽ Sports: National Team Wins Championship After 20-Year Drought',
  '🏥 Healthcare Breakthrough: New Treatment Shows 95% Success Rate',
  '💻 Major Tech Conference Announces Groundbreaking Innovations'
])

const currentTime = ref('')
const currentDate = ref('')

const updateDateTime = () => {
  const now = new Date()
  currentTime.value = format(now, 'hh:mm a')
  currentDate.value = format(now, 'EEEE, MMMM d, yyyy')
}

onMounted(() => {
  updateDateTime()
  const interval = setInterval(updateDateTime, 60000) // Update every minute
  onUnmounted(() => clearInterval(interval))
})
</script>

<style scoped>
/* Optional: Add pulse animation for breaking news badge */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.bg-red-600 {
  animation: pulse 2s ease-in-out infinite;
}
</style>