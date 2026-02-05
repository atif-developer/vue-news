<template>
  <div id="comments-section" class="mb-12">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">Comments ({{ totalComments }})</h2>
      <div class="flex items-center space-x-2">
        <Select v-model="sortBy">
          <SelectTrigger class="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="popular">Most Liked</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    
    <!-- Comment Form -->
    <div class="mb-8 p-6 border rounded-xl">
      <div class="flex items-center mb-4">
        <Avatar class="h-10 w-10 mr-3">
          <AvatarFallback>Y</AvatarFallback>
        </Avatar>
        <div>
          <h4 class="font-medium">Join the Discussion</h4>
          <p class="text-sm text-muted-foreground">Share your thoughts about this article</p>
        </div>
      </div>
      
      <Textarea 
        v-model="newComment"
        placeholder="Write your comment here..."
        class="min-h-[120px] mb-4"
      />
      
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2 text-sm text-muted-foreground">
          <AlertCircle class="h-4 w-4" />
          <span>Be respectful and constructive</span>
        </div>
        <Button @click="submitComment" :disabled="!newComment.trim()">
          <Send class="h-4 w-4 mr-2" />
          Post Comment
        </Button>
      </div>
    </div>
    
    <!-- Comments List -->
    <div class="space-y-6">
      <div 
        v-for="comment in sortedComments"
        :key="comment.id"
        class="border rounded-xl p-6"
      >
        <!-- Comment Header -->
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center">
            <Avatar class="h-10 w-10 mr-3">
              <AvatarImage :src="comment.user.avatar" />
              <AvatarFallback>{{ comment.user.name.charAt(0) }}</AvatarFallback>
            </Avatar>
            <div>
              <h4 class="font-bold">{{ comment.user.name }}</h4>
              <p class="text-sm text-muted-foreground">{{ comment.user.role }}</p>
            </div>
          </div>
          <div class="text-sm text-muted-foreground">
            {{ formatDate(comment.timestamp) }}
          </div>
        </div>
        
        <!-- Comment Content -->
        <p class="mb-4">{{ comment.content }}</p>
        
        <!-- Comment Actions -->
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <Button variant="ghost" size="sm" @click="toggleLike(comment)">
              <ThumbsUp class="h-4 w-4 mr-1" />
              {{ comment.likes }}
            </Button>
            <Button variant="ghost" size="sm" @click="toggleReply(comment)">
              <MessageCircle class="h-4 w-4 mr-1" />
              Reply
            </Button>
          </div>
          <Button variant="ghost" size="sm">
            <Flag class="h-4 w-4" />
          </Button>
        </div>
        
        <!-- Reply Form -->
        <div v-if="replyingTo === comment.id" class="mt-4 pl-4 border-l-2">
          <Textarea 
            v-model="replyText"
            placeholder="Write your reply..."
            class="min-h-[80px] mb-3"
          />
          <div class="flex justify-end space-x-2">
            <Button variant="outline" size="sm" @click="cancelReply">
              Cancel
            </Button>
            <Button size="sm" @click="submitReply(comment)">
              Post Reply
            </Button>
          </div>
        </div>
        
        <!-- Replies -->
        <div v-if="comment.replies && comment.replies.length > 0" class="mt-6 space-y-4 pl-4 border-l-2">
          <div 
            v-for="reply in comment.replies"
            :key="reply.id"
            class="p-4 bg-accent/50 rounded-lg"
          >
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center">
                <Avatar class="h-8 w-8 mr-2">
                  <AvatarImage :src="reply.user.avatar" />
                  <AvatarFallback>{{ reply.user.name.charAt(0) }}</AvatarFallback>
                </Avatar>
                <h5 class="font-bold">{{ reply.user.name }}</h5>
              </div>
              <span class="text-sm text-muted-foreground">{{ formatDate(reply.timestamp) }}</span>
            </div>
            <p class="text-sm">{{ reply.content }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Load More -->
    <div class="text-center mt-8">
      <Button variant="outline" @click="loadMoreComments">
        Load More Comments
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { format } from 'date-fns'
// import { useToast } from '@/components/ui/toast'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { 
  Send, 
  AlertCircle, 
  ThumbsUp, 
  MessageCircle, 
  Flag 
} from 'lucide-vue-next'

interface Props {
  article: any[]
  comments: any[]
  articleId: number
}


const props = defineProps<Props>()
// const { toast } = useToast()
console.log('article',[props.article])

// State
const sortBy = ref('newest')
const newComment = ref('')
const replyText = ref('')
const replyingTo = ref<number | null>(null)
const localComments = ref([...props.comments])

// Computed
const totalComments = computed(() => {
  return localComments.value.reduce((total, comment) => {
    return total + 1 + (comment.replies?.length || 0)
  }, 0)
})

const sortedComments = computed(() => {
  const comments = [...localComments.value]
  
  switch (sortBy.value) {
    case 'newest':
      return comments.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
    case 'oldest':
      return comments.sort((a, b) => 
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      )
    case 'popular':
      return comments.sort((a, b) => b.likes - a.likes)
    default:
      return comments
  }
})

// Methods
const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM d, h:mm a')
}

const submitComment = () => {
  if (!newComment.value.trim()) return
  
  const comment = {
    id: localComments.value.length + 1,
    user: {
      name: 'You',
      avatar: '',
      role: 'Reader'
    },
    content: newComment.value,
    timestamp: new Date().toISOString(),
    likes: 0,
    replies: []
  }
  
  localComments.value.unshift(comment)
  newComment.value = ''
  
//   toast({
//     title: 'Comment posted!',
//     description: 'Your comment has been added to the discussion.'
//   })
}

const toggleLike = (comment: any) => {
  comment.likes += 1
}

const toggleReply = (comment: any) => {
  replyingTo.value = comment.id
}

const cancelReply = () => {
  replyingTo.value = null
  replyText.value = ''
}

const submitReply = (comment: any) => {
  if (!replyText.value.trim()) return
  
  const reply = {
    id: (comment.replies?.length || 0) + 1,
    user: {
      name: 'You',
      avatar: ''
    },
    content: replyText.value,
    timestamp: new Date().toISOString(),
    likes: 0
  }
  
  if (!comment.replies) {
    comment.replies = []
  }
  comment.replies.push(reply)
  
  replyText.value = ''
  replyingTo.value = null
  
//   toast({
//     title: 'Reply posted!',
//     description: 'Your reply has been added.'
//   })
}

const loadMoreComments = () => {
//   toast({
//     title: 'Loading more comments...',
//     description: 'Feature coming soon!'
//   })
}
</script>