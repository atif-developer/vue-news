<template>
  <div class="min-h-screen bg-background">
    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center h-screen">
      <div class="text-center">
        <p class="text-gray-500">Loading profile...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex items-center justify-center h-screen">
      <div class="text-center">
        <p class="text-red-500 mb-4">{{ error }}</p>
        <Button @click="fetchUserData">
          Retry
        </Button>
      </div>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Profile Header -->
      <div class="bg-gradient-to-r from-primary to-primary/90 text-white">
        <div class="container mx-auto px-4 py-12">
          <div class="max-w-4xl mx-auto">
            <div class="flex flex-col md:flex-row items-center md:items-start gap-8">
              <!-- Avatar -->
              <div class="relative">
                <Avatar class="h-32 w-32 border-4 border-white">
                  <AvatarImage :src="apiUserData?.profile_image || user.avatar" />
                  <AvatarFallback>{{ user.initials }}</AvatarFallback>
                </Avatar>
                <Button size="icon"
                  class="absolute bottom-0 right-0 h-10 w-10 rounded-full bg-white text-primary hover:bg-gray-100"
                  @click="editAvatar">
                  <Camera class="h-4 w-4" />
                </Button>
              </div>

              <!-- User Info -->
              <div class="flex-1 text-center md:text-left">
                <div class="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h1 class="text-3xl font-bold mb-2">
                      {{ userDatas?.first_name || userDatas?.last_name
                        ? `${userDatas.first_name || ''} ${userDatas.last_name || ''}`.trim()
                        : userDatas?.username || userDatas?.username
                      }}
                    </h1>
                    <p class="text-white/80">{{ userDatas?.email || userDatas?.email }}</p>
                    <p class="text-white/80 mt-2">bio</p>

                    <!-- Role Badge -->
                    <Badge v-if="userDatas?.role" class="mt-2 bg-white text-primary">
                      {{ userDatas.role.toUpperCase() }}
                    </Badge>
                  </div>
                  <Button variant="outline" class="border-white text-white hover:bg-white/10 mt-4 md:mt-0"
                    @click="editProfile">
                    <Edit class="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>

                <!-- User Stats -->
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div class="text-center">
                    <div class="text-2xl font-bold">{{ userStats.articles }}</div>
                    <div class="text-sm opacity-80">Articles</div>
                  </div>
                  <div class="text-center">
                    <div class="text-2xl font-bold">{{ userStats.comments }}</div>
                    <div class="text-sm opacity-80">Comments</div>
                  </div>
                  <div class="text-center">
                    <div class="text-2xl font-bold">{{ userStats.followers }}</div>
                    <div class="text-sm opacity-80">Followers</div>
                  </div>
                  <div class="text-center">
                    <div class="text-2xl font-bold">{{ userStats.following }}</div>
                    <div class="text-sm opacity-80">Following</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="container mx-auto px-4 py-8">
        <div class="max-w-4xl mx-auto">
          <Tabs v-model="activeTab" class="w-full">
            <TabsList class="grid grid-cols-4 mb-8">
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="articles">My Articles</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
            </TabsList>

            <!-- Activity Tab -->
            <TabsContent value="activity" class="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div class="space-y-4">
                    <div v-for="activity in activities" :key="activity.id"
                      class="flex items-start gap-4 p-4 border rounded-lg">
                      <div class="p-2 rounded-full bg-primary/10">
                        <component :is="activity.icon" class="h-5 w-5 text-primary" />
                      </div>
                      <div class="flex-1">
                        <p class="font-medium">{{ activity.description }}</p>
                        <p class="text-sm text-muted-foreground">{{ activity.time }}</p>
                      </div>
                      <Badge :variant="activity.type === 'published' ? 'default' : 'outline'">
                        {{ activity.type }}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <!-- Articles Tab -->
            <TabsContent value="articles" class="space-y-6">
              <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold">My Articles</h2>
                <Button @click="createArticle">
                  <Plus class="h-4 w-4 mr-2" />
                  Write New Article
                </Button>
              </div>

              <div class="grid gap-6">
                <div v-for="article in userArticles" :key="article.id"
                  class="border rounded-lg p-6 hover:bg-accent/50 transition-colors">
                  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div class="flex-1">
                      <div class="flex items-center gap-3 mb-2">
                        <Badge :variant="article.status === 'published' ? 'default' : 'outline'">
                          {{ article.status }}
                        </Badge>
                        <span class="text-sm text-muted-foreground">{{ article.date }}</span>
                      </div>
                      <h3 class="text-lg font-bold mb-2">{{ article.title }}</h3>
                      <p class="text-muted-foreground mb-4">{{ article.excerpt }}</p>
                      <div class="flex items-center gap-4 text-sm">
                        <div class="flex items-center">
                          <Eye class="h-4 w-4 mr-1" />
                          {{ article.views }}
                        </div>
                        <div class="flex items-center">
                          <MessageCircle class="h-4 w-4 mr-1" />
                          {{ article.comments }}
                        </div>
                        <div class="flex items-center">
                          <ThumbsUp class="h-4 w-4 mr-1" />
                          {{ article.likes }}
                        </div>
                      </div>
                    </div>
                    <div class="flex gap-2">
                      <Button variant="outline" size="sm" @click="editArticle(article.id)">
                        <Edit class="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" @click="viewStats(article.id)">
                        <BarChart3 class="h-4 w-4 mr-2" />
                        Stats
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <!-- Comments Tab -->
            <TabsContent value="comments">
              <Card>
                <CardHeader>
                  <CardTitle>My Comments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div class="space-y-4">
                    <div v-for="comment in userComments" :key="comment.id" class="border rounded-lg p-4">
                      <div class="flex items-center justify-between mb-3">
                        <div class="flex items-center gap-3">
                          <Avatar class="h-8 w-8">
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <div>
                            <p class="font-medium">On: {{ comment.articleTitle }}</p>
                            <p class="text-sm text-muted-foreground">{{ comment.time }}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" @click="deleteComment(comment.id)">
                          <Trash2 class="h-4 w-4" />
                        </Button>
                      </div>
                      <p class="text-muted-foreground">{{ comment.content }}</p>
                      <div class="flex items-center gap-4 mt-3">
                        <Button variant="ghost" size="sm" class="h-8">
                          <ThumbsUp class="h-4 w-4 mr-1" />
                          {{ comment.likes }}
                        </Button>
                        <Button variant="ghost" size="sm" class="h-8">
                          <Reply class="h-4 w-4 mr-1" />
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <!-- Preferences Tab -->
            <TabsContent value="preferences">
              <Card>
                <CardHeader>
                  <CardTitle>Account Preferences</CardTitle>
                </CardHeader>
                <CardContent class="space-y-6">
                  <!-- Notification Preferences -->
                  <div class="space-y-4">
                    <h3 class="text-lg font-bold">Notifications</h3>
                    <div class="space-y-3">
                      <div class="flex items-center justify-between">
                        <div>
                          <p class="font-medium">Email Notifications</p>
                          <p class="text-sm text-muted-foreground">Receive updates via email</p>
                        </div>
                        <Switch v-model="preferences.emailNotifications" />
                      </div>
                      <div class="flex items-center justify-between">
                        <div>
                          <p class="font-medium">Push Notifications</p>
                          <p class="text-sm text-muted-foreground">Receive browser notifications</p>
                        </div>
                        <Switch v-model="preferences.pushNotifications" />
                      </div>
                      <div class="flex items-center justify-between">
                        <div>
                          <p class="font-medium">Newsletter</p>
                          <p class="text-sm text-muted-foreground">Weekly newsletter</p>
                        </div>
                        <Switch v-model="preferences.newsletter" />
                      </div>
                    </div>
                  </div>

                  <!-- Privacy Settings -->
                  <Separator />
                  <div class="space-y-4">
                    <h3 class="text-lg font-bold">Privacy</h3>
                    <div class="space-y-3">
                      <div class="flex items-center justify-between">
                        <div>
                          <p class="font-medium">Public Profile</p>
                          <p class="text-sm text-muted-foreground">Allow others to see your profile</p>
                        </div>
                        <Switch v-model="preferences.publicProfile" />
                      </div>
                      <div class="flex items-center justify-between">
                        <div>
                          <p class="font-medium">Show Activity</p>
                          <p class="text-sm text-muted-foreground">Show your activity to others</p>
                        </div>
                        <Switch v-model="preferences.showActivity" />
                      </div>
                    </div>
                  </div>

                  <!-- Save Button -->
                  <div class="pt-6 border-t">
                    <Button class="w-full" @click="savePreferences">
                      <Save class="h-4 w-4 mr-2" />
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import {
  Camera,
  Edit,
  Plus,
  Eye,
  MessageCircle,
  ThumbsUp,
  BarChart3,
  Trash2,
  Reply,
  Save,
  FileText,
  MessageSquare,
  Bookmark,
  Heart
} from 'lucide-vue-next'

