<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Page Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold mb-2">Settings</h1>
          <p class="text-muted-foreground">Manage your account settings and preferences</p>
        </div>
        
        <Tabs v-model="activeTab" class="w-full">
          <TabsList class="grid grid-cols-2 md:grid-cols-4 mb-8">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
          </TabsList>
          
          <!-- Account Settings -->
          <TabsContent value="account" class="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Update your account details</CardDescription>
              </CardHeader>
              <CardContent class="space-y-6">
                <form @submit.prevent="updateAccount" class="space-y-4">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-2">
                      <Label for="firstName">First Name</Label>
                      <Input id="firstName" v-model="account.firstName" />
                    </div>
                    <div class="space-y-2">
                      <Label for="lastName">Last Name</Label>
                      <Input id="lastName" v-model="account.lastName" />
                    </div>
                  </div>
                  
                  <div class="space-y-2">
                    <Label for="email">Email Address</Label>
                    <Input id="email" type="email" v-model="account.email" />
                  </div>
                  
                  <div class="space-y-2">
                    <Label for="username">Username</Label>
                    <Input id="username" v-model="account.username" />
                  </div>
                  
                  <div class="space-y-2">
                    <Label for="bio">Bio</Label>
                    <Textarea id="bio" v-model="account.bio" rows="3" />
                  </div>
                  
                  <Button type="submit" class="w-full md:w-auto">
                    <Save class="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </form>
              </CardContent>
            </Card>
            
            <!-- Connected Accounts -->
            <Card>
              <CardHeader>
                <CardTitle>Connected Accounts</CardTitle>
                <CardDescription>Manage your social media connections</CardDescription>
              </CardHeader>
              <CardContent class="space-y-4">
                <div class="flex items-center justify-between p-4 border rounded-lg">
                  <div class="flex items-center gap-3">
                    <div class="p-2 bg-blue-100 rounded">
                      <Twitter class="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <p class="font-medium">Twitter</p>
                      <p class="text-sm text-muted-foreground">@johndoe</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Disconnect
                  </Button>
                </div>
                
                <div class="flex items-center justify-between p-4 border rounded-lg">
                  <div class="flex items-center gap-3">
                    <div class="p-2 bg-blue-100 rounded">
                      <Facebook class="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p class="font-medium">Facebook</p>
                      <p class="text-sm text-muted-foreground">Not connected</p>
                    </div>
                  </div>
                  <Button size="sm">
                    Connect
                  </Button>
                </div>
                
                <div class="flex items-center justify-between p-4 border rounded-lg">
                  <div class="flex items-center gap-3">
                    <div class="p-2 bg-blue-100 rounded">
                      <Google class="h-5 w-5 text-red-500" />
                    </div>
                    <div>
                      <p class="font-medium">Google</p>
                      <p class="text-sm text-muted-foreground">Connected</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Disconnect
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <!-- Security Settings -->
          <TabsContent value="security" class="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
                <CardDescription>Update your password to keep your account secure</CardDescription>
              </CardHeader>
              <CardContent>
                <form @submit.prevent="updatePassword" class="space-y-4">
                  <div class="space-y-2">
                    <Label for="currentPassword">Current Password</Label>
                    <Input id="currentPassword" type="password" v-model="password.current" />
                  </div>
                  
                  <div class="space-y-2">
                    <Label for="newPassword">New Password</Label>
                    <Input id="newPassword" type="password" v-model="password.new" />
                  </div>
                  
                  <div class="space-y-2">
                    <Label for="confirmPassword">Confirm New Password</Label>
                    <Input id="confirmPassword" type="password" v-model="password.confirm" />
                  </div>
                  
                  <Button type="submit" class="w-full md:w-auto">
                    <Key class="h-4 w-4 mr-2" />
                    Update Password
                  </Button>
                </form>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Two-Factor Authentication</CardTitle>
                <CardDescription>Add an extra layer of security to your account</CardDescription>
              </CardHeader>
              <CardContent class="space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="font-medium">Two-Factor Authentication</p>
                    <p class="text-sm text-muted-foreground">Require a verification code when signing in</p>
                  </div>
                  <Switch v-model="security.twoFactorEnabled" />
                </div>
                
                <div v-if="security.twoFactorEnabled" class="p-4 border rounded-lg bg-muted">
                  <div class="flex items-center justify-between mb-4">
                    <div>
                      <p class="font-medium">Authenticator App</p>
                      <p class="text-sm text-muted-foreground">Use an app like Google Authenticator</p>
                    </div>
                    <Badge>Active</Badge>
                  </div>
                  <p class="text-sm mb-4">Scan this QR code with your authenticator app:</p>
                  <div class="flex items-center gap-4">
                    <div class="w-32 h-32 bg-white flex items-center justify-center rounded">
                      <QrCode class="h-24 w-24" />
                    </div>
                    <div class="space-y-2">
                      <p class="text-sm font-mono">JBSWY3DPEHPK3PXP</p>
                      <Button variant="outline" size="sm">
                        <RefreshCw class="h-4 w-4 mr-2" />
                        Regenerate
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Login History</CardTitle>
                <CardDescription>Recent account activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div class="space-y-3">
                  <div 
                    v-for="session in loginSessions"
                    :key="session.id"
                    class="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div class="flex items-center gap-3">
                      <Monitor class="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p class="font-medium">{{ session.device }}</p>
                        <p class="text-sm text-muted-foreground">{{ session.location }} • {{ session.time }}</p>
                      </div>
                    </div>
                    <Badge :variant="session.current ? 'default' : 'outline'">
                      {{ session.current ? 'Current' : 'Active' }}
                    </Badge>
                  </div>
                </div>
                
                <div class="mt-6">
                  <Button variant="outline" class="w-full">
                    <LogOut class="h-4 w-4 mr-2" />
                    Sign Out All Other Sessions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <!-- Notification Settings -->
          <TabsContent value="notifications" class="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>Choose what emails you want to receive</CardDescription>
              </CardHeader>
              <CardContent class="space-y-4">
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">Newsletter</p>
                      <p class="text-sm text-muted-foreground">Weekly updates and featured content</p>
                    </div>
                    <Switch v-model="notifications.newsletter" />
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">Article Updates</p>
                      <p class="text-sm text-muted-foreground">When articles you follow are updated</p>
                    </div>
                    <Switch v-model="notifications.articleUpdates" />
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">Comments & Replies</p>
                      <p class="text-sm text-muted-foreground">When someone replies to your comments</p>
                    </div>
                    <Switch v-model="notifications.comments" />
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">New Followers</p>
                      <p class="text-sm text-muted-foreground">When someone follows you</p>
                    </div>
                    <Switch v-model="notifications.newFollowers" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Push Notifications</CardTitle>
                <CardDescription>Browser and mobile notifications</CardDescription>
              </CardHeader>
              <CardContent class="space-y-4">
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">Breaking News</p>
                      <p class="text-sm text-muted-foreground">Important breaking news alerts</p>
                    </div>
                    <Switch v-model="notifications.breakingNews" />
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">Trending Articles</p>
                      <p class="text-sm text-muted-foreground">When articles start trending</p>
                    </div>
                    <Switch v-model="notifications.trending" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <!-- Appearance Settings -->
          <TabsContent value="appearance" class="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Theme</CardTitle>
                <CardDescription>Customize the appearance of the application</CardDescription>
              </CardHeader>
              <CardContent>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div 
                    class="border-2 rounded-lg p-4 cursor-pointer transition-all"
                    :class="theme === 'light' ? 'border-primary bg-primary/5' : 'border-transparent'"
                    @click="theme = 'light'"
                  >
                    <div class="h-32 bg-white border rounded mb-3 flex items-center justify-center">
                      <Sun class="h-8 w-8 text-yellow-500" />
                    </div>
                    <p class="font-medium text-center">Light</p>
                  </div>
                  
                  <div 
                    class="border-2 rounded-lg p-4 cursor-pointer transition-all"
                    :class="theme === 'dark' ? 'border-primary bg-primary/5' : 'border-transparent'"
                    @click="theme = 'dark'"
                  >
                    <div class="h-32 bg-gray-900 border rounded mb-3 flex items-center justify-center">
                      <Moon class="h-8 w-8 text-blue-400" />
                    </div>
                    <p class="font-medium text-center">Dark</p>
                  </div>
                  
                  <div 
                    class="border-2 rounded-lg p-4 cursor-pointer transition-all"
                    :class="theme === 'system' ? 'border-primary bg-primary/5' : 'border-transparent'"
                    @click="theme = 'system'"
                  >
                    <div class="h-32 bg-gradient-to-r from-white to-gray-900 border rounded mb-3 flex items-center justify-center">
                      <Monitor class="h-8 w-8 text-gray-500" />
                    </div>
                    <p class="font-medium text-center">System</p>
                  </div>
                </div>
                
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">Font Size</p>
                      <p class="text-sm text-muted-foreground">Adjust the text size</p>
                    </div>
                    <Select v-model="fontSize">
                      <SelectTrigger class="w-[180px]">
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">Compact Mode</p>
                      <p class="text-sm text-muted-foreground">Reduce spacing for more content</p>
                    </div>
                    <Switch v-model="compactMode" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import { useToast } from '@/components/ui/toast'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Save,
  Key,
  RefreshCw,
  LogOut,
  Sun,
  Moon,
  Monitor,
  Twitter,
  Facebook,
