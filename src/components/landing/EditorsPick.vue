<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <Award class="h-5 w-5 mr-2 text-amber-500" />
        Editor's Pick
      </CardTitle>
      <CardDescription>
        Curated stories selected by our editorial team
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div class="space-y-4">
        <div 
          v-for="(pick, index) in editorsPicks"
          :key="pick.id"
          class="group cursor-pointer"
        >
          <div class="flex items-start gap-3 p-3 rounded-lg hover:bg-accent transition-colors">
            <!-- Number Badge -->
            <div class="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-primary/10">
              <span class="text-sm font-bold text-primary">{{ index + 1 }}</span>
            </div>
            
            <!-- Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center mb-1">
                <Badge variant="outline" class="mr-2">{{ pick.category }}</Badge>
                <div class="flex items-center text-xs text-muted-foreground">
                  <Calendar class="h-3 w-3 mr-1" />
                  {{ formatDate(pick.date) }}
                </div>
              </div>
              
              <h4 class="font-bold mb-2 group-hover:text-primary line-clamp-2">
                {{ pick.title }}
              </h4>
              
              <p class="text-sm text-muted-foreground mb-3 line-clamp-2">
                {{ pick.excerpt }}
              </p>
              
              <!-- Editor's Note -->
              <div v-if="pick.editorsNote" class="text-xs bg-amber-50 dark:bg-amber-950/20 p-2 rounded border border-amber-200 dark:border-amber-800">
                <div class="flex items-start">
                  <Pen class="h-3 w-3 text-amber-600 dark:text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
                  <div>
                    <span class="font-medium text-amber-800 dark:text-amber-300">Editor's Note:</span>
                    <span class="text-amber-700 dark:text-amber-400 ml-1">{{ pick.editorsNote }}</span>
                  </div>
                </div>
              </div>
              
              <!-- Author & Stats -->
              <div class="flex items-center justify-between mt-3">
                <div class="flex items-center">
                  <Avatar class="h-6 w-6 mr-2">
                    <AvatarFallback>{{ pick.editor.charAt(0) }}</AvatarFallback>
                  </Avatar>
                  <span class="text-xs font-medium">{{ pick.editor }}</span>
                </div>
                <div class="flex items-center space-x-3 text-xs text-muted-foreground">
                  <div class="flex items-center">
                    <Eye class="h-3 w-3 mr-1" />
                    {{ pick.views }}
                  </div>
                  <div class="flex items-center">
                    <Bookmark class="h-3 w-3 mr-1" />
                    {{ pick.saves }}
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Thumbnail -->
            <div class="flex-shrink-0 ml-4">
              <img 
                :src="pick.image" 
                :alt="pick.title"
                class="w-20 h-20 rounded object-cover group-hover:scale-105 transition-transform"
              />
            </div>
          </div>
          
          <Separator v-if="index < editorsPicks.length - 1" class="my-4" />
        </div>
      </div>
    </CardContent>
    <CardFooter>
      <Button variant="outline" class="w-full">
        <BookOpen class="h-4 w-4 mr-2" />
        View All Editor's Picks
      </Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import { format } from 'date-fns'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Award, Calendar, Eye, Bookmark, BookOpen, Pen } from 'lucide-vue-next'
import { ref } from 'vue'

const editorsPicks = ref([
  {
    id: 1,
    title: 'The Hidden Environmental Cost of Fast Fashion',
    excerpt: 'Investigative report revealing the true impact of our clothing choices on global ecosystems.',
    category: 'Environment',
    editor: 'Sarah Miller',
    date: '2024-01-15',
    views: '1.8M',
    saves: '24K',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=200&h=200&fit=crop',
    editorsNote: 'A groundbreaking investigation that changed industry practices.'
  },
  {
    id: 2,
    title: 'How Sleep Affects Your Brain Performance',
    excerpt: 'Neuroscience research reveals surprising connections between sleep patterns and cognitive function.',
    category: 'Health',
    editor: 'Dr. James Wilson',
    date: '2024-01-14',
    views: '2.3M',
    saves: '31K',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&h=200&fit=crop',
    editorsNote: 'Essential reading for anyone wanting to optimize their brain health.'
  },
  {
    id: 3,
    title: 'The Rise of Digital Nomads: A New Work Culture',
    excerpt: 'Exploring how remote work is creating new lifestyles and economic opportunities worldwide.',
    category: 'Business',
    editor: 'Emma Chen',
    date: '2024-01-13',
    views: '1.5M',
    saves: '18K',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=200&h=200&fit=crop',
    editorsNote: 'Captures the zeitgeist of our changing work landscape.'
  },
  {
    id: 4,
    title: 'Ancient Civilization Discoveries in South America',
    excerpt: 'Archaeologists uncover unprecedented findings that rewrite history books.',
    category: 'Science',
    editor: 'Professor Alex Rodriguez',
    date: '2024-01-12',
    views: '1.2M',
    saves: '15K',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=200&h=200&fit=crop',
    editorsNote: 'Historic discovery with implications for understanding human history.'
  }
])

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM d')
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>