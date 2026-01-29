<template>
  <Card>
    <CardHeader>
      <CardTitle>Articles</CardTitle>
      <CardDescription>
        Manage your news articles and their status
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div class="rounded-md border">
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
                    <AvatarFallback>{{ article.title.charAt(0) }}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div class="font-medium">{{ article.title }}</div>
                    <div class="text-sm text-muted-foreground">by {{ article.author }}</div>
                  </div>
                  <Badge v-if="article.featured" variant="secondary" class="ml-2">Featured</Badge>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{{ article.category }}</Badge>
              </TableCell>
              <TableCell>
                <Badge :variant="getStatusVariant(article.status)">
                  {{ article.status }}
                </Badge>
              </TableCell>
              <TableCell>{{ formatDate(article.publishedDate) }}</TableCell>
              <TableCell>{{ article.views.toLocaleString() }}</TableCell>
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
        Showing {{ articles.length }} of {{ articles.length }} articles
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
import { ref } from 'vue'
import { format } from 'date-fns'
// import { useToast } from '@/components/ui/toast'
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

interface Props {
  articles: any[]
}

defineProps<Props>()
defineEmits(['edit', 'delete'])

// const { toast } = useToast()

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
  return format(new Date(dateString), 'MMM d, yyyy')
}

const toggleFeatured = (article: any) => {
  article.featured = !article.featured
//   toast({
//     title: article.featured ? 'Featured Added' : 'Featured Removed',
//     description: `Article "${article.title}" ${article.featured ? 'is now featured' : 'is no longer featured'}`,
//   })
}

const publishArticle = (article: any) => {
  article.status = 'published'
  article.publishedDate = new Date().toISOString().split('T')[0]
//   toast({
//     title: 'Article Published',
//     description: `"${article.title}" has been published successfully.`,
//   })
}
</script>