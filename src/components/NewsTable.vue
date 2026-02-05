<!-- NewsTable.vue - Updated -->
<template>
  <Card>
    <CardHeader>
      <CardTitle>Articles</CardTitle>
      <CardDescription>
        Manage your news articles and their status
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div v-if="!articles || articles.length === 0" class="py-8 text-center">
        <p class="text-muted-foreground">No articles found</p>
      </div>
      
      <div v-else class="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead class="w-[300px]">Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Views</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="article in articles" :key="article.id">
              <TableCell class="font-medium">
                <div class="flex items-center gap-3">
                  <Avatar class="h-8 w-8">
                    <AvatarFallback>{{ article.title?.charAt(0) || 'A' }}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div class="font-medium">{{ article.title || 'Untitled' }}</div>
                    <div class="text-sm text-muted-foreground">by {{ article?.author?.username || 'Unknown' }}</div>
                  </div>
                  <Badge v-if="article.featured" variant="secondary" class="ml-2">Featured</Badge>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{{ article.category_name || 'Uncategorized' }}</Badge>
              </TableCell>
              <TableCell>
                <Badge :variant="getStatusVariant(article.status)">
                  {{ article.status || 'draft' }}
                </Badge>
              </TableCell>
              <TableCell>{{ formatDate(article.created_at) }}</TableCell>
              <TableCell>{{ (article.views || 0).toLocaleString() }}</TableCell>
              <TableCell class="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger as-child>
                    <Button variant="ghost" class="h-8 w-8 p-0">
                      <span class="sr-only">Open menu</span>
                      <MoreHorizontal class="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem @click="$emit('edit', article)">
                      <Edit class="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem @click="toggleFeatured(article)">
                      <Star class="mr-2 h-4 w-4" />
                      {{ article.featured ? 'Remove Featured' : 'Mark as Featured' }}
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      @click="publishArticle(article)"
                      v-if="article.status === 'draft'"
                    >
                      <Send class="mr-2 h-4 w-4" />
                      Publish Now
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      @click="$emit('delete', article)"
                      class="text-red-600"
                    >
                      <Trash2 class="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </CardContent>
    <CardFooter class="flex items-center justify-between">
      <div class="text-sm text-muted-foreground">
        Showing {{ articles?.length || 0 }} articles
      </div>
      <div class="flex items-center space-x-2">
        <Button variant="outline" size="sm" :disabled="true">
          Previous
        </Button>
        <Button variant="outline" size="sm" :disabled="true">
          Next
        </Button>
      </div>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { format } from 'date-fns'

// Components
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Edit, MoreHorizontal, Star, Send, Trash2 } from 'lucide-vue-next'

// Props - Support both prop names
interface Props {
  articles?: any[]
  listNews?: any[]
}

const props = withDefaults(defineProps<Props>(), {
  articles: () => [],
  listNews: () => []
})

// Debug on mount
// onMounted(() => {
//   console.log('NewsTable mounted - props:', props)
//   console.log('articles prop:', props.articles)
//   console.log('listNews prop:', props.listNews)
// })

// Use whichever prop has data
const displayArticles = computed(() => {
  const articles = props.listNews?.length > 0 ? props.listNews : props.articles
  return articles || []
})

// Alias for template compatibility
const articles = displayArticles

defineEmits(['edit', 'delete'])

const getStatusVariant = (status: string) => {
  switch (status) {
    case 'published':
      return 'default'
    case 'draft':
      return 'outline'
    case 'scheduled':
      return 'secondary'
    default:
      return 'outline'
  }
}

const formatDate = (dateString: string) => {
  if (!dateString) return 'Not set'
  try {
    return format(new Date(dateString), 'MMM d, yyyy')
  } catch {
    return 'Invalid date'
  }
}

const toggleFeatured = (article: any) => {
  article.featured = !article.featured
  console.log('Featured toggled:', article)
}

const publishArticle = (article: any) => {
  article.status = 'published'
  article.publishedDate = new Date().toISOString().split('T')[0]
  console.log('Article published:', article)
}
</script>