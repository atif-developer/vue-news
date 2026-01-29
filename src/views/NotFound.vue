<template>
  <div class="min-h-screen bg-background flex items-center justify-center px-4">
    <div class="text-center max-w-md">
      <!-- 404 Graphic -->
      <div class="relative mb-8">
        <div class="h-48 w-48 mx-auto relative">
          <!-- Outer circle -->
          <div class="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 animate-pulse"></div>
          
          <!-- Middle circle -->
          <div class="absolute inset-8 rounded-full bg-gradient-to-r from-primary/30 to-primary/20"></div>
          
          <!-- Inner circle with 404 -->
          <div class="absolute inset-16 rounded-full bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center">
            <span class="text-4xl font-bold text-white">404</span>
          </div>
          
          <!-- Search icon -->
          <div class="absolute -right-4 -top-4">
            <div class="h-16 w-16 rounded-full bg-white shadow-lg flex items-center justify-center">
              <Search class="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>
      </div>
      
      <!-- Message -->
      <h1 class="text-3xl font-bold mb-3">Page Not Found</h1>
      <p class="text-muted-foreground mb-8">
        Oops! The page you're looking for seems to have wandered off into the digital wilderness.
      </p>
      
      <!-- Actions -->
      <div class="space-y-4 mb-8">
        <Button class="w-full" @click="goHome">
          <Home class="h-4 w-4 mr-2" />
          Back to Homepage
        </Button>
        
        <Button variant="outline" class="w-full" @click="goBack">
          <ArrowLeft class="h-4 w-4 mr-2" />
          Go Back
        </Button>
      </div>
      
      <!-- Search Form -->
      <div class="mb-8">
        <p class="text-sm text-muted-foreground mb-3">Or try searching for what you need:</p>
        <div class="flex gap-2">
          <Input 
            placeholder="Search articles..." 
            v-model="searchQuery"
            @keyup.enter="performSearch"
          />
          <Button @click="performSearch">
            <Search class="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <!-- Quick Links -->
      <div class="border-t pt-8">
        <p class="text-sm text-muted-foreground mb-4">Popular Pages:</p>
        <div class="grid grid-cols-2 gap-3">
          <router-link 
            v-for="link in quickLinks"
            :key="link.to"
            :to="link.to"
            class="p-3 border rounded-lg hover:bg-accent transition-colors text-sm"
          >
            <component :is="link.icon" class="h-4 w-4 mb-2 mx-auto" />
            {{ link.label }}
          </router-link>
        </div>
      </div>
      
      <!-- Help Text -->
      <p class="text-xs text-muted-foreground mt-8">
        If you believe this is an error, please 
        <a href="mailto:support@newsportal.com" class="text-primary hover:underline">
          contact support
        </a>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Home, 
  ArrowLeft, 
  Search, 
  Newspaper, 
  TrendingUp, 
  User, 
  Settings,
  Bookmark
} from 'lucide-vue-next'

const router = useRouter()
const searchQuery = ref('')

const quickLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/category/trending', label: 'Trending', icon: TrendingUp },
  { to: '/category/technology', label: 'Technology', icon: Newspaper },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/saved', label: 'Saved', icon: Bookmark }
]

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

const performSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchQuery.value)}`)
  }
}
</script>