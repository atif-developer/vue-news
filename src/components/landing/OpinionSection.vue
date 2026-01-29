<template>
  <div class="mb-16">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center">
        <MessageSquare class="h-6 w-6 mr-2 text-primary" />
        <h2 class="text-2xl font-bold">Opinion & Analysis</h2>
      </div>
      <Button variant="outline" size="sm">
        All Opinions
        <ArrowRight class="ml-2 h-4 w-4" />
      </Button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Main Opinion Piece -->
      <Card class="border-l-4 border-primary">
        <CardContent class="p-6">
          <div class="flex items-start mb-6">
            <Avatar class="h-16 w-16 mr-4">
              <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=256&h=256&fit=crop" />
              <AvatarFallback>ED</AvatarFallback>
            </Avatar>
            <div>
              <h4 class="font-bold text-lg">Dr. Emma Davis</h4>
              <p class="text-sm text-muted-foreground">Senior Political Analyst</p>
              <div class="flex items-center mt-1">
                <Twitter class="h-3 w-3 mr-1" />
                <span class="text-xs text-muted-foreground">@emmadavis</span>
              </div>
            </div>
          </div>
          
          <h3 class="text-xl font-bold mb-4">The Future of Democracy in the Digital Age</h3>
          <p class="text-muted-foreground mb-6">
            As we navigate the complexities of digital transformation, our democratic institutions face unprecedented challenges. 
            Social media's influence, AI-powered misinformation, and digital privacy concerns require new frameworks for governance...
          </p>
          
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <Button variant="ghost" size="sm" class="h-8">
                <ThumbsUp class="h-4 w-4 mr-2" />
                2.4K
              </Button>
              <Button variant="ghost" size="sm" class="h-8">
                <MessageCircle class="h-4 w-4 mr-2" />
                324
              </Button>
              <Button variant="ghost" size="sm" class="h-8">
                <Bookmark class="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
            <Button>
              Read Full Opinion
              <ArrowRight class="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <!-- Opinion Columnists -->
      <div>
        <div class="mb-6">
          <h3 class="font-bold text-lg mb-4">Top Columnists</h3>
          <div class="flex overflow-x-auto pb-4 space-x-4">
            <div 
              v-for="columnist in columnists"
              :key="columnist.id"
              class="flex-shrink-0 w-48 text-center cursor-pointer group"
            >
              <Avatar class="h-20 w-20 mx-auto mb-3 group-hover:ring-4 ring-primary/20 transition-all">
                <AvatarImage :src="columnist.avatar" />
                <AvatarFallback>{{ columnist.initials }}</AvatarFallback>
              </Avatar>
              <h4 class="font-bold mb-1">{{ columnist.name }}</h4>
              <p class="text-sm text-muted-foreground mb-2">{{ columnist.role }}</p>
              <Badge variant="outline">{{ columnist.category }}</Badge>
            </div>
          </div>
        </div>

        <!-- Latest Opinions -->
        <div class="space-y-4">
          <div 
            v-for="opinion in latestOpinions"
            :key="opinion.id"
            class="p-4 border rounded-lg hover:bg-accent transition-colors cursor-pointer group"
          >
            <div class="flex items-center mb-3">
              <Avatar class="h-8 w-8 mr-3">
                <AvatarFallback>{{ opinion.author.charAt(0) }}</AvatarFallback>
              </Avatar>
              <div>
                <p class="font-medium text-sm">{{ opinion.author }}</p>
                <p class="text-xs text-muted-foreground">{{ opinion.role }}</p>
              </div>
              <Badge variant="outline" class="ml-auto">{{ opinion.category }}</Badge>
            </div>
            <h4 class="font-bold mb-2 group-hover:text-primary">
              {{ opinion.title }}
            </h4>
            <div class="flex items-center justify-between text-sm text-muted-foreground">
              <div class="flex items-center">
                <Calendar class="h-3 w-3 mr-1" />
                {{ formatDate(opinion.date) }}
              </div>
              <div class="flex items-center">
                <MessageCircle class="h-3 w-3 mr-1" />
                {{ opinion.comments }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MessageSquare, ArrowRight, Twitter, ThumbsUp, MessageCircle, Bookmark, Calendar } from 'lucide-vue-next'
import { ref } from 'vue'

const columnists = ref([
  {
    id: 1,
    name: 'Michael Chen',
    role: 'Economic Analyst',
    category: 'Business',
    initials: 'MC',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=256&h=256&fit=crop'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Tech Editor',
    category: 'Technology',
    initials: 'SJ',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d1?w=256&h=256&fit=crop'
  },
  {
    id: 3,
    name: 'David Wilson',
    role: 'Sports Columnist',
    category: 'Sports',
    initials: 'DW',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=256&h=256&fit=crop'
  },
  {
    id: 4,
    name: 'Lisa Rodriguez',
    role: 'Health Expert',
    category: 'Health',
    initials: 'LR',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=256&h=256&fit=crop'
  }
])

const latestOpinions = ref([
  {
    id: 1,
    title: 'Why Sustainable Investing is the Future',
    author: 'Robert Kim',
    role: 'Finance Columnist',
    category: 'Business',
    date: '2024-01-15',
    comments: 89
  },
  {
    id: 2,
    title: 'The Ethics of AI Development',
    author: 'Dr. Alex Morgan',
    role: 'AI Ethics Researcher',
    category: 'Technology',
    date: '2024-01-14',
    comments: 142
  },
  {
    id: 3,
    title: 'Urban Planning for Climate Resilience',
    author: 'Maria Garcia',
    role: 'Urban Planner',
    category: 'Environment',
    date: '2024-01-13',
    comments: 67
  }
])

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM d')
}
</script>