<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-background py-12 px-4 sm:px-6 lg:px-8">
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
          Create your account
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Or
          <router-link to="/login" class="font-medium text-primary hover:text-primary/80">
            sign in to existing account
          </router-link>
        </p>
      </div>

      <!-- Register Form -->
      <div class="bg-white py-8 px-4 shadow-xl rounded-2xl sm:px-10">
        <form class="space-y-6" @submit.prevent="handleSubmit">
          <!-- Full Name -->
          <div>
            <Label for="name" class="block text-sm font-medium text-gray-700">
              Username
            </Label>
            <div class="mt-1 relative">
              <User class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input id="name" v-model="form.username" type="text" autocomplete="name" required class="pl-10"
                placeholder="John Doe" :class="{ 'border-red-300': errors.username }" @input="clearError('username')" />
            </div>
            <p v-if="errors.username" class="mt-1 text-sm text-red-600">
              {{ errors.username }}
            </p>
          </div>

          <!-- Email -->
          <div>
            <Label for="email" class="block text-sm font-medium text-gray-700">
              Email address
            </Label>
            <div class="mt-1 relative">
              <Mail class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input id="email" v-model="form.email" type="email" autocomplete="email" required class="pl-10"
                placeholder="you@example.com" :class="{ 'border-red-300': errors.email }"
                @input="clearError('email')" />
            </div>
            <p v-if="errors.email" class="mt-1 text-sm text-red-600">
              {{ errors.email }}
            </p>
          </div>

          <!-- Role -->
          <div>
            <Label class="block text-sm font-medium text-gray-700">
              Register as
            </Label>

            <select v-model="form.role"
              class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              required>
              <!-- <option value="#" >Select any Role</option> -->
              <option value="reader">Reader</option>
              <option value="journalist">Journalist</option>
            </select>
          </div>


          <!-- Password -->
          <div>
            <Label for="password" class="block text-sm font-medium text-gray-700">
              Password
            </Label>
            <div class="mt-1 relative">
              <Lock class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input id="password" v-model="form.password" :type="showPassword ? 'text' : 'password'" autocomplete="new-password" required
                class="pl-10 pr-10" placeholder="••••••••" :class="{ 'border-red-300': errors.password }"
                @input="clearError('password'); checkPasswordStrength()" />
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

            <!-- Password Strength Meter -->
            <div v-if="form.password" class="mt-2">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs font-medium">Password strength:</span>
                <span class="text-xs" :class="passwordStrength.color">
                  {{ passwordStrength.text }}
                </span>
              </div>
              <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div class="h-full transition-all duration-300" :class="passwordStrength.color"
                  :style="{ width: passwordStrength.width }"></div>
              </div>
            </div>

            <p v-if="errors.password" class="mt-1 text-sm text-red-600">
              {{ errors.password }}
            </p>

            <!-- Password Requirements -->
            <div class="mt-2 space-y-1">
              <p class="text-xs text-gray-500">Password must contain:</p>
              <ul class="text-xs text-gray-500 space-y-1">
                <li class="flex items-center">
                  <CheckCircle class="h-3 w-3 mr-1" :class="hasMinLength ? 'text-green-500' : 'text-gray-300'" />
                  At least 6 characters
                </li>
                <li class="flex items-center">
                  <CheckCircle class="h-3 w-3 mr-1" :class="hasUpperCase ? 'text-green-500' : 'text-gray-300'" />
                  One uppercase letter
                </li>
                <li class="flex items-center">
                  <CheckCircle class="h-3 w-3 mr-1" :class="hasLowerCase ? 'text-green-500' : 'text-gray-300'" />
                  One lowercase letter
                </li>
                <li class="flex items-center">
                  <CheckCircle class="h-3 w-3 mr-1" :class="hasNumber ? 'text-green-500' : 'text-gray-300'" />
                  One number
                </li>
              </ul>
            </div>
          </div>

          <!-- Confirm Password -->
          <div>
            <Label for="confirm_password" class="block text-sm font-medium text-gray-700">
              Confirm password
            </Label>
            <div class="mt-1 relative">
              <Lock class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input id="confirm_password" v-model="form.confirm_password" :type="showConfirmPassword ? 'text' : 'password'" autocomplete="new-password"
                required class="pl-10 pr-10" placeholder="••••••••" :class="{ 'border-red-300': errors.confirm_password }"
                @input="clearError('confirm_password')" />
              <!-- Show/Hide Confirm Password Button -->
              <button
                type="button"
                class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                <Eye v-if="showConfirmPassword" class="h-5 w-5" />
                <EyeOff v-else class="h-5 w-5" />
              </button>
            </div>
            <p v-if="errors.confirm_password" class="mt-1 text-sm text-red-600">
              {{ errors.confirm_password }}
            </p>
          </div>

          <!-- Terms Agreement -->
          <div class="flex items-start">
            <Checkbox id="terms" v-model="form.agreeToTerms" class="mt-1" />
            <div class="ml-2">
              <Label for="terms" class="text-sm text-gray-900">
                I agree to the
                <router-link to="/terms" class="font-medium text-primary hover:text-primary/80">
                  Terms of Service
                </router-link>
                and
                <router-link to="/privacy" class="font-medium text-primary hover:text-primary/80">
                  Privacy Policy
                </router-link>
              </Label>
              <p v-if="errors.agreeToTerms" class="mt-1 text-sm text-red-600">
                {{ errors.agreeToTerms }}
              </p>
            </div>
          </div>

          <!-- Newsletter Opt-in -->
          <div class="flex items-center">
            <Checkbox id="newsletter" v-model="form.subscribeNewsletter" />
            <Label for="newsletter" class="ml-2 block text-sm text-gray-900">
              Subscribe to our newsletter for updates
            </Label>
          </div>

          <!-- Error Message -->
          <div v-if="store.error" class="rounded-md bg-red-50 p-4">
            <div class="flex">
              <AlertCircle class="h-5 w-5 text-red-400" />
              <div class="ml-3">
                <h3 class="text-sm font-medium text-red-800">
                  Registration failed
                </h3>
                <div class="mt-2 text-sm text-red-700">
                  {{ store.error }}
                </div>
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div>
            <Button type="submit" class="w-full" :disabled="store.isLoading">
              <Loader2 v-if="store.isLoading" class="h-4 w-4 mr-2 animate-spin" />
              <UserPlus v-else class="h-4 w-4 mr-2" />
              {{ store.isLoading ? 'Creating account...' : 'Create account' }}
            </Button>
          </div>
        </form>
      </div>

      <!-- Footer Links -->
      <div class="text-center text-sm text-gray-600">
        <p>
          Already have an account?
          <router-link to="/login" class="font-medium text-primary hover:text-primary/80">
            Sign in
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Newspaper,
  User,
  Mail,
  Lock,
  UserPlus,
  AlertCircle,
  CheckCircle,
  Loader2,
  Eye,
  EyeOff
} from 'lucide-vue-next'