interface UserData {
  id: number
  username: string
  first_name: string
  last_name: string
  email: string
  phone: string | null
  profile_image: string | null
  gender: string | null
  date_of_birth: string | null
  role: string
  address: string | null
  city: string | null
  bio?: string
}

interface UserData2 {
  id: number
  username: string
  first_name: string
  last_name: string
  email: string
  phone: string | null
  profile_image: string | null
  gender: string | null
  date_of_birth: string | null
  role: string
  address: string | null
  city: string | null
  bio?: string
}

interface Activity {
  id: number
  type: string
  description: string
  time: string
  icon: any
}

interface Article {
  id: number
  title: string
  excerpt: string
  status: string
  date: string
  views: string
  comments: number
  likes: number
}

interface Comment {
  id: number
  articleTitle: string
  content: string
  time: string
  likes: number
}

interface Preferences {
  emailNotifications: boolean
  pushNotifications: boolean
  newsletter: boolean
  publicProfile: boolean
  showActivity: boolean
}

export default defineComponent({
  name: 'ProfilePage',

  components: {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    Button,
    Avatar,
    AvatarFallback,
    AvatarImage,
    Badge,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
    Separator,
    Switch
  },

  data() {
    return {
      loading: true,
      error: '',
      activeTab: 'activity',
      userDatas: null as UserData2 | null,

      // Mock data for UI (used if API fails or returns partial data)
      user: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
        initials: 'JD',
        bio: 'Technology enthusiast and writer with 5+ years of experience.'
      },

      // Data from API
      apiUserData: null as UserData | null,

      userStats: {
        articles: 24,
        comments: 156,
        followers: 1245,
        following: 234
      },

      activities: [
        {
          id: 1,
          type: 'published',
          description: 'Published "AI Revolution in Healthcare"',
          time: '2 hours ago',
          icon: FileText
        },
        {
          id: 2,
          type: 'commented',
          description: 'Commented on "Climate Change Solutions"',
          time: '1 day ago',
          icon: MessageSquare
        },
        {
          id: 3,
          type: 'saved',
          description: 'Saved "Future of Remote Work"',
          time: '2 days ago',
          icon: Bookmark
        },
        {
          id: 4,
          type: 'liked',
          description: 'Liked "Space Exploration Updates"',
          time: '3 days ago',
          icon: Heart
        }
      ] as Activity[],

      userArticles: [
        {
          id: 1,
          title: 'AI Revolution in Healthcare',
          excerpt: 'How artificial intelligence is transforming medical diagnosis and treatment.',
          status: 'published',
          date: 'Jan 15, 2024',
          views: '12.4K',
          comments: 124,
          likes: 845
        },
        {
          id: 2,
          title: 'The Future of Web Development',
          excerpt: 'Exploring new trends and technologies in web development for 2024.',
          status: 'draft',
          date: 'Jan 14, 2024',
          views: '0',
          comments: 0,
          likes: 0
        }
      ] as Article[],

      userComments: [
        {
          id: 1,
          articleTitle: 'Climate Change Solutions',
          content: 'Great article! The section on renewable energy was particularly insightful.',
          time: '1 day ago',
          likes: 12
        },
        {
          id: 2,
          articleTitle: 'Space Exploration Updates',
          content: 'Looking forward to the Mars mission updates mentioned here.',
          time: '3 days ago',
          likes: 8
        }
      ] as Comment[],

      preferences: {
        emailNotifications: true,
        pushNotifications: false,
        newsletter: true,
        publicProfile: true,
        showActivity: true
      } as Preferences
    }
  },

  computed: {
    userInitials(): string {
      if (this.apiUserData?.username) {
        return this.apiUserData.username.charAt(0).toUpperCase()
      }
      return this.user.initials
    }
  },

  async mounted() {
    await this.fetchUserData()
  },

  methods: {
    async fetchUserData() {
      this.loading = true
      this.error = ''

      try {
        const authStore = useAuthStore()

        // Check if user is authenticated
        // if (!authStore.isAuthenticated) {
        //   // const router = useRouter()
        //   // router.push('/login')
        //   console.log('check')
        //   return
        // }
        if (!authStore.isAuthenticated) {
          console.log("Not authenticated")
          return
        }

        console.log('Fetching current user data...')

        // Call the fetchCurrentUser API from auth store
        const result = await authStore.fetchCurrentUser()
        // console.log('data',result)
        // @ts-ignore
        this.userDatas = result.user
        // console.log('userData',result)
        // if (result.success && result.user) {
        //   this.apiUserData = result.user as UserData
        //   console.log('User data loaded successfully:', this.apiUserData)

        //   // You can fetch additional data here if needed
        //   // await this.fetchUserStats()
        //   // await this.fetchUserActivities()
        //   // await this.fetchUserArticles()
        // } else {
        //   this.error = result.error || 'Failed to load user data'
        //   console.error('Failed to fetch user data:', result.error)
        // }
      } catch (err: any) {
        this.error = err.message || 'An error occurred while loading user data'
        console.error('Error in fetchUserData:', err)
      } finally {
        this.loading = false
      }
    },

    editAvatar() {
      console.log('Edit avatar clicked')
      // Implement avatar upload logic
      // toast({
      //   title: 'Upload New Avatar',
      //   description: 'Feature coming soon!',
      // })
    },

    editProfile() {
      // const router = useRouter()
      // router.push('/profile/edit')
    },

    createArticle() {
      // const router = useRouter()
      // router.push('/articles/create')
    },

    editArticle(articleId: number) {
      console.log('Edit article:', articleId)
      // Implement article edit logic
      // const router = useRouter()
      // router.push(`/articles/edit/${articleId}`)
    },

    viewStats(articleId: number) {
      console.log('View stats for article:', articleId)
      // Implement view stats logic
    },

    deleteComment(commentId: number) {
      if (confirm('Are you sure you want to delete this comment?')) {
        console.log('Delete comment:', commentId)
        // Implement delete comment logic
        // this.userComments = this.userComments.filter(comment => comment.id !== commentId)
      }
    },

    async savePreferences() {
      console.log('Saving preferences:', this.preferences)
      // Implement save preferences logic
      try {
        // Call API to save preferences
        // await api.savePreferences(this.preferences)
        await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call

        console.log('Preferences saved successfully')
        // toast({
        //   title: 'Success',
        //   description: 'Preferences saved successfully',
        // })
      } catch (error) {
        console.error('Error saving preferences:', error)
        // toast({
        //   title: 'Error',
        //   description: 'Failed to save preferences',
        // })
      }
    },

    // Additional API calls if needed
    async fetchUserStats() {
      try {
        // Call your API to get user stats
        // const stats = await api.getUserStats(this.apiUserData?.id)
        // this.userStats = stats
      } catch (error) {
        console.error('Error fetching user stats:', error)
      }
    },

    async fetchUserActivities() {
      try {
        // Call your API to get user activities
        // const activities = await api.getUserActivities(this.apiUserData?.id)
        // this.activities = activities
      } catch (error) {
        console.error('Error fetching user activities:', error)
      }
    },

    async fetchUserArticles() {
      try {
        // Call your API to get user articles
        // const articles = await api.getUserArticles(this.apiUserData?.id)
        // this.userArticles = articles
      } catch (error) {
        console.error('Error fetching user articles:', error)
      }
    }
  }
})
</script>