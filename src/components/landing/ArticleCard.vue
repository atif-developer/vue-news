<template>
  <router-link :to="`/Detail/${article.id}`" class="group block">
    <Card class="overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      <div class="relative overflow-hidden">
        <img :src="article.image" :alt="article.title"
          class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
        <Badge class="absolute top-3 left-3 bg-white text-gray-900 font-bold">
          {{ article.category_name }}
        </Badge>
        <div
          class="absolute top-3 right-3 flex items-center space-x-1 text-white bg-black/50 backdrop-blur-sm px-2 py-1 rounded">
          <Eye class="h-3 w-3" />
          <span class="text-xs">{{ article.views }}</span>
        </div>
      </div>

      <CardContent class="p-5 flex-grow">
        <h3 class="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {{ article.title }}
        </h3>
        <p class="text-sm text-muted-foreground mb-4 line-clamp-3">
          {{ article.content }}
        </p>

        <div class="flex items-center justify-between mt-auto">
          <div class="flex items-center space-x-3">
            <Avatar class="h-8 w-8">
              <AvatarFallback>{{ article.author?.username?.charAt(0) }}</AvatarFallback>
            </Avatar>
            <div>
              <p class="text-sm font-medium">{{ article.author?.username }}</p>
              <p class="text-xs text-muted-foreground">{{ formatDate(article.created_at) }}</p>
            </div>
          </div>
          <div class="flex items-center space-x-2">
            <Button variant="ghost" size="sm" class="h-8 w-8 p-0" @click.prevent="saveArticle(article.id)">
              <Bookmark class="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" class="h-8 w-8 p-0" @click.prevent="shareArticle">
              <Share2 class="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>

      <CardFooter class="px-5 pb-5 pt-0 border-t">
        <div class="flex items-center justify-between w-full text-sm text-muted-foreground">
          <div class="flex items-center">
            <Clock class="h-3 w-3 mr-1" />
            5 read
          </div>
          <div class="flex items-center">
            <MessageCircle class="h-3 w-3 mr-1" />
            {{ article.comments_count }} comments
          </div>
        </div>
      </CardFooter>
    </Card>
  </router-link>
</template>

<script lang="ts">
import { format } from 'date-fns'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Eye, Bookmark, Share2, Clock, MessageCircle } from 'lucide-vue-next'
import { authApiService } from '@/services/api'
import Toast from '../Toast'

// Define TypeScript interfaces
interface Article {
  id: number
  title: string
  content: string
  category_name: string
  author: any // Can be string or object with username property
  created_at: string
  readTime: string
  image: string
  views: string
  comments_count: number
}

export default {
  name: 'ArticleCard',

  components: {
    Card,
    CardContent,
    CardFooter,
    Button,
    Badge,
    Avatar,
    AvatarFallback,
    Eye,
    Bookmark,
    Share2,
    Clock,
    MessageCircle
  },

  props: {
    article: {
      type: Object as () => Article,
      required: true
    }
  },

  methods: {
    formatDate(dateString: string) {
      try {
        return format(new Date(dateString), 'MMM d')
      } catch (error) {
        return 'Invalid date'
      }
    },

    getAuthorName(author: any): string {
      // Handle both string author and object author
      if (typeof author === 'string') {
        return author
      } else if (author && typeof author === 'object' && author.username) {
        return author.username
      }
      return 'Unknown Author'
    },

    getAuthorInitial(author: any): string {
      const name = this.getAuthorName(author)
      return name.charAt(0).toUpperCase()
    },

    async saveArticle(id: any) {
      try {
        const res = await authApiService.fav_add_remove(id)
        Toast.fire({
          icon: "success",
          title: res.message
        });
      } catch (error) {
          console.log(error)
      }
    },

    shareArticle(e: Event) {
      e.preventDefault()
      e.stopPropagation()
      // Share article logic
      console.log('Share article:', this.article.id)

      // Example: Use Web Share API if available
      if (navigator.share) {
        navigator.share({
          title: this.article.title,
          text: this.article.content.substring(0, 100) + '...',
          url: `${window.location.origin}/Detail/${this.article.id}`
        })
          .then(() => console.log('Shared successfully'))
          .catch((error) => console.log('Error sharing:', error))
      } else {
        // Fallback: Copy to clipboard
        const shareUrl = `${window.location.origin}/Detail/${this.article.id}`
        navigator.clipboard.writeText(shareUrl)
          .then(() => {
            console.log('URL copied to clipboard:', shareUrl)
            // Show toast notification
            // this.$toast({
            //   title: 'Link Copied',
            //   description: 'Article link copied to clipboard',
            // })
          })
          .catch(err => console.error('Failed to copy:', err))
      }
    }
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Make the entire card clickable */
.router-link-active {
  text-decoration: none;
}
</style>