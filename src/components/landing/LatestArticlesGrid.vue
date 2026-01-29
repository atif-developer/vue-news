<template>
  <div class="mb-12">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">Latest News</h2>
      <Button variant="outline" size="sm">
        View All
        <ArrowRight class="ml-2 h-4 w-4" />
      </Button>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ArticleCard
        v-for="article in latestNews"
        :key="article.id"
        :article="article"
        variant="default"
      />
    </div>
  </div>
</template>

<script>
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-vue-next'
import ArticleCard from './ArticleCard.vue'
import { publicApiService } from '@/services/api'

export default {
  name: 'LatestNews',
  
  components: {
    Button,
    ArrowRight,
    ArticleCard
  },
  
  data() {
    return {
      latestNews: {},
      latestArticles: [
        {
          id: 1,
          title: 'Global Climate Summit Reaches Historic Agreement',
          excerpt: 'World leaders unite on ambitious climate targets with new funding commitments.',
          category: 'Environment',
          author: 'Climate Desk',
          date: '2024-01-15',
          readTime: '4 min',
          image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400&h-300&fit=crop',
          views: '42K',
          comments: 124
        },
        {
          id: 2,
          title: 'Tech Stock Rally Continues Amid AI Boom',
          excerpt: 'Major tech companies see record gains following AI product announcements.',
          category: 'Business',
          author: 'Finance Desk',
          date: '2024-01-15',
          readTime: '3 min',
          image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h-300&fit=crop',
          views: '38K',
          comments: 89
        },
        {
          id: 3,
          title: 'New Healthcare Bill Passes Senate Vote',
          excerpt: 'Comprehensive healthcare reform moves forward with bipartisan support.',
          category: 'Politics',
          author: 'Politics Desk',
          date: '2024-01-15',
          readTime: '5 min',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
          views: '31K',
          comments: 156
        },
        {
          id: 4,
          title: 'Sports: Championship Game Sets Viewership Records',
          excerpt: 'Millions tune in for thrilling finale of national tournament.',
          category: 'Sports',
          author: 'Sports Desk',
          date: '2024-01-14',
          readTime: '2 min',
          image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop',
          views: '58K',
          comments: 234
        },
        {
          id: 5,
          title: 'Breakthrough in Quantum Computing Announced',
          excerpt: 'Researchers achieve quantum supremacy with new processor design.',
          category: 'Science',
          author: 'Science Desk',
          date: '2024-01-14',
          readTime: '6 min',
          image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=300&fit=crop',
          views: '27K',
          comments: 76
        },
        {
          id: 6,
          title: 'Travel Industry Sees Post-Pandemic Boom',
          excerpt: 'International travel rebounds with record bookings for 2024.',
          category: 'Travel',
          author: 'Lifestyle Desk',
          date: '2024-01-14',
          readTime: '3 min',
          image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
          views: '24K',
          comments: 45
        }
      ]
    }
  },
  
  methods: {
    async fetchNews() {
      try {
        console.log('Fetching news from API...')
        
        // API se data fetch karo
        const response = await publicApiService.newsListing()
        
        // API response ko console mein print karo
        
        this.latestNews = response.results
        console.log('News API Response:', this.latestNews)
        
        // Agar API se articles aaye hain to unhe dekho
        // if (response && response.articles) {
        //   console.log('Articles from API:', response.articles)
        //   console.log('Total articles:', response.articles.length)
          
        //   // Pehle 6 articles ke data ko check karo
        //   if (response.articles.length > 0) {
        //     const firstArticle = response.articles[0]
        //     console.log('First article details:', {
        //       id: firstArticle.id,
        //       title: firstArticle.title,
        //       excerpt: firstArticle.excerpt || firstArticle.description,
        //       category: firstArticle.category || firstArticle.section,
        //       author: firstArticle.author || firstArticle.source,
        //       date: firstArticle.date || firstArticle.publishedAt,
        //       image: firstArticle.image || firstArticle.urlToImage
        //     })
        //   }
        // } else {
        //   console.log('API response structure:', response)
        // }
        
      } catch (error) {
        console.error('Error fetching news:', error)
        console.error('Error details:', {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status
        })
      }
    }
  },
  
  mounted() {
    // Component load hone par API call karo
    console.log('LatestNews component mounted')
    this.fetchNews()
  },
  
  // Ya phir created hook mein bhi kar sakte hain
  created() {
    console.log('LatestNews component created')
    // this.fetchNews() // Agar mounted mein nahi karna hai to yahan use karo
  }
}
</script>