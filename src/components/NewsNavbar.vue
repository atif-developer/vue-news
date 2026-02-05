<template>
  <nav class="bg-white shadow-lg border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <!-- Logo and Main Navigation -->
        <div class="flex items-center">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center">
            <router-link to="/" class="flex items-center">
              <svg class="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <span class="ml-2 text-xl font-bold text-yellow-600">NewsPortal</span>
            </router-link>
          </div>

          <!-- Navigation Links with Categories -->
          <div class="hidden sm:ml-8 sm:flex sm:space-x-4">
            <router-link to="/"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              Home
            </router-link>

            <!-- Categories Dropdown -->
            <div class="relative group">
              <button
                class="flex items-center text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                Categories
                <svg class="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <!-- Dropdown Menu -->
              <div
                class="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div class="py-1">
                  <router-link v-for="category in categories" :key="category.id" :to="`/category/${category.name}`"
                    class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 border-b border-gray-100 last:border-b-0"
                    @click="closeMobileMenu">
                    <span class="flex-1">{{ category.name }}</span>
                    <span class="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">{{ category.news_count || 0
                      }}</span>
                  </router-link>

                  <!-- View All Categories -->
                  <router-link to="/categories"
                    class="flex items-center px-4 py-3 text-sm font-medium text-blue-600 hover:bg-blue-50 border-t border-gray-100"
                    @click="closeMobileMenu">
                    <span>View All Categories</span>
                    <svg class="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </router-link>
                </div>
              </div>
            </div>

            <!-- Static Links (Optional) -->
            <router-link to="/trending"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              Trending
            </router-link>
            <router-link to="/latest"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              Latest
            </router-link>
          </div>
        </div>

        <!-- Right side items (same as before) -->
        <div class="flex items-center space-x-4">
          <!-- Search -->
          <div class="relative hidden md:block">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input type="search"
              class="block w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Search news..." />
          </div>

          <!-- Mobile menu button -->
          <button @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="sm:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
            <span class="sr-only">Open main menu</span>
            <svg class="block h-6 w-6" :class="isMobileMenuOpen ? 'hidden' : 'block'" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg class="hidden h-6 w-6" :class="isMobileMenuOpen ? 'block' : 'hidden'" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Profile Dropdown (same as before) -->

          <!-- ... existing profile dropdown code ... -->
          <!-- Profile Dropdown -->
          <div v-if="isLoggedIn" class="relative ml-3">
            <div>
              <button @click="isProfileOpen = !isProfileOpen" @blur="onBlur"
                class="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                id="user-menu-button">
                <span class="sr-only">Open user menu</span>
                <img
                  class="h-8 w-8 rounded-full object-cover border-2 border-gray-200 hover:border-blue-500 transition-colors duration-200"
                  :src="user?.profile_image" alt="User avatar" />
              </button>
            </div>

            <!-- Dropdown Menu -->
            <transition enter-active-class="transition ease-out duration-100"
              enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100"
              leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100"
              leave-to-class="transform opacity-0 scale-95">
              <div v-show="isProfileOpen"
                class="origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                role="menu" aria-orientation="vertical" aria-labelledby="user-menu-button" tabindex="-1">
                <!-- User Info -->
                <div class="px-4 py-3 border-b border-gray-100">
                  <p class="text-sm font-medium text-gray-900 truncate">{{ user?.username }}</p>
                  <p class="text-xs text-gray-500 truncate">{{ user?.email }}</p>
                </div>

                <!-- Dropdown Items -->
                <router-link to="/dashboard"
                  class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-150"
                  role="menuitem" @click="isProfileOpen = false">
                  <svg class="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Dashboard
                </router-link>
                <router-link to="/profile"
                  class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-150"
                  role="menuitem" @click="isProfileOpen = false">
                  <svg class="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Your Profile
                </router-link>

                <router-link to="/settings"
                  class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-150"
                  role="menuitem" @click="isProfileOpen = false">
                  <svg class="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Settings
                </router-link>

                <router-link to="/saved"
                  class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-150"
                  role="menuitem" @click="isProfileOpen = false">
                  <svg class="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  Saved Articles
                </router-link>

                <div class="border-t border-gray-100"></div>

                <!-- Logout Button -->
                <button @click="handleLogout"
                  class="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150"
                  role="menuitem">
                  <svg class="h-5 w-5 text-red-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign out
                </button>
              </div>
            </transition>
          </div>
          <div v-else>
            <router-link to="/login"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition">
              Login
            </router-link>
          </div>


        </div>
      </div>
    </div>

    <!-- Mobile menu with Categories -->
    <div v-show="isMobileMenuOpen" class="sm:hidden border-t border-gray-200 bg-white">
      <div class="pt-2 pb-3 space-y-1">
        <router-link to="/"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium"
          @click="closeMobileMenu" active-class="text-blue-600 bg-blue-50">
          Home
        </router-link>

        <!-- Categories in Mobile Menu -->
        <div class="border-t border-gray-200 pt-2">
          <div class="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Categories
          </div>
          <router-link v-for="category in categories" :key="category.id" :to="`/category/${category.name}`"
            class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-6 py-2 rounded-md text-base font-medium"
            @click="closeMobileMenu">
            <div class="flex justify-between items-center">
              <span>{{ category.name }}</span>
              <span class="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">{{ category.news_count || 0 }}</span>
            </div>
          </router-link>

          <router-link to="/categories"
            class="text-blue-600 hover:bg-blue-50 block px-6 py-3 text-base font-medium border-t border-gray-200"
            @click="closeMobileMenu">
            View All Categories
          </router-link>
        </div>

        <!-- Other Links -->
        <router-link to="/trending"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium border-t border-gray-200"
          @click="closeMobileMenu" active-class="text-blue-600 bg-blue-50">
          Trending
        </router-link>
        <router-link to="/latest"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium"
          @click="closeMobileMenu" active-class="text-blue-600 bg-blue-50">
          Latest
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script lang="ts">
import { publicApiService } from '@/services/api';
import { useAuthStore } from '@/stores/auth';

