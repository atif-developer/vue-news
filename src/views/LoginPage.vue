<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-background py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Logo & Header -->
      <div class="text-center">
        <router-link to="/" class="inline-flex items-center justify-center">
          <div class="h-12 w-12 rounded-lg bg-primary flex items-center justify-center mr-3">
            <Newspaper class="h-7 w-7 text-white" />
          </div>
          <span class="text-2xl font-bold text-gray-900">NewsPortal</span>
        </router-link>
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">
          Sign in to your account
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Or 
          <router-link to="/signup" class="font-medium text-primary hover:text-primary/80">
            create a new account
          </router-link>
        </p>
      </div>

      <!-- Login Form -->
      <div class="bg-white py-8 px-4 shadow-xl rounded-2xl sm:px-10">
        <form class="space-y-6" @submit.prevent="handleSubmit">
          <!-- Username Field -->
          <div>
            <Label for="username" class="block text-sm font-medium text-gray-700">
              Username
            </Label>
            <div class="mt-1 relative">
              <User class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="username"
                v-model="form.username"
                type="text"
                autocomplete="username"
                required
                class="pl-10"
                placeholder="Enter your username"
                :class="{ 'border-red-300': errors.username }"
                @input="clearError('username')"
              />
            </div>
            <p v-if="errors.username" class="mt-1 text-sm text-red-600">
              {{ errors.username }}
            </p>
          </div>

          <!-- Password Field with Show/Hide -->
          <div>
            <div class="flex items-center justify-between">
              <Label for="password" class="block text-sm font-medium text-gray-700">
                Password
              </Label>
              <router-link to="/forgot-password" class="text-sm font-medium text-primary hover:text-primary/80">
                Forgot password?
              </router-link>
            </div>
            <div class="mt-1 relative">
              <Lock class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                required
                class="pl-10 pr-10"
                placeholder="••••••••"
                :class="{ 'border-red-300': errors.password }"
                @input="clearError('password')"
              />
              <!-- Show/Hide Password Button -->
              <button
                type="button"
                class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                @click="showPassword = !showPassword"
              >
                <Eye v-if="showPassword" class="h-5 w-5" />
                <EyeOff v-else class="h-5 w-5" />
              </button>
            </div>
            <p v-if="errors.password" class="mt-1 text-sm text-red-600">
              {{ errors.password }}
            </p>
          </div>

          <!-- Remember Me -->
          <div class="flex items-center">
            <Checkbox
              id="remember-me"
              v-model="form.rememberMe"
            />
            <Label for="remember-me" class="ml-2 block text-sm text-gray-900">
              Remember me
            </Label>
          </div>

          <!-- Error Message -->
          <div v-if="store.error" class="rounded-md bg-red-50 p-4">
            <div class="flex">
              <AlertCircle class="h-5 w-5 text-red-400" />
              <div class="ml-3">
                <h3 class="text-sm font-medium text-red-800">
                  Authentication failed
                </h3>
                <div class="mt-2 text-sm text-red-700">
                  {{ store.error }}
                </div>
              </div>
            </div>
          </div>

          <!-- Demo Credentials -->
          <div class="rounded-md bg-blue-50 p-4">
            <div class="flex">
              <Info class="h-5 w-5 text-blue-400" />
              <div class="ml-3">
                <h3 class="text-sm font-medium text-blue-800">
                  Demo Credentials
                </h3>
                <div class="mt-2 text-sm text-blue-700 space-y-1">
                  <p>Username: journalist2</p>
                  <p>Password: 12345678</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div>
            <Button
              type="submit"
              class="w-full"
              :disabled="store.isLoading"
            >
              <Loader2 v-if="store.isLoading" class="h-4 w-4 mr-2 animate-spin" />
              <LogIn v-else class="h-4 w-4 mr-2" />
              {{ store.isLoading ? 'Signing in...' : 'Sign in' }}
            </Button>
          </div>

          <!-- Social Login -->
          <div class="mt-6">
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-300"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div class="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" type="button" @click="socialLogin('google')">
                <svg class="h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </Button>
              <Button variant="outline" type="button" @click="socialLogin('github')">
                <Github class="h-5 w-5 mr-2" />
                GitHub
              </Button>
            </div>
          </div>
        </form>
      </div>

      <!-- Footer Links -->
      <div class="text-center text-sm text-gray-600">
        <p>
          By signing in, you agree to our
          <router-link to="/terms" class="font-medium text-primary hover:text-primary/80">
            Terms of Service
          </router-link>
          and
          <router-link to="/privacy" class="font-medium text-primary hover:text-primary/80">
            Privacy Policy
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Newspaper,
  User,
  Lock,
  LogIn,
  AlertCircle,
  Info,
  Loader2,
  Github,
  Eye,
  EyeOff
} from 'lucide-vue-next'

const router = useRouter()
const store = useAuthStore()
const showPassword = ref(false)
type UserRole = 'admin' | 'journalist' | 'reader'
interface User {
  id: number
  username: string
  email: string
  role: UserRole
  // ... other properties
}
// Form state
const form = reactive({
  username: 'journalist2', // Default username for demo
  password: '12345678',
  rememberMe: false
})

// Validation errors
const errors = reactive({
  username: '',
  password: ''
})

// Form validation
const validateForm = () => {
  let isValid = true
  
  // Clear previous errors
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
  
  // Username validation
  if (!form.username.trim()) {
    errors.username = 'Username is required'
    isValid = false
  } else if (form.username.trim().length < 3) {
    errors.username = 'Username must be at least 3 characters'
    isValid = false
  }
  
  // Password validation
  if (!form.password) {
    errors.password = 'Password is required'
    isValid = false
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    isValid = false
  }
  
  return isValid
}

// Clear single error
const clearError = (field: keyof typeof errors) => {
  errors[field] = ''
}

// Handle form submission
// const handleSubmit = async () => {
//   if (!validateForm()) return
  
//   const result = await store.login(form.username.trim(), form.password)
//   if (result.success) {
//     router.push('/dashboard')
//   }
// }
const handleSubmit = async () => {
  if (!validateForm()) return
  
  const result = await store.login(form.username.trim(), form.password)
  
  if (result.success) {
    // Cast to UserRole type
    const userRole = store.user?.role as UserRole | undefined
    
    // Safe comparison
    if (userRole && (userRole === 'admin' || userRole === 'journalist')) {
      router.push('/dashboard')
    } else if (userRole === 'reader') {
      router.push('/')
    } else {
      router.push('/')
    }
  }
}

// Social login
const socialLogin = (provider: string) => {
  alert(`Social login with ${provider} coming soon!`)
}

// Clear store error when component unmounts
onUnmounted(() => {
  store.clearError()
})
</script>