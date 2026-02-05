<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 text-primary">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
        </svg>
        Related Articles
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div class="space-y-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="article in articles" :key="article.id" class="group cursor-pointer">
          <div class="flex gap-3">
            <div class="flex-shrink-0">
              <img 
                :src="article.image" 
                :alt="article.title"
                class="w-16 h-16 rounded object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div class="flex-1 min-w-0">
              <Badge variant="outline" class="mb-1">{{ article.category }}</Badge>
              <h4 class="font-medium text-sm mb-1 group-hover:text-primary line-clamp-2">
                {{ article.title }}
              </h4>
              <div class="flex items-center text-xs text-muted-foreground">
                <Clock class="h-3 w-3 mr-1" />
                {{ article.readTime }}
                <span class="mx-2">•</span>
                <Eye class="h-3 w-3 mr-1" />
                {{ article.views }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
    <CardFooter>
      <Button variant="outline" class="w-full">
        View More Related
        <ArrowRight class="ml-2 h-4 w-4" />
      </Button>
    </CardFooter>
  </Card>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Eye, ArrowRight } from 'lucide-vue-next'

interface Article {
  id: number
  image: string
  category: string
  title: string
  readTime: string
  views: string
  date?: string
  excerpt?: string
  author?: string
  content?: string
}

export default defineComponent({
  name: 'RelatedArticles',
  
  components: {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
    Button,
    Badge,
    Clock,
    Eye,
    ArrowRight
  },
  
  data() {
    // All images use the same URL from your code
    const heroImage = 'https://i.dawn.com/primary/2026/01/301209174f5d1c9.webp'
    
    return {
      articles: [
        {
          id: 1,
          image: heroImage,
          category: "Technology",
          title: "AI Revolution: How Machine Learning is Reshaping Every Industry",
          excerpt: "From healthcare to finance, artificial intelligence is transforming the way businesses operate and deliver value to customers.",
          author: "Sarah Chen",
          date: "Jan 20, 2026",
          readTime: "6 min read",
          views: "12.5K",
          content: `The artificial intelligence revolution is no longer a distant future prediction...`
        },
        {
          id: 2,
          image: heroImage,
          category: "Business",
          title: "Global Markets Rally as Economic Outlook Brightens",
          excerpt: "Investors show renewed confidence as key indicators point to sustained growth across major economies.",
          author: "Michael Roberts",
          date: "Jan 20, 2026",
          readTime: "4 min read",
          views: "8.2K",
          content: `Global stock markets surged to new highs this week...`
        },
        {
          id: 3,
          image: heroImage,
          category: "Science",
          title: "Breakthrough Discovery Could Change Cancer Treatment Forever",
          excerpt: "Researchers announce promising results from groundbreaking immunotherapy trials.",
          author: "Dr. Emily Watson",
          date: "Jan 19, 2026",
          readTime: "5 min read",
          views: "15.3K",
          content: `In what experts are calling a potential game-changer for cancer treatment...`
        },
        {
          id: 4,
          image: heroImage,
          category: "Sports",
          title: "Championship Finals Set After Thrilling Semifinal Matchups",
          excerpt: "Dramatic last-minute victories set the stage for what promises to be an unforgettable finale.",
          author: "James Mitchell",
          date: "Jan 19, 2026",
          readTime: "3 min read",
          views: "6.7K",
          content: `In a weekend of heart-stopping action...`
        },
        {
          id: 5,
          image: heroImage,
          category: "Culture",
          title: "Contemporary Art Exhibition Breaks Attendance Records",
          excerpt: "The landmark show brings together works from emerging artists around the world.",
          author: "Lisa Park",
          date: "Jan 18, 2026",
          readTime: "4 min read",
          views: "9.1K",
          content: `The Metropolitan Museum's groundbreaking exhibition...`
        },
        {
          id: 6,
          image: heroImage,
          category: "World",
          title: "Global Summit Reaches Historic Agreement on Climate Action",
          excerpt: "World leaders unite to set ambitious targets for carbon reduction, marking a pivotal moment in the fight against climate change.",
          author: "Jonathan Mills",
          date: "Jan 20, 2026",
          readTime: "8 min read",
          views: "18.4K",
          content: `In a landmark moment for international climate diplomacy...`
        }
      ] as Article[]
    }
  },
  
  computed: {
    // Agar aapko related articles filter karna hai current article se
    // To yeh computed property use kar sakte hain
    relatedArticles(): Article[] {
      // Agar current article ID hai toh filter kar sakte hain
      // return this.articles.filter(article => article.id !== currentArticleId)
      
      // Abhi sabhi articles return kar rahe hain
      return this.articles
    }
  },
  
  methods: {
    // Agar koi extra method chahiye
    handleArticleClick(article: Article) {
      console.log('Article clicked:', article)
      // Aap yahan navigation ya koi action add kar sakte hain
    },
    
    handleViewMore() {
      console.log('View more clicked')
      // Load more articles logic
    }
  },
  
  mounted() {
    console.log('RelatedArticles component loaded with', this.articles.length, 'articles')
  }
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.group:hover .group-hover\:scale-105 {
  transform: scale(1.05);
}

.group:hover .group-hover\:text-primary {
  color: var(--primary);
}
</style>