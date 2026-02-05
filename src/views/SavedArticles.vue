<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-6xl mx-auto">
        <!-- Page Header -->
        <div class="mb-8">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 class="text-3xl font-bold mb-2">Saved Articles</h1>
              <p class="text-muted-foreground">Your reading list and bookmarked articles</p>
            </div>
            <div class="flex items-center gap-3">
              <Button variant="outline">
                <Download class="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline">
                <Printer class="h-4 w-4 mr-2" />
                Print
              </Button>
            </div>
          </div>
        </div>

        <!-- Filters -->
        <div class="mb-8">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="flex flex-wrap gap-2">
              <Badge v-for="filter in filters" :key="filter.id"
                :variant="activeFilter === filter.id ? 'default' : 'outline'" class="cursor-pointer"
                @click="activeFilter = filter.id">
                {{ filter.label }}
              </Badge>
            </div>

            <div class="flex items-center gap-3">
              <Select v-model="sortBy">
                <SelectTrigger class="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Recently Saved</SelectItem>
                  <SelectItem value="oldest">Oldest Saved</SelectItem>
                  <SelectItem value="title">Title (A-Z)</SelectItem>
                  <SelectItem value="category">Category</SelectItem>
                </SelectContent>
              </Select>

              <Input placeholder="Search saved articles..." class="w-full md:w-64" v-model="searchQuery" />
            </div>
          </div>
        </div>

        <!-- Saved Articles Grid -->
        <div v-if="filteredArticles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="article in fav_data" :key="article.id"
            class="border rounded-xl overflow-hidden hover:shadow-lg transition-shadow group">
            <!-- Article Image -->
            <div class="relative">
              <img :src="article.image" :alt="article.title"
                class="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
              <div class="absolute top-3 right-3">
                <Button size="icon" variant="secondary" class="h-8 w-8 bg-white/90 hover:bg-white"
                  @click="toggleSave(article.id)">
                  <Bookmark class="h-4 w-4 text-primary fill-primary" />
                </Button>
              </div>
              <div class="absolute bottom-3 left-3">
                <Badge class="bg-white text-gray-900">
                  {{ article.category_name }}
                </Badge>
              </div>
            </div>

            <!-- Article Content -->
            <div class="p-5">
              <h3 class="font-bold text-lg mb-2 group-hover:text-primary line-clamp-2">
                {{ article.title }}
              </h3>
              <p class="text-sm text-muted-foreground mb-4 line-clamp-2">
                {{ article.content }}
              </p>

              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <Avatar class="h-8 w-8">
                    <AvatarFallback>{{ article.author?.username?.charAt(0) }}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p class="text-sm font-medium">{{ article.author?.username }}</p>
                    <p class="text-xs text-muted-foreground">{{ article.created_at }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <Button variant="ghost" size="sm" class="h-8 w-8 p-0">
                    <Share2 class="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <!-- Article Footer -->
            <div class="px-5 pb-5 pt-0">
              <div class="flex items-center justify-between text-sm text-muted-foreground">
                <div class="flex items-center gap-4">
                  <div class="flex items-center">
                    <Eye class="h-3 w-3 mr-1" />
                    {{ article.views }}
                  </div>
                  <div class="flex items-center">
                    <Clock class="h-3 w-3 mr-1" />
                    <!-- {{ article.readTime }} -->
                    6 min
                  </div>
                </div>
                <div class="flex items-center gap-1">
                  <Calendar class="h-3 w-3 mr-1" />
                  Saved
                  {{ formatSavedDate(article.created_at) }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <div class="max-w-md mx-auto">
            <div class="h-20 w-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-primary/10">
              <Bookmark class="h-10 w-10 text-primary" />
            </div>
            <h3 class="text-xl font-bold mb-3">No Saved Articles</h3>
            <p class="text-muted-foreground mb-6">
              {{
                searchQuery
                  ? 'No articles match your search'
                  : 'Save articles to read later by clicking the bookmark icon'
              }}
            </p>
            <div class="space-x-3">
              <Button @click="clearSearch" v-if="searchQuery">
                Clear Search
              </Button>
              <router-link to="/">
                <Button variant="outline">
                  <Home class="h-4 w-4 mr-2" />
                  Browse Articles
                </Button>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Collections -->
        <div v-if="collections.length > 0" class="mt-12">
          <h2 class="text-2xl font-bold mb-6">Collections</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="collection in collections" :key="collection.id"
              class="border rounded-xl p-6 hover:bg-accent/50 transition-colors cursor-pointer group">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-3">
                  <div class="p-3 rounded-lg" :class="collection.color">
                    <Folder class="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 class="font-bold">{{ collection.name }}</h3>
                    <p class="text-sm text-muted-foreground">{{ collection.count }} articles</p>
                  </div>
                </div>
                <ChevronRight class="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </div>
              <p class="text-sm text-muted-foreground line-clamp-2">
                {{ collection.description }}
              </p>
            </div>
          </div>
        </div>

        <!-- Reading Stats -->
        <Card class="mt-12">
          <CardHeader>
            <CardTitle>Reading Statistics</CardTitle>
            <CardDescription>Your reading habits and preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div class="text-center">
                <div class="text-3xl font-bold text-primary mb-2">{{ stats.totalSaved }}</div>
                <div class="text-sm text-muted-foreground">Total Saved</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-blue-500 mb-2">{{ stats.read }}</div>
                <div class="text-sm text-muted-foreground">Articles Read</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-green-500 mb-2">{{ stats.avgTime }}</div>
                <div class="text-sm text-muted-foreground">Avg. Read Time</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-purple-500 mb-2">{{ stats.topCategory }}</div>
                <div class="text-sm text-muted-foreground">Top Category</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { format } from 'date-fns'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Bookmark,
  Share2,
  Eye,
  Clock,
  Calendar,
  Download,
  Printer,
  Home,
  Folder,
  ChevronRight
} from 'lucide-vue-next'
import { authApiService } from '@/services/api'
import Toast from '@/components/Toast'

// Define TypeScript interfaces
interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  savedDate: string;
  readTime: string;
  views: string;
  image: string;
  read: boolean;
}