//   Google,
  QrCode
} from 'lucide-vue-next'

// const { toast } = useToast()
const activeTab = ref('account')

// Account settings
const account = ref({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  username: 'johndoe',
  bio: 'Technology enthusiast and writer.'
})

// Security settings
const security = ref({
  twoFactorEnabled: true
})

const password = ref({
  current: '',
  new: '',
  confirm: ''
})

// Notification settings
const notifications = ref({
  newsletter: true,
  articleUpdates: true,
  comments: true,
  newFollowers: true,
  breakingNews: true,
  trending: false
})

// Appearance settings
const theme = ref('system')
const fontSize = ref('medium')
const compactMode = ref(false)

// Login sessions
const loginSessions = ref([
  {
    id: 1,
    device: 'Chrome on Windows',
    location: 'New York, USA',
    time: 'Now',
    current: true
  },
  {
    id: 2,
    device: 'Safari on iPhone',
    location: 'New York, USA',
    time: '2 hours ago',
    current: false
  },
  {
    id: 3,
    device: 'Firefox on Mac',
    location: 'London, UK',
    time: '1 week ago',
    current: false
  }
])

const updateAccount = () => {
//   toast({
//     title: 'Account Updated',
//     description: 'Your account information has been saved.',
//   })
}

const updatePassword = () => {
//   toast({
//     title: 'Password Updated',
//     description: 'Your password has been changed successfully.',
//   })
  password.value = { current: '', new: '', confirm: '' }
}
</script>