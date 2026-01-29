<template>
  <div class="flex items-center justify-between py-8 border-t border-b mb-8">
    <!-- Like and Comment Actions -->
    <div class="flex items-center space-x-6">
      <Button 
        variant="ghost" 
        class="flex items-center space-x-2"
        @click="handleLike"
      >
        <ThumbsUp class="h-5 w-5" :class="{ 'text-primary fill-primary': liked }" />
        <span class="font-medium">{{ formatNumber(article.likes) }}</span>
      </Button>
      
      <Button 
        variant="ghost" 
        class="flex items-center space-x-2"
        @click="scrollToComments"
      >
        <MessageCircle class="h-5 w-5" />
        <span class="font-medium">{{ formatNumber(article.comments) }}</span>
      </Button>
      
      <Button 
        variant="ghost" 
        class="flex items-center space-x-2"
        @click="handleBookmark"
      >
        <Bookmark class="h-5 w-5" :class="{ 'text-primary fill-primary': bookmarked }" />
        <span class="font-medium">Save</span>
      </Button>
    </div>
    
    <!-- Share and Print -->
    <div class="flex items-center space-x-4">
      <Button variant="outline" size="sm" @click="handleShare">
        <Share2 class="h-4 w-4 mr-2" />
        Share
      </Button>
      <Button variant="outline" size="sm" @click="handlePrint">
        <Printer class="h-4 w-4 mr-2" />
        Print
      </Button>
      <Button variant="outline" size="sm" @click="handleTextToSpeech">
        <Volume2 class="h-4 w-4 mr-2" />
        Listen
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import { useToast } from '@/components/ui/toast'
import { Button } from '@/components/ui/button'
import { 
  ThumbsUp, 
  MessageCircle, 
  Bookmark, 
  Share2, 
  Printer, 
  Volume2 
} from 'lucide-vue-next'

interface Props {
  article: {
    likes: number
    comments: number
  }
}

defineProps<Props>()

// const { toast } = useToast()
const liked = ref(false)
const bookmarked = ref(false)

const formatNumber = (num: number) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

const handleLike = () => {
  liked.value = !liked.value
//   toast({
//     title: liked.value ? 'Article liked!' : 'Like removed',
//     description: liked.value ? 'Thanks for your feedback!' : ''
//   })
}

const handleBookmark = () => {
  bookmarked.value = !bookmarked.value
//   toast({
//     title: bookmarked.value ? 'Article saved!' : 'Article removed',
//     description: bookmarked.value ? 'Added to your reading list' : 'Removed from reading list'
//   })
}

const scrollToComments = () => {
  const commentsSection = document.getElementById('comments-section')
  if (commentsSection) {
    commentsSection.scrollIntoView({ behavior: 'smooth' })
  }
}

const handleShare = () => {
  if (navigator.share) {
    navigator.share({
      title: document.title,
      url: window.location.href
    })
  } else {
    navigator.clipboard.writeText(window.location.href)
    // toast({
    //   title: 'Link copied!',
    //   description: 'Article link copied to clipboard'
    // })
  }
}

const handlePrint = () => {
  window.print()
}

const handleTextToSpeech = () => {
//   toast({
//     title: 'Audio feature coming soon!',
//     description: 'Text-to-speech will be available in the next update'
//   })
}
</script>