interface Collection {
  id: number;
  name: string;
  count: number;
  description: string;
  color: string;
}

interface Filter {
  id: string;
  label: string;
}

interface Stats {
  totalSaved: number;
  read: number;
  avgTime: string;
  topCategory: string;
}

export default {
  name: 'SavedArticles',

  components: {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    Button,
    Input,
    Badge,
    Avatar,
    AvatarFallback,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    Bookmark,
    Share2,
    Eye,
    Clock,
    Calendar,
    Download,
    Printer,
    Home,
    Folder,
    ChevronRight
  },

  data() {
    return {
      activeFilter: 'all' as string,
      sortBy: 'recent' as string,
      searchQuery: '' as string,
      fav_data: {} as any,
      filters: [
        { id: 'all', label: 'All' },
        { id: 'unread', label: 'Unread' },
        { id: 'read', label: 'Read' },
        { id: 'technology', label: 'Technology' },
        { id: 'business', label: 'Business' },
        { id: 'science', label: 'Science' }
      ] as Filter[],

      savedArticles: [] as Article[],

      collections: [
        {
          id: 1,
          name: 'Tech Research',
          count: 12,
          description: 'Articles about technology innovations and research',
          color: 'bg-blue-500'
        },
        {
          id: 2,
          name: 'Business Insights',
          count: 8,
          description: 'Market analysis and business strategy articles',
          color: 'bg-green-500'
        },
        {
          id: 3,
          name: 'Science Reads',
          count: 6,
          description: 'Scientific discoveries and research papers',
          color: 'bg-purple-500'
        }
      ] as Collection[],

      stats: {
        totalSaved: 24,
        read: 18,
        avgTime: '12 min',
        topCategory: 'Technology'
      } as Stats
    }
  },

  computed: {
    filteredArticles(): Article[] {
      let articles = [...this.savedArticles]

      // Apply search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        articles = articles.filter(article =>
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.category.toLowerCase().includes(query) ||
          article.author.toLowerCase().includes(query)
        )
      }

      // Apply category filter
      if (this.activeFilter !== 'all') {
        if (this.activeFilter === 'unread') {
          articles = articles.filter(article => !article.read)
        } else if (this.activeFilter === 'read') {
          articles = articles.filter(article => article.read)
        } else {
          articles = articles.filter(article =>
            article.category.toLowerCase() === this.activeFilter.toLowerCase()
          )
        }
      }

      // Apply sorting
      switch (this.sortBy) {
        case 'recent':
          articles.sort((a, b) => new Date(b.savedDate).getTime() - new Date(a.savedDate).getTime())
          break
        case 'oldest':
          articles.sort((a, b) => new Date(a.savedDate).getTime() - new Date(b.savedDate).getTime())
          break
        case 'title':
          articles.sort((a, b) => a.title.localeCompare(b.title))
          break
        case 'category':
          articles.sort((a, b) => a.category.localeCompare(b.category))
          break
      }

      return articles
    }
  },

  mounted() {

    // Initialize with dummy data if API doesn't return data
    if (this.savedArticles.length === 0) {
      this.initializeDummyData()
      this.fetchFavList()
    }
  },

  methods: {
    async fetchFavList() {
      try {
        // Replace with your actual API endpoint
        const response = await authApiService.fav_list()
        this.fav_data = response.results

        // Transform API data to match our component structure if needed

      } catch (error) {
        console.error('Error fetching fav list:', error)
        // Fallback to dummy data
        // this.initializeDummyData()
      }
    },

    initializeDummyData() {
      this.savedArticles = [
        {
          id: 1,
          title: 'The Future of Artificial Intelligence in Healthcare',
          excerpt: 'How AI is revolutionizing medical diagnosis and treatment plans.',
          category: 'Technology',
          author: 'Dr. Sarah Chen',
          date: 'Jan 15, 2024',
          savedDate: '2024-01-15T10:30:00Z',
          readTime: '8 min',
          views: '12.4K',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop',
          read: false
        },
        {
          id: 2,
          title: 'Climate Change: Latest Research and Solutions',
          excerpt: 'New findings and innovative approaches to combat climate change.',
          category: 'Science',
          author: 'Climate Research Team',
          date: 'Jan 14, 2024',
          savedDate: '2024-01-14T15:45:00Z',
          readTime: '6 min',
          views: '8.2K',
          image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400&h=250&fit=crop',
          read: true
        },
        {
          id: 3,
          title: 'Market Trends: Tech Stocks Analysis 2024',
          excerpt: 'Comprehensive analysis of technology stock performance and predictions.',
          category: 'Business',
          author: 'Financial Analysts',
          date: 'Jan 13, 2024',
          savedDate: '2024-01-13T09:15:00Z',
          readTime: '5 min',
          views: '15.7K',
          image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop',
          read: false
        }
      ]
    },

    updateStatsFromData() {
      if (this.savedArticles.length > 0) {
        this.stats.totalSaved = this.savedArticles.length
        this.stats.read = this.savedArticles.filter(article => article.read).length

        // Calculate most frequent category
        const categories = this.savedArticles.map(article => article.category)
        const categoryCounts = categories.reduce((acc: { [key: string]: number }, category) => {
          acc[category] = (acc[category] || 0) + 1
          return acc
        }, {})

        const topCategory = Object.entries(categoryCounts).reduce(
          (a, b) => (a[1] > b[1] ? a : b),
          ['', 0]
        )[0]

        this.stats.topCategory = topCategory || 'Technology'
      }
    },

    getRandomImage() {
      const images = [
        'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1581091226825-c6ae73600b52?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=250&fit=crop'
      ]
      return images[Math.floor(Math.random() * images.length)]
    },

    formatSavedDate(dateString: string) {
      return format(new Date(dateString), 'MMM d')
    },

    async toggleSave(id: any) {
      try {
        const res = await authApiService.fav_add_remove(id)
        Toast.fire({
          icon: "success",
          title: res.message
        });
        await this.fetchFavList()
      } catch (error) {
        console.log(error)
      }
    },

    clearSearch() {
      this.searchQuery = ''
      this.activeFilter = 'all'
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
</style>