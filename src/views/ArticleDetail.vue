<template>
  <div class="min-h-screen bg-background">
    <!-- Article Header -->
    <ArticleHeader :article="article" />
    
    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Article Content -->
        <div class="lg:col-span-2">
          <!-- Article Meta -->
          <ArticleMeta :article="article" />
          
          <!-- Article Body -->
          <ArticleBody :article="article" />
          
          <!-- Article Tags -->
          <ArticleTags :tags="article.tags" />
          
          <!-- Article Actions -->
          <!-- <ArticleActions :article="article" /> -->
          
          <!-- Author Bio -->
          <AuthorBio :articles1="article" />
          
          <!-- Comments Section -->
          <CommentsSection :article="article" :comments="article.comments" :articleId="article.id" />
        </div>
        
        <!-- Sidebar -->
        <div class="space-y-8">
          <!-- Related Articles -->
          <RelatedArticles :articles="relatedArticles" />
          
          <!-- Trending Articles -->
          <!-- <TrendingArticles :articles="trendingArticles" /> -->
          
          <!-- Newsletter Signup -->
          <!-- <NewsletterSignup /> -->
          
          <!-- Advertisement -->
          <!-- <ArticleAd /> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ArticleHeader from '@/components/article/ArticleHeader.vue'
import ArticleMeta from '@/components/article/ArticleMeta.vue'
import ArticleBody from '@/components/article/ArticleBody.vue'
import ArticleTags from '@/components/article/ArticleTags.vue'
import ArticleActions from '@/components/article/ArticleActions.vue'
import AuthorBio from '@/components/article/AuthorBio.vue'
import CommentsSection from '@/components/article/CommentsSection.vue'
import RelatedArticles from '@/components/article/RelatedArticles.vue'
import TrendingArticles from '@/components/article/TrendingArticles.vue'
// import NewsletterSignup from '@/components/article/NewsletterSignup.vue'
import { publicApiService } from '@/services/api'

interface Author {
  id: number
  name: string
  role: string
  avatar: string
  bio: string
  social: {
    twitter: string
    linkedin: string
  }
}

interface Image {
  url: string
  caption: string
  credit: string
}

interface CommentUser {
  name: string
  avatar: string
  role?: string
}

interface Comment {
  id: number
  user: CommentUser
  content: string
  timestamp: string
  likes: number
  replies?: Comment[]
}

interface Article {
  id: number
  title: string
  excerpt: string
  category: string
  subcategory: string
  // author: Author
  publishedDate: string
  updatedDate: string
  readTime: string
  views: number
  likes: number
  // comments: number
  shares: number
  featured: boolean
  trending: boolean
  tags: string[]
  content: string
  images: Image[]
  comments: Comment[]
   author: string,
}

interface RelatedArticle {
  id: number
  title: string
  category: string
  readTime: string
  image: string
  views: string
}

interface TrendingArticle {
  id: number
  title: string
  category: string
  views: string
  trending: boolean
}

export default defineComponent({
  name: 'ArticleDetail',
  
  components: {
    ArticleHeader,
    ArticleMeta,
    ArticleBody,
    ArticleTags,
    ArticleActions,
    AuthorBio,
    CommentsSection,
    RelatedArticles,
    TrendingArticles,
    // NewsletterSignup,
  },
  
  data() {
    return {
      articles1: {} as any,
      articleId: 0,
      article: {} as any,
      relatedArticles: [] as RelatedArticle[],
      trendingArticles: [] as TrendingArticle[],
    }
  },
  
  created() {
    this.articleId = parseInt(this.$route.params.id as string) || 1
    this.initializeData()
  },
  
  mounted() {
    console.log('ArticleDetail component mounted')
    console.log('Article ID:', this.articleId)
    this.fetchArticleFromAPI()
  },
  
  methods: {
    initializeData() {
      // Initialize with mock data
      this.article = {
        // id: this.articleId,
        // title: 'AI Revolution: How Artificial Intelligence is Transforming Healthcare Industry',
        // excerpt: 'From diagnosis to treatment, AI is revolutionizing healthcare with unprecedented accuracy and efficiency.',
        // category: 'Technology',
        // subcategory: 'Artificial Intelligence',
        // author: {
        //   id: 1,
        //   name: 'Dr. Sarah Chen',
        //   role: 'Senior Medical Researcher',
        //   avatar: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d1?w=256&h=256&fit=crop',
        //   bio: 'Dr. Chen has 15 years of experience in medical AI research and has published over 50 papers in peer-reviewed journals.',
        //   social: {
        //     twitter: '@sarahchen',
        //     linkedin: 'sarahchen'
        //   }
        // },
        // publishedDate: '2024-01-15T10:30:00Z',
        // updatedDate: '2024-01-15T14:45:00Z',
        // readTime: '8 min',
        // views: 125430,
        // likes: 8450,
        // comments: 324,
        // shares: 2450,
        // featured: true,
        // trending: true,
        // tags: ['Artificial Intelligence', 'Healthcare', 'Technology', 'Medical Research', 'Innovation'],
        // content: `
        //   <h2>The Dawn of AI in Healthcare</h2>
        //   <p>Artificial Intelligence is no longer just a buzzword in the tech industry—it's actively transforming healthcare delivery, diagnosis, and treatment protocols worldwide.</p>
        // `,
        // images: [
        //   {
        //     url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=800&fit=crop',
        //     caption: 'AI-powered diagnostic tools in action',
        //     credit: 'Getty Images'
        //   }
        // ],
        // @ts-ignore
        comments: [
          {
            id: 1,
            user: {
              name: 'John Smith',
              avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
              role: 'Medical Student'
            },
            content: 'Fascinating read!',
            timestamp: '2024-01-15T11:30:00Z',
            likes: 42,
            replies: []
          }
        ]
      }
      
      this.relatedArticles = [
        {
          id: 2,
          title: 'The Future of Telemedicine in a Post-Pandemic World',
          category: 'Health',
          readTime: '5 min',
          image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=300&h=200&fit=crop',
          views: '42K'
        }
      ]
      
      this.trendingArticles = [
        {
          id: 4,
          title: 'New COVID Variant: What We Know So Far',
          category: 'Health',
          views: '125K',
          trending: true
        }
      ]
    },
    
    async fetchArticleFromAPI() {
      try {
        // API call karo yahan
        const response = await publicApiService.getNewsById(this.articleId)
        this.article = response
      } catch (error) {
        console.error('Error fetching article:', error)
      }
    },
    
    handleLikeArticle() {
      console.log('Article liked:', this.articleId)
      this.article.likes += 1
      // API call to update likes
    },
    
    handleShareArticle(platform: string) {
      console.log(`Sharing article on ${platform}:`, this.articleId)
      this.article.shares += 1
    }
  },
  
  computed: {
    formattedPublishedDate(): string {
      if (!this.article.publishedDate) return ''
      return new Date(this.article.publishedDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    },
    
    estimatedReadTime(): string {
      // Calculate based on content length
      const wordCount = this.article.content?.split(' ').length || 0
      const minutes = Math.ceil(wordCount / 200) // Assuming 200 words per minute
      return `${minutes} min read`
    }
  },
  
  watch: {
    '$route.params.id': {
      handler(newId: string) {
        const newArticleId = parseInt(newId) || 1
        if (newArticleId !== this.articleId) {
          console.log('Route changed, new article ID:', newArticleId)
          this.articleId = newArticleId
          this.fetchArticleFromAPI()
        }
      }
    }
  }
})
</script>