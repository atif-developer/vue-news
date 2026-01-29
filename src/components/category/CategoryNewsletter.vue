<template>
  <Card class="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
    <CardContent class="p-6">
      <div class="text-center mb-4">
        <Bell class="h-10 w-10 text-primary mx-auto mb-3" />
        <h3 class="text-lg font-bold mb-2">Stay Updated</h3>
        <p class="text-sm text-muted-foreground mb-4">
          Get the latest {{ currentCategory }} news delivered directly to your inbox.
        </p>
      </div>
      
      <form @submit.prevent="handleSubscribe" class="space-y-4">
        <!-- Frequency Selection -->
        <div class="space-y-2">
          <Label class="text-sm font-medium">Update Frequency</Label>
          <Select v-model="frequency">
            <SelectTrigger>
              <SelectValue placeholder="Select frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily Digest</SelectItem>
              <SelectItem value="weekly">Weekly Roundup</SelectItem>
              <SelectItem value="breaking">Breaking News Only</SelectItem>
              <SelectItem value="featured">Featured Articles</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <!-- Email Input -->
        <div class="space-y-2">
          <Label class="text-sm font-medium">Email Address</Label>
          <div class="relative">
            <Mail class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="pl-10"
              required
            />
          </div>
        </div>
        
        <!-- Preferences -->
        <div class="space-y-3">
          <div class="flex items-center space-x-2">
            <Checkbox 
              id="breaking-news" 
              v-model="preferences.breakingNews"
            />
            <Label for="breaking-news" class="text-sm cursor-pointer">
              Breaking news alerts
            </Label>
          </div>
          <div class="flex items-center space-x-2">
            <Checkbox 
              id="featured-articles" 
              v-model="preferences.featuredArticles"
            />
            <Label for="featured-articles" class="text-sm cursor-pointer">
              Weekly featured articles
            </Label>
          </div>
          <div class="flex items-center space-x-2">
            <Checkbox 
              id="analysis-reports" 
              v-model="preferences.analysisReports"
            />
            <Label for="analysis-reports" class="text-sm cursor-pointer">
              In-depth analysis reports
            </Label>
          </div>
          <div class="flex items-center space-x-2">
            <Checkbox 
              id="editorial-newsletter" 
              v-model="preferences.editorialNewsletter"
            />
            <Label for="editorial-newsletter" class="text-sm cursor-pointer">
              Editorial newsletter
            </Label>
          </div>
        </div>
        
        <!-- Submit Button -->
        <Button type="submit" class="w-full">
          <Send class="h-4 w-4 mr-2" />
          Subscribe to {{ currentCategory }} Updates
        </Button>
      </form>
      
      <!-- Stats -->
      <div class="mt-6 pt-6 border-t">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <div class="text-lg font-bold text-primary">24.5K</div>
            <div class="text-xs text-muted-foreground">Subscribers</div>
          </div>
          <div>
            <div class="text-lg font-bold text-primary">98%</div>
            <div class="text-xs text-muted-foreground">Open Rate</div>
          </div>
          <div>
            <div class="text-lg font-bold text-primary">4.8</div>
            <div class="text-xs text-muted-foreground">Avg. Rating</div>
          </div>
        </div>
      </div>
      
      <!-- Privacy Note -->
      <p class="text-xs text-muted-foreground mt-4 text-center">
        <Lock class="h-3 w-3 inline mr-1" />
        We respect your privacy. Unsubscribe at any time.
      </p>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
// import { useToast } from '@/components/ui/toast'
import {
  Card,
  CardContent,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Bell, Mail, Send, Lock } from 'lucide-vue-next'

const route = useRoute()
// const { toast } = useToast()

// Get current category from route
const currentCategory = computed(() => {
  const category = route.params.id as string
  return category.charAt(0).toUpperCase() + category.slice(1)
})

// Form state
const email = ref('')
const frequency = ref('daily')
const preferences = ref({
  breakingNews: true,
  featuredArticles: true,
  analysisReports: false,
  editorialNewsletter: true
})

// Handle subscription
const handleSubscribe = () => {
  if (!email.value) {
    // toast({
    //   title: 'Email required',
    //   description: 'Please enter your email address',
    //   variant: 'destructive'
    // })
    return
  }

  // In a real app, this would be an API call
//   toast({
//     title: 'Subscribed Successfully!',
//     description: `You'll now receive ${frequency.value} updates about ${currentCategory.value}.`,
//   })

  // Reset form
  email.value = ''
  frequency.value = 'daily'
  preferences.value = {
    breakingNews: true,
    featuredArticles: true,
    analysisReports: false,
    editorialNewsletter: true
  }
}
</script>