const router = useRouter()
const store = useAuthStore()
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Form state
const form = reactive({
  username: '',
  email: '',
  password: '',
  confirm_password: '',
  role: 'reader' as 'reader' | 'journalist',
  agreeToTerms: false,
  subscribeNewsletter: true
})

// Validation errors
const errors = reactive({
  username: '',
  email: '',
  password: '',
  confirm_password: '',
  role: '',
  agreeToTerms: ''
})

// Password strength
const passwordStrength = reactive({
  score: 0,
  text: 'Weak',
  color: 'bg-red-500',
  width: '0%'
})

// Password requirements
const hasMinLength = computed(() => form.password.length >= 6)
const hasUpperCase = computed(() => /[A-Z]/.test(form.password))
const hasLowerCase = computed(() => /[a-z]/.test(form.password))
const hasNumber = computed(() => /[0-9]/.test(form.password))

// Check password strength
const checkPasswordStrength = () => {
  let score = 0

  if (hasMinLength.value) score += 1
  if (hasUpperCase.value) score += 1
  if (hasLowerCase.value) score += 1
  if (hasNumber.value) score += 1
  if (form.password.length >= 12) score += 1
  if (/[^A-Za-z0-9]/.test(form.password)) score += 1

  passwordStrength.score = score

  if (score <= 2) {
    passwordStrength.text = 'Weak'
    passwordStrength.color = 'bg-red-500'
    passwordStrength.width = '33%'
  } else if (score <= 4) {
    passwordStrength.text = 'Fair'
    passwordStrength.color = 'bg-yellow-500'
    passwordStrength.width = '66%'
  } else {
    passwordStrength.text = 'Strong'
    passwordStrength.color = 'bg-green-500'
    passwordStrength.width = '100%'
  }
}

// Form validation
const validateForm = () => {
  let isValid = true

  // Clear previous errors
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })

  // Name validation
  if (!form.username.trim()) {
    errors.username = 'username is required'
    isValid = false
  } else if (form.username.trim().length < 2) {
    errors.username = 'username must be at least 3 characters'
    isValid = false
  }

  // Email validation
  if (!form.email) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address'
    isValid = false
  }

  // Password validation
  if (!form.password) {
    errors.password = 'Password is required'
    isValid = false
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    isValid = false
  } else if (!hasUpperCase.value || !hasLowerCase.value || !hasNumber.value) {
    errors.password = 'Password must include uppercase, lowercase, and numbers'
    isValid = false
  }

  // Confirm password validation
  if (!form.confirm_password) {
    errors.confirm_password = 'Please confirm your password'
    isValid = false
  } else if (form.password !== form.confirm_password) {
    errors.confirm_password = 'Passwords do not match'
    isValid = false
  }

  // Terms agreement validation
  if (!form.agreeToTerms) {
    errors.agreeToTerms = 'You must agree to the terms and conditions'
    isValid = false
  }

  return isValid
}

// Clear single error
const clearError = (field: keyof typeof errors) => {
  errors[field] = ''
}

// Handle form submission
const handleSubmit = async () => {
  if (!validateForm()) return

  const result = await store.register({
    username: form.username,
    email: form.email,
    password: form.password,
    confirm_password: form.confirm_password,
    role: form.role as 'journalist' | 'reader',
  })

  if (result.success) {
    router.push('/login')
  }
}

// Clear store error when component unmounts
onUnmounted(() => {
  store.clearError()
})
</script>