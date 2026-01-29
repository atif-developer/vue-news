<template>
  <div class="min-h-screen bg-background">
    <!-- Top Header -->
    <div class="border-b">
      <div class="flex h-16 items-center px-4">
        <div class="ml-auto flex items-center space-x-4">
          <Button variant="outline" @click="refreshNews">
            <RefreshCw class="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button @click="openCreateDialog">
            <Plus class="mr-2 h-4 w-4" />
            Create Article
          </Button>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex-1 space-y-4 p-8 pt-6">
      <!-- Stats Cards -->
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-muted-foreground">Total Articles</p>
                <p class="text-2xl font-bold">{{ stats.total }}</p>
              </div>
              <div class="rounded-lg bg-primary/10 p-3">
                <Newspaper class="h-6 w-6 text-primary" />
              </div>
            </div>
            <p class="mt-2 text-xs text-muted-foreground">
              <ArrowUp class="inline h-3 w-3 text-green-500" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-muted-foreground">Published</p>
                <p class="text-2xl font-bold">{{ stats.published }}</p>
              </div>
              <div class="rounded-lg bg-green-100 p-3 dark:bg-green-900/20">
                <CheckCircle class="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p class="mt-2 text-xs text-muted-foreground">
              <ArrowUp class="inline h-3 w-3 text-green-500" />
              +8% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-muted-foreground">Draft</p>
                <p class="text-2xl font-bold">{{ stats.draft }}</p>
              </div>
              <div class="rounded-lg bg-yellow-100 p-3 dark:bg-yellow-900/20">
                <Edit class="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
            <p class="mt-2 text-xs text-muted-foreground">
              <ArrowUp class="inline h-3 w-3 text-green-500" />
              +3% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-muted-foreground">Views</p>
                <p class="text-2xl font-bold">{{ stats.views.toLocaleString() }}</p>
              </div>
              <div class="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/20">
                <Eye class="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p class="mt-2 text-xs text-muted-foreground">
              <ArrowUp class="inline h-3 w-3 text-green-500" />
              +24% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <!-- Tabs -->
      <Tabs v-model="activeTab" class="space-y-4">
        <TabsList class="grid w-full grid-cols-4 lg:w-auto">
          <TabsTrigger value="all">All Articles</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
        </TabsList>

        <!-- Articles Table -->
        <TabsContent value="all" class="space-y-4">
          <NewsTable :articles="filteredArticles" @edit="openEditDialog" @delete="deleteArticle" />
        </TabsContent>
        <TabsContent value="published" class="space-y-4">
          <NewsTable :articles="publishedArticles" @edit="openEditDialog" @delete="deleteArticle" />
        </TabsContent>
        <TabsContent value="draft" class="space-y-4">
          <NewsTable :articles="draftArticles" @edit="openEditDialog" @delete="deleteArticle" />
        </TabsContent>
        <TabsContent value="scheduled" class="space-y-4">
          <NewsTable :articles="scheduledArticles" @edit="openEditDialog" @delete="deleteArticle" />
        </TabsContent>
      </Tabs>
    </div>

    <!-- Create/Edit Dialog -->
    <Dialog v-model:open="isDialogOpen">
      <DialogContent class="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{{ editingArticle ? 'Edit Article' : 'Create New Article' }}</DialogTitle>
          <DialogDescription>
            {{ editingArticle ? 'Make changes to your article here.' : 'Add a new article to your news portal.' }}
          </DialogDescription>
        </DialogHeader>
        <NewsForm 
          :article="editingArticle"
          @submit="handleSubmit"
          @cancel="closeDialog"
        />
      </DialogContent>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
// import { useToast } from '@/components/ui/toast'
// import {
//   Card,
//   CardContent,
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   Tabs,
//   TabsContent,
//   TabsList,
//   TabsTrigger,
// } from '@/components/ui'
import { Card,CardContent } from './ui/card'
import { Dialog,DialogContent,DialogDescription,DialogHeader,DialogTitle } from './ui/dialog'
import { Tabs,TabsContent,TabsList,TabsTrigger } from './ui/tabs'
import { Button } from '@/components/ui/button'
import NewsTable from '@/components/NewsTable.vue'
import NewsForm from '@/components/NewsForm.vue'
import { Newspaper, CheckCircle, Edit, Eye, ArrowUp, Plus, RefreshCw } from 'lucide-vue-next'

// Types
interface NewsArticle {
  id: number
  title: string
  category: string
  author: string
  status: 'published' | 'draft' | 'scheduled'
  publishedDate: string | any
  views: number
  comments: number
  likes: number
  featured: boolean
}

// State
const activeTab = ref('all')
const isDialogOpen = ref(false)
const editingArticle = ref<NewsArticle | null>(null)
const articles = ref<NewsArticle[]>([
  {
    id: 1,
    title: 'AI Revolutionizes Healthcare Industry',
    category: 'Technology',
    author: 'Sarah Chen',
    status: 'published',
    publishedDate: '2024-01-15',
    views: 15234,
    comments: 234,
    likes: 987,
    featured: true
  },
  {
    id: 2,
    title: 'Global Climate Summit 2024 Updates',
    category: 'Environment',
    author: 'Michael Brown',
    status: 'published',
    publishedDate: '2024-01-14',
    views: 8921,
    comments: 156,
    likes: 543,
    featured: true
  },
  {
    id: 3,
    title: 'Stock Market Shows Strong Recovery',
    category: 'Business',
    author: 'James Wilson',
    status: 'draft',
    publishedDate: '2024-01-16',
    views: 0,
    comments: 0,
    likes: 0,
    featured: false
  },
  {
    id: 4,
    title: 'Olympic Games 2024 Opening Ceremony',
    category: 'Sports',
    author: 'Emma Davis',
    status: 'scheduled',
    publishedDate: '2024-07-26',
    views: 0,
    comments: 0,
    likes: 0,
    featured: false
  },
  {
    id: 5,
    title: 'New Breakthrough in Quantum Computing',
    category: 'Science',
    author: 'Dr. Alex Johnson',
    status: 'published',
    publishedDate: '2024-01-12',
    views: 23456,
    comments: 432,
    likes: 1876,
    featured: true
  },
  {
    id: 6,
    title: 'Travel Trends for 2024',
    category: 'Lifestyle',
    author: 'Lisa Wang',
    status: 'draft',
    publishedDate: '2024-01-17',
    views: 0,
    comments: 0,
    likes: 0,
    featured: false
  }
])

// const { toast } = useToast()

// Computed
const stats = computed(() => {
  const total = articles.value.length
  const published = articles.value.filter(a => a.status === 'published').length
  const draft = articles.value.filter(a => a.status === 'draft').length
  const views = articles.value.reduce((sum, article) => sum + article.views, 0)
  
  return { total, published, draft, views }
})

const filteredArticles = computed(() => {
  switch (activeTab.value) {
    case 'published':
      return articles.value.filter(a => a.status === 'published')
    case 'draft':
      return articles.value.filter(a => a.status === 'draft')
    case 'scheduled':
      return articles.value.filter(a => a.status === 'scheduled')
    default:
      return articles.value
  }
})

const publishedArticles = computed(() => articles.value.filter(a => a.status === 'published'))
const draftArticles = computed(() => articles.value.filter(a => a.status === 'draft'))
const scheduledArticles = computed(() => articles.value.filter(a => a.status === 'scheduled'))

// Methods
const openCreateDialog = () => {
  editingArticle.value = null
  isDialogOpen.value = true
}

const openEditDialog = (article: NewsArticle) => {
  editingArticle.value = { ...article }
  isDialogOpen.value = true
}

const closeDialog = () => {
  isDialogOpen.value = false
  editingArticle.value = null
}

const handleSubmit = (articleData: Partial<NewsArticle>) => {
  if (editingArticle.value) {
    // Update existing article
    const index = articles.value.findIndex(a => a.id === editingArticle.value!.id)
    if (index !== -1) {
      // @ts-ignore
      articles.value[index] = { ...articles.value[index], ...articleData }
      // toast({
      //   title: 'Article Updated',
      //   description: 'The article has been successfully updated.',
      // })
    }
  } else {
    // Create new article
    const newArticle: NewsArticle = {
      id: articles.value.length + 1,
      title: articleData.title || '',
      category: articleData.category || 'General',
      author: articleData.author || 'Admin',
      status: articleData.status || 'draft',
      publishedDate: new Date().toISOString().split('T')[0],
      views: 0,
      comments: 0,
      likes: 0,
      featured: articleData.featured || false,
      ...articleData
    }
    articles.value.unshift(newArticle)
    // toast({
    //   title: 'Article Created',
    //   description: 'New article has been created successfully.',
    // })
  }
  closeDialog()
}

const deleteArticle = (article: NewsArticle) => {
  articles.value = articles.value.filter(a => a.id !== article.id)
  // toast({
  //   title: 'Article Deleted',
  //   description: 'The article has been permanently deleted.',
  //   variant: 'destructive',
  // })
}

const refreshNews = () => {
  // toast({
  //   title: 'Refreshing...',
  //   description: 'Fetching latest news data.',
  // })
  // Simulate API call
  setTimeout(() => {
    // toast({
    //   title: 'Refreshed',
    //   description: 'News data has been updated.',
    // })
  }, 1000)
}

onMounted(() => {
  // Fetch articles from API in real scenario
  console.log('NewsDashboard mounted')
})
</script>