interface Category {
  id: number
  name: string
  slug?: string
  news_count?: number
  description?: string
}

interface User {
  id: number
  username: string
  email: string
  profile_image?: string
  role: string
}

export default {
  name: 'NewsNavbar',
  data() {
    return {
      isProfileOpen: false,
      isMobileMenuOpen: false,
      authStore: useAuthStore(),
      categories: [] as Category[],
      loading: false
    }
  },
  computed: {
    isLoggedIn() {
      return this.authStore.isAuthenticated
    },
    // user() {
    //   return this.authStore.currentUser || {}
    // }
    user(): User | null { // Return User ya null
      const currentUser = this.authStore.currentUser

      // Check if user exists and has required properties
      if (currentUser && typeof currentUser === 'object') {
        return {
          id: currentUser.id || 0,
          username: currentUser.username || '',
          email: currentUser.email || '',
          // @ts-ignore
          profile_image: currentUser.profile_image||
            'https://i.dawn.com/thumbnail/2026/01/697e144d4901f.jpg',
          role: currentUser.role || 'reader'
        }
      }

      return null
    }
  },
  methods: {
    handleLogout() {
      this.isProfileOpen = false;
      const authStore = useAuthStore()
      authStore.logout()
    },
    onBlur(event: any) {
      if (!this.$el.contains(event.relatedTarget)) {
        this.isProfileOpen = false;
      }
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
    },
    async fetchCategories() {
      this.loading = true
      try {
        const res = await publicApiService.getCategories()
        this.categories = res.results || []
      } catch (error) {
        console.error('Error loading categories:', error)
        this.categories = []
      } finally {
        this.loading = false
      }
    }
  },
  mounted() {
    this.fetchCategories()

    // Close dropdown when clicking outside
    document.addEventListener('click', (event) => {
      if (!this.$el.contains(event.target)) {
        this.isProfileOpen = false;
      }
    });

    // Close dropdown on escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        this.isProfileOpen = false;
      }
    });
  }
}
</script>

<style scoped>
.group:hover .group-hover\:visible {
  visibility: visible;
}

.group:hover .group-hover\:opacity-100 {
  opacity: 1;
}
</style>