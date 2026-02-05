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
                  <AvatarImage
                    :src="userDatas?.profile_image || 'https://i.dawn.com/thumbnail/2026/01/697e144d4901f.jpg'" />
                  <AvatarFallback>{{ userInitials }}</AvatarFallback>
                </Avatar>
                <Button size="icon"
                  class="absolute bottom-0 right-0 h-10 w-10 rounded-full bg-white text-primary hover:bg-gray-100">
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
                        : userDatas?.username || 'User'
                      }}
                    </h1>
                    <p class="text-white/80">{{ userDatas?.email || 'No email' }}</p>
                    <p class="text-white/80 mt-2">{{ userDatas?.bio || 'No bio available' }}</p>

                    <!-- Role Badge -->
                    <Badge v-if="userDatas?.role" class="mt-2 bg-white text-primary">
                      {{ userDatas.role.toUpperCase() }}
                    </Badge>
                  </div>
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
        <div class="max-w-7xl mx-auto">
          <Tabs v-model="activeTab" class="w-full">
            <TabsList class="grid grid-cols-4 mb-8">
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
              <TabsTrigger value="users">User List</TabsTrigger>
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
                        <FileText v-if="activity.type === 'published'" class="h-5 w-5 text-primary" />
                        <MessageSquare v-else-if="activity.type === 'commented'" class="h-5 w-5 text-primary" />
                        <Bookmark v-else-if="activity.type === 'saved'" class="h-5 w-5 text-primary" />
                        <Heart v-else-if="activity.type === 'liked'" class="h-5 w-5 text-primary" />
                        <FileText v-else class="h-5 w-5 text-primary" />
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
                            <p class="text-sm text-muted-foreground">{{ comment.user }}</p>
                            <p class="font-medium">On: {{ comment.post_title }}</p>
                            <p class="text-sm text-muted-foreground">{{ comment.created_at }}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" @click="deleteComment(comment.id)">
                          <Trash2 class="h-4 w-4" />
                        </Button>
                      </div>
                      <p class="text-muted-foreground">{{ comment.comment }}</p>
                      <div class="flex items-center gap-4 mt-3">
                        <Button variant="outline" size="sm" class="h-8">
                          <ThumbsUpIcon class="h-4 w-4 mr-1" />
                          {{ comment.likes }}
                        </Button>
                        <Button variant="outline" size="sm" class="h-8">
                          <ThumbsDownIcon class="h-4 w-4 mr-1" />
                          {{ comment.dislikes }}
                        </Button>
                        <!--                         
                        <Button variant="ghost" size="sm" class="h-8">
                          <Reply class="h-4 w-4 mr-1" />
                          Reply
                        </Button> -->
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

            <!-- User List Tab -->
            <TabsContent value="users">
              <Card>
                <CardHeader class="pb-3">
                  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <CardTitle class="text-2xl">User Management</CardTitle>
                      <CardDescription>
                        Manage all registered users in the system
                      </CardDescription>
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                      <!-- Search Input -->
                      <div class="relative flex-1 min-w-[200px]">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Search class="h-4 w-4 text-gray-400" />
                        </div>
                        <Input v-model="searchQuery" placeholder="Search users..." class="pl-10 w-full" />
                      </div>
                      <!-- Role Filter -->
                      <Select v-model="selectedRole" @change="applyFilters">
                        <SelectTrigger class="w-40">
                          <SelectValue placeholder="Filter by Role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Roles</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="journalist">Journalist</SelectItem>
                          <SelectItem value="reader">Reader</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <!-- Users Loading State -->
                  <div v-if="loadingUsers" class="text-center py-12">
                    <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p class="mt-4 text-gray-600">Loading users...</p>
                  </div>

                  <!-- Users Error State -->
                  <div v-else-if="usersError" class="text-center py-12 bg-red-50 rounded-lg">
                    <AlertCircle class="mx-auto h-12 w-12 text-red-400" />
                    <h3 class="mt-2 text-sm font-medium text-red-800">Error loading users</h3>
                    <p class="mt-1 text-sm text-red-600">{{ usersError }}</p>
                    <Button @click="CurentUser" variant="outline" class="mt-4">
                      Try Again
                    </Button>
                  </div>

                  <!-- Users Table -->
                  <div v-else class="rounded-md border overflow-hidden">
                    <div class="overflow-x-auto">
                      <table class="w-full">
                        <thead>
                          <tr class="bg-gray-50 border-b">
                            <th class="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                              <div class="flex items-center space-x-1">
                                <span>User</span>
                                <button @click="sortBy('username')">
                                  <ChevronsUpDown class="h-4 w-4" />
                                </button>
                              </div>
                            </th>
                            <th class="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                              Email
                            </th>
                            <th class="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                              Gender
                            </th>
                            <th class="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                              City
                            </th>
                            <th class="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                              Role
                            </th>
                            <th class="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
                          <tr v-for="user in paginatedUsers" :key="user.id"
                            class="hover:bg-gray-50 transition-colors duration-150">
                            <!-- User Info -->
                            <td class="py-4 px-4">
                              <div class="flex items-center space-x-3">
                                <div class="relative">
                                  <Avatar class="h-10 w-10 border-2 border-white">
                                    <AvatarImage :src="getUserAvatar(user)" />
                                    <AvatarFallback>{{ user.username?.charAt(0)?.toUpperCase() || 'U' }}
                                    </AvatarFallback>
                                  </Avatar>
                                </div>
                                <div>
                                  <p class="font-medium text-gray-900">
                                    {{ user.username || 'User' }}
                                  </p>
                                  <p class="text-xs text-gray-500">
                                    {{ user.username || '' }} {{ user.first_name || '' }}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <!-- Email -->
                            <td class="py-4 px-4">
                              <div class="flex items-center">
                                <Mail class="h-4 w-4 text-gray-400 mr-2" />
                                <a :href="`mailto:${user.email}`"
                                  class="text-blue-600 hover:text-blue-800 hover:underline truncate max-w-[200px]"
                                  :title="user.email">
                                  {{ user.email || 'No email' }}
                                </a>
                              </div>
                            </td>

                            <!-- Gender -->
                            <td class="py-4 px-4">
                              <Badge :variant="user.gender === 'Male' ? 'default' : 'secondary'" class="capitalize">
                                {{ user.gender || 'Not specified' }}
                              </Badge>
                            </td>

                            <!-- City -->
                            <td class="py-4 px-4">
                              <div class="flex items-center">
                                <MapPin class="h-4 w-4 text-gray-400 mr-2" />
                                <span>{{ user.city || 'Unknown' }}</span>
                              </div>
                            </td>

                            <!-- Role -->
                            <td class="py-4 px-4">
                              <Badge :class="getRoleBadgeClass(user.role)">
                                {{ user.role || 'User' }}
                              </Badge>
                            </td>

                            <!-- Status -->
                            <td class="py-4 px-4">
                              <div class="flex items-center">
                                <div :class="['h-2 w-2 rounded-full mr-2',
                                  user.is_active ? 'bg-green-500' : 'bg-gray-400']" />
                                <span class="text-sm font-medium">
                                  {{ user.is_active ? 'Active' : 'Inactive' }}
                                </span>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <!-- Empty State -->
                    <div v-if="filteredUsers.length === 0" class="text-center py-12">
                      <Users class="mx-auto h-12 w-12 text-gray-400" />
                      <h3 class="mt-2 text-sm font-medium text-gray-900">No users found</h3>
                      <p class="mt-1 text-sm text-gray-500">
                        {{ searchQuery || selectedRole !== 'all' ? 'Try changing your filters' : 'No users registered yet' }}
                      </p>
                    </div>
                  </div>

                  <!-- Pagination -->
                  <div v-if="filteredUsers.length > 0"
                    class="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div class="text-sm text-gray-700">
                      Showing
                      <span class="font-medium">{{ startIndex + 1 }}</span> to
                      <span class="font-medium">{{ endIndex }}</span> of
                      <span class="font-medium">{{ filteredUsers.length }}</span> users
                    </div>
                    <div class="flex items-center space-x-2">
                      <Button variant="outline" size="sm" @click="prevPage" :disabled="currentUsersPage === 1">
                        Previous
                      </Button>
                      <div class="flex items-center space-x-1">
                        <Button v-for="page in visibleUsersPages" :key="page" variant="outline" size="sm"
                          @click="goToUsersPage(page)"
                          :class="currentUsersPage === page ? 'bg-blue-50 border-blue-500 text-blue-600' : ''">
                          {{ page }}
                        </Button>
                      </div>
                      <Button variant="outline" size="sm" @click="nextPage"
                        :disabled="currentUsersPage === totalUsersPages">
                        Next
                      </Button>
                    </div>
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
import { useAuthStore } from '@/stores/auth'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Camera,
  ThumbsUp,
  Trash2,
  Reply,
  Save,
  FileText,
  MessageSquare,
  Bookmark,
  Heart,
  Search,
  Mail,
  MapPin,
  ChevronsUpDown,
  AlertCircle,
  Users,
  ThumbsUpIcon,
  ThumbsDownIcon
} from 'lucide-vue-next'
import Toast from '@/components/Toast'
import { authApiService } from '@/services/api'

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

interface SystemUser {
  id: number
  username: string
  email: string
  role?: string
  gender?: string
  city?: string
  first_name?: string
  last_name?: string
  profile_image?: string
  avatar?: string
  is_active?: boolean
  date_joined?: string
  created_at?: string
}

interface Comment {
  id: number
  user: string
  comment: string
  time: string
  created_at: number
  dislikes: number
  likes: number
  post_title: string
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
    CardDescription,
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
    Switch,
    Input,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    ThumbsUpIcon,
    ThumbsDownIcon,
    FileText,
    MessageSquare,
    Bookmark,
    Heart
  },

  data() {
    return {
      loading: true,
      loadingUsers: false,
      error: '',
      usersError: '',
      activeTab: 'activity',
      userDatas: null as UserData2 | null,
      systemUsers: [] as SystemUser[],

      // Mock data for UI (used if API fails or returns partial data)
      user: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
        initials: 'JD',
        bio: 'Technology enthusiast and writer with 5+ years of experience.'
      },

      userStats: {
        articles: 24,
        comments: 156,
        followers: 1245,
        following: 234
      },

      activities: [] as Activity[],

      userComments: {} as Comment[],

      preferences: {
        emailNotifications: true,
        pushNotifications: false,
        newsletter: true,
        publicProfile: true,
        showActivity: true
      } as Preferences,

      // User List Filters
      searchQuery: '',
      selectedRole: 'all',
      sortUsersField: 'username',
      sortUsersDirection: 'asc' as 'asc' | 'desc',

      // User List Pagination
      currentUsersPage: 1,
      usersPageSize: 10,
      visibleUsersPageCount: 5
    }
  },

  computed: {
    userInitials(): string {
      if (this.userDatas?.username) {
        return this.userDatas.username.charAt(0).toUpperCase()
      }
      return 'U'
    },

    // Filter users based on search and role
    filteredUsers(): SystemUser[] {
      let filtered = [...this.systemUsers]

      // Search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(user =>
          user.username?.toLowerCase().includes(query) ||
          user.email?.toLowerCase().includes(query) ||
          user.city?.toLowerCase().includes(query) ||
          user.first_name?.toLowerCase().includes(query) ||
          user.last_name?.toLowerCase().includes(query) ||
          user.role?.toLowerCase().includes(query)
        )
      }

      // Role filter
      if (this.selectedRole !== 'all') {
        filtered = filtered.filter(user =>
          user.role?.toLowerCase() === this.selectedRole.toLowerCase()
        )
      }

      // Sorting
      filtered.sort((a, b) => {
        let aValue = a[this.sortUsersField as keyof SystemUser]
        let bValue = b[this.sortUsersField as keyof SystemUser]

        // Handle undefined values
        aValue = aValue || ''
        bValue = bValue || ''

        if (this.sortUsersDirection === 'asc') {
          return String(aValue).localeCompare(String(bValue))
        } else {
          return String(bValue).localeCompare(String(aValue))
        }
      })

      return filtered
    },

    // Paginated users
    paginatedUsers(): SystemUser[] {
      const start = (this.currentUsersPage - 1) * this.usersPageSize
      const end = start + this.usersPageSize
      return this.filteredUsers.slice(start, end)
    },

    // Pagination calculations
    totalUsersPages(): number {
      return Math.ceil(this.filteredUsers.length / this.usersPageSize)
    },

    startIndex(): number {
      return (this.currentUsersPage - 1) * this.usersPageSize
    },

    endIndex(): number {
      return Math.min(this.startIndex + this.usersPageSize, this.filteredUsers.length)
    },

    visibleUsersPages(): number[] {
      const pages: number[] = []
      const halfVisible = Math.floor(this.visibleUsersPageCount / 2)

      let startPage = Math.max(1, this.currentUsersPage - halfVisible)
      let endPage = Math.min(this.totalUsersPages, startPage + this.visibleUsersPageCount - 1)

      if (endPage - startPage + 1 < this.visibleUsersPageCount) {
        startPage = Math.max(1, endPage - this.visibleUsersPageCount + 1)
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }

      return pages
    }
  },

  watch: {
    searchQuery() {
      this.currentUsersPage = 1
    },

    selectedRole() {
      this.currentUsersPage = 1
    },

    activeTab(newTab) {
      if (newTab === 'users' && this.systemUsers.length === 0) {
        this.CurentUser()
      }
    }
  },

  async mounted() {
    await this.fetchUserData()
    await this.commentsList()
    await this.activityList()
  },

  methods: {
    async fetchUserData() {
      this.loading = true
      this.error = ''

      try {
        const authStore = useAuthStore()

        if (!authStore.isAuthenticated) {
          console.log("Not authenticated")
          return
        }
        // Call the fetchCurrentUser API from auth store
        const result = await authStore.fetchCurrentUser()
        this.userDatas = result.user as UserData2

      } catch (err: any) {
        this.error = err.message || 'An error occurred while loading user data'
        console.error('Error in fetchUserData:', err)
      } finally {
        this.loading = false
      }
    },

    async CurentUser() {
      this.loadingUsers = true
      this.usersError = ''

      try {
        const res = await authApiService.getCurrentUser()
        // Handle different API response structures
        // @ts-ignore
        const usersData = res.results || res || []
        // Convert to SystemUser array with proper typing
        this.systemUsers = usersData.map((user: any) => ({
          id: user.id || 0,
          username: user.username || 'Unknown',
          email: user.email || '',
          role: user.role || 'reader',
          gender: user.gender || null,
          city: user.city || null,
          first_name: user.first_name || '',
          last_name: user.last_name || '',
          profile_image: user.profile_image || user.avatar || null,
          is_active: user.is_active !== undefined ? user.is_active : true,
          date_joined: user.date_joined || user.created_at || null
        }))

      } catch (err: any) {
        console.error('Error fetching users:', err)
        this.usersError = err.message || 'Failed to load users'

      } finally {
        this.loadingUsers = false
      }
    },

    // Get user avatar/image
    getUserAvatar(user: SystemUser): string {
      return user.profile_image ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&background=random&color=fff&bold=true`
    },

    // Get role badge class
    getRoleBadgeClass(role: string | undefined): string {
      const roleClassMap: Record<string, string> = {
        'admin': 'bg-red-100 text-red-800 hover:bg-red-100',
        'journalist': 'bg-blue-100 text-blue-800 hover:bg-blue-100',
        'reader': 'bg-gray-100 text-gray-800 hover:bg-gray-100'
      }

      return roleClassMap[role?.toLowerCase() || ''] || 'bg-gray-100 text-gray-800'
    },

    // Sort users
    sortBy(field: string) {
      if (this.sortUsersField === field) {
        this.sortUsersDirection = this.sortUsersDirection === 'asc' ? 'desc' : 'asc'
      } else {
        this.sortUsersField = field
        this.sortUsersDirection = 'asc'
      }
    },

    // Apply filters
    applyFilters() {
      this.currentUsersPage = 1
    },

    // Pagination methods for users
    prevPage() {
      if (this.currentUsersPage > 1) {
        this.currentUsersPage--
        this.scrollToTop()
      }
    },

    nextPage() {
      if (this.currentUsersPage < this.totalUsersPages) {
        this.currentUsersPage++
        this.scrollToTop()
      }
    },

    goToUsersPage(page: number) {
      if (page >= 1 && page <= this.totalUsersPages) {
        this.currentUsersPage = page
        this.scrollToTop()
      }
    },

    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },

    deleteComment(commentId: number) {
      if (confirm('Are you sure you want to delete this comment?')) {
        console.log('Delete comment:', commentId)
        // Implement delete comment logic
        // this.userComments = this.userComments.filter(comment => comment.id !== commentId)
      }
    },

    async commentsList() {
      try {
        const response = await authApiService.dashboard_comments()
        this.userComments = response.results
      } catch (error) {
        console.warn(error)
      }
    },

    async activityList() {
      try {
        const response = await authApiService.dashboard_activity()
        this.activities = response
      } catch (error) {
        console.warn(error)
      }
    },

    async savePreferences() {
      console.log('Saving preferences:', this.preferences)
      try {
        await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
        console.log('Preferences saved successfully')
        Toast.fire({
          icon: "success",
          title: 'Preferences saved successfully'
        });
      } catch (error) {
        console.error('Error saving preferences:', error)
        Toast.fire({
          icon: "error",
          title: 'Failed to save preferences'
        });
      }
    }
  }
})
</script>