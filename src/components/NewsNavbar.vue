<template>
  <nav class="bg-white shadow-lg border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <!-- Logo and Main Navigation -->
        <div class="flex items-center">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center">
            <router-link to="/" class="flex items-center">
              <!-- <svg class="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg> -->
              <span class="ml-2 text-xl font-bold text-yellow-600">NewsPortal</span>
            </router-link>
          </div>

          <!-- Navigation Links -->
          <div class="hidden sm:ml-8 sm:flex sm:space-x-4">
            <router-link to="/"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              Home
            </router-link>
            <router-link to="/world"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              World
            </router-link>
            <router-link to="/politics"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              Politics
            </router-link>
            <router-link to="/business"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              Business
            </router-link>
            <router-link to="/technology"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              Technology
            </router-link>
            <router-link to="/sports"
              class="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-600 bg-blue-50">
              Sports
            </router-link>
          </div>
        </div>

        <!-- Right side items -->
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

          <!-- Profile Dropdown -->
          <div v-if="isLoggedIn" class="relative ml-3">
            <div>
              <button @click="isProfileOpen = !isProfileOpen" @blur="onBlur"
                class="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                id="user-menu-button">
                <span class="sr-only">Open user menu</span>
                <img
                  class="h-8 w-8 rounded-full object-cover border-2 border-gray-200 hover:border-blue-500 transition-colors duration-200"
                  :src="user.profile_image" alt="User avatar" />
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
                  <p class="text-sm font-medium text-gray-900 truncate">{{ user.username }}</p>
                  <p class="text-xs text-gray-500 truncate">{{ user.email }}</p>
                </div>

                <!-- Dropdown Items -->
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

    <!-- Mobile menu -->
    <div v-show="isMobileMenuOpen" class="sm:hidden border-t border-gray-200 bg-white">
      <div class="pt-2 pb-3 space-y-1">
        <router-link to="/"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium"
          @click="isMobileMenuOpen = false" active-class="text-blue-600 bg-blue-50">
          Home
        </router-link>
        <router-link to="/world"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium"
          @click="isMobileMenuOpen = false" active-class="text-blue-600 bg-blue-50">
          World
        </router-link>
        <router-link to="/politics"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium"
          @click="isMobileMenuOpen = false" active-class="text-blue-600 bg-blue-50">
          Politics
        </router-link>
        <router-link to="/business"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium"
          @click="isMobileMenuOpen = false" active-class="text-blue-600 bg-blue-50">
          Business
        </router-link>
        <router-link to="/technology"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium"
          @click="isMobileMenuOpen = false" active-class="text-blue-600 bg-blue-50">
          Technology
        </router-link>
        <router-link to="/sports"
          class="text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium"
          @click="isMobileMenuOpen = false" active-class="text-blue-600 bg-blue-50">
          Sports
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { useAuthStore } from '@/stores/auth';
export default {
  name: 'NewsNavbar',
  props: {
    // user: {
    //   type: Object,
    //   required: true,
    //   default: () => ({
    //     name: '',
    //     email: '',
    //     avatar: ''
    //   })
    // }
  },
  data() {
    return {
      isProfileOpen: false,
      isMobileMenuOpen: false,
      authStore: useAuthStore(),
    }
  },
  computed: {
    isLoggedIn() {
      return this.authStore.isAuthenticated
    },
    user() {
      return this.authStore.currentUser || {}
    }
  },
  methods: {
    handleLogout() {
      this.isProfileOpen = false;
      // this.$emit('logout');
      const authStore = useAuthStore()
      authStore.logout()
    },
    onBlur(event) {
      // Close dropdown when clicking outside
      if (!this.$el.contains(event.relatedTarget)) {
        this.isProfileOpen = false;
      }
    }
  },
  mounted() {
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
/* .router-link-active {
  @apply text-blue-600 bg-blue-50;
} */
</style>