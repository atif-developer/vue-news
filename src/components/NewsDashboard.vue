<!-- NewsDashboard.vue - Fixed -->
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

        <!-- DEBUG SECTION ADD KAREN -->
        <div class="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
          <div class="text-xs text-yellow-700 space-y-1">
            <div><strong>Editing Article:</strong> {{ editingArticle ? 'Yes' : 'No' }}</div>
          </div>
        </div>
        <DialogHeader>
          <DialogTitle>{{ editingArticle ? 'Edit Article' : 'Create New Article' }}</DialogTitle>
          <DialogDescription>
            {{ editingArticle ? 'Make changes to your article here.' : 'Add a new article to your news portal.' }}
          </DialogDescription>
        </DialogHeader>
        <NewsForm :articles="editingArticle" :categories="categories" @submit="handleSubmit" @cancel="closeDialog" />
      </DialogContent>
    </Dialog>
  </div>
</template>

<script lang="ts">
import { Card, CardContent } from './ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Button } from '@/components/ui/button'
import NewsTable from '@/components/NewsTable.vue'
import NewsForm from '@/components/NewsForm.vue'
import { Newspaper, CheckCircle, Edit, Eye, ArrowUp, Plus, RefreshCw } from 'lucide-vue-next'
import Toast from './Toast'
import { authApiService, publicApiService } from '@/services/api'

// Define Types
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

interface Stats {
  total: number
  published: number
  draft: number
  views: number
}

interface NewsArticle1 {
  id?: number
  title: string
  image: string
  category: number // MUST be ID
  content: string
}

export default {
  name: 'NewsDashboard',

  components: {
    Card,
    CardContent,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
    Button,
    NewsTable,
    NewsForm,
    Newspaper,
    CheckCircle,
    Edit,
    Eye,
    ArrowUp,
    Plus,
    RefreshCw
  },

  data() {
    return {
      listNews: [] as any[], // Initialize as empty array
      categories: {} as any,
      activeTab: 'all' as string,
      isDialogOpen: false as boolean,
      editingArticle: null as NewsArticle | null,
      loading: false as boolean
    }
  },

  computed: {
    articles(): NewsArticle[] {
      return this.listNews || []
    },

    stats(): Stats {
      const total = this.articles.length
      const published = this.articles.filter(a => a.status === 'published').length
      const draft = this.articles.filter(a => a.status === 'draft').length
      const views = this.articles.reduce((sum, article) => sum + (article.views || 0), 0)
      return { total, published, draft, views }
    },

    filteredArticles(): NewsArticle[] {
      const filtered = this.articles
      return filtered
    },

    publishedArticles(): any[] {
      return this.articles.filter(a => a.status === 'published')
    },

    draftArticles(): any[] {
      return this.articles.filter(a => a.status === 'draft')
    },

    scheduledArticles(): any[] {
      return this.articles.filter(a => a.status === 'scheduled')
    }
  },

  mounted() {
    this.handleCategory()
    // this.fetchNews()
    this.listNewsData()
  },

  methods: {
    openCreateDialog() {
      this.editingArticle = null
      this.isDialogOpen = true
    },

    openEditDialog(article: any) {
      // this.editingArticle = { ...article }
      // this.isDialogOpen = true
      // Create a clean copy
      const articleCopy = JSON.parse(JSON.stringify(article))
      // If category is object, extract ID
      if (article.category_id && typeof article.category_id === 'object') {
        articleCopy.category_id = article.category_id || article.category_id
      }
      this.editingArticle = articleCopy
      this.isDialogOpen = true
    },

    closeDialog() {
      this.isDialogOpen = false
      this.editingArticle = null
    },

    // async fetchNews() {
    //   this.loading = true
    //   try {
    //     const response = await publicApiService.newsListing()
    //     if (response && response.results && Array.isArray(response.results)) {
    //       this.listNews = response.results
    //     } else {
    //       console.warn('API response does not contain results array:', response)
    //       this.listNews = []
    //     }
    //   } catch (error) {
    //     console.error('Error fetching news:', error)
    //     this.listNews = [] // Set empty array on error
    //   } finally {
    //     this.loading = false
    //   }
    // },

    async listNewsData(){
      this.loading = true
      try {
        const response = await authApiService.dashboard_list()
         if (response && response.results && Array.isArray(response.results)) {
          this.listNews = response.results
        } else {
          console.warn('API response does not contain results array:', response)
          this.listNews = []
        }
      } catch (error) {
        console.log(error)
        this.listNews = [] 
      } finally {
        this.loading = false
      }
    },

    async handleCategory() {
      try {
        const res = await publicApiService.getCategories()
        this.categories = res.results || []
      } catch (error) {
        console.log('Error loading categories:', error)
      }
    },

    async handleSubmit(articleData: Partial<NewsArticle1>) {
      try {
        const payload = {
          title: articleData.title,
          image: articleData.image,
          category_id: articleData.category,
          content: articleData.content
        }
        if (this.editingArticle && this.editingArticle.id) {
          const articleId = this.editingArticle.id
          await authApiService.update_post(articleId,payload)
          Toast.fire({ icon: "success", title: "Article updated successfully" })
        } else {
          // console.log('Creating article:', payload)
          await authApiService.add_post(payload)
          Toast.fire({ icon: "success", title: "Article created successfully" })
        }
        this.closeDialog()
        // Refresh data after submit
        await this.listNewsData()
      } catch (error) {
        console.log("Submit Error:", error)
        Toast.fire({ icon: "error", title: "Something went wrong" })
      }
    },

    deleteArticle(article: NewsArticle) {
      console.log('Deleting article:', article)
      // Remove from local list (temporary)
      this.listNews = this.listNews.filter(a => a.id !== article.id)
      Toast.fire({ icon: 'warning', title: 'The article has been permanently deleted' })
    },

    refreshNews() {
      console.log('Refreshing news...')
      Toast.fire({ icon: 'info', title: 'Fetching latest news data.' })

      this.listNewsData().then(() => {
        Toast.fire({ icon: 'success', title: 'News data has been updated.' })
      }).catch(error => {
        console.error('Refresh failed:', error)
        Toast.fire({ icon: 'error', title: 'Failed to refresh news data.' })
      })
    }
  }
}
</script>