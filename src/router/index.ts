// export default router
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import HomePage from '@/views/HomePage.vue'
import CategoryPage from '@/views/CategoryPage.vue'
// import ArticleDetail from '@/views/ArticleDetail.vue'
import SavedArticles from '@/views/SavedArticles.vue'
import SettingsPage from '@/views/SettingsPage.vue'
import ProfilePage from '@/views/ProfilePage.vue'
import LoginPage from '@/views/LoginPage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import NewsDashboard from '@/components/NewsDashboard.vue'
import NotFound from '@/views/NotFound.vue'
import Detail from '@/views/Detail.vue'
import CategoriesPage from '@/views/CategoriesPage.vue'
import Articles from '@/views/Articles.vue'

// Import dashboard components for different roles
// import AdminDashboard from '@/views/admin/Dashboard.vue'
// import JournalistDashboard from '@/views/journalist/Dashboard.vue'

const routes = [
  // Public routes
  { 
    path: '/', 
    component: HomePage,
    meta: { title: 'Home' }
  },
  { 
    path: '/category/:name', 
    component: CategoryPage,
    meta: { title: 'Category' }
  },
  {
    path: '/categories',
    name: 'Categories',
    component: CategoriesPage
  },
  { 
    path: '/Detail/:id', 
    component: Detail,
    meta: { title: 'Article Detail' }
  },
  { 
    path: '/articles', 
    component: Articles,
    meta: { title: 'Articles' }
  },
  
  // Auth routes (guests only)
  { 
    path: '/login', 
    component: LoginPage, 
    meta: { 
      requiresGuest: true,
      title: 'Login'
    } 
  },
  { 
    path: '/signup', 
    component: RegisterPage, 
    meta: { 
      requiresGuest: true,
      title: 'Register'
    } 
  },
  
  // Protected routes (authenticated users only)
  { 
    path: '/profile', 
    component: ProfilePage, 
    meta: { 
      requiresAuth: true,
      allowedRoles: ['admin', 'journalist', 'reader'],
      title: 'Profile'
    } 
  },
  { 
    path: '/settings', 
    component: SettingsPage, 
    meta: { 
      requiresAuth: true,
      allowedRoles: ['admin', 'journalist', 'reader'],
      title: 'Settings'
    } 
  },
  { 
    path: '/saved', 
    component: SavedArticles, 
    meta: { 
      requiresAuth: true,
      allowedRoles: ['admin', 'journalist', 'reader'],
      title: 'Saved Articles'
    } 
  },
  
  // Role-specific dashboard routes
  { 
    path: '/dashboard', 
    component: NewsDashboard, 
    meta: { 
      requiresAuth: true,
      allowedRoles: ['admin', 'journalist'], // Reader ko access nahi
      title: 'Dashboard'
    } 
  },
  // { 
  //   path: '/admin/dashboard', 
  //   component: AdminDashboard, 
  //   meta: { 
  //     requiresAuth: true,
  //     allowedRoles: ['admin'],
  //     title: 'Admin Dashboard'
  //   } 
  // },
  // { 
  //   path: '/journalist/dashboard', 
  //   component: JournalistDashboard, 
  //   meta: { 
  //     requiresAuth: true,
  //     allowedRoles: ['journalist', 'admin'], // Admin bhi dekh sakta hai
  //     title: 'Journalist Dashboard'
  //   } 
  // },
  
  // 404 - Last route
  { 
    path: '/:pathMatch(.*)*', 
    component: NotFound,
    meta: { title: 'Page Not Found' }
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 🔐 Global Navigation Guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Set page title
  document.title = to.meta.title ? `${to.meta.title} - News App` : 'News App'
  
  // Check if route requires authentication
  if (to.meta.requiresAuth) {
    // User not authenticated
    if (!authStore.isAuthenticated) {
      // Redirect to login with return URL
      return next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
    }
    
    // User authenticated, check role permissions
    if (to.meta.allowedRoles) {
      const userRole = authStore.user?.role // Assuming authStore.user has role property
      
      // If user role is not in allowed roles
      // @ts-ignore
      if (!userRole || !to.meta.allowedRoles.includes(userRole)) {
        
        // Special handling for readers trying to access dashboard
        if (userRole === 'reader' && (to.path.includes('/dashboard'))) {
          // Redirect readers to home page
          return next('/')
        }
        
        // Redirect other unauthorized roles
        // Show appropriate message based on role
        if (userRole === 'reader') {
          // For readers, show message they need to upgrade
          console.log('Readers cannot access dashboard. Redirecting to home.')
          return next('/')
        } else {
          // For other unauthorized roles (e.g., journalist trying to access admin-only)
          console.log('Access denied. Insufficient permissions.')
          return next(from.path || '/')
        }
      }
    }
  }
  
  // Check if route requires guest (non-authenticated) status
  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    // User already logged in, redirect based on role
    const userRole = authStore.user?.role
    
    if (userRole === 'reader') {
      return next('/')
      // @ts-ignore
    } else if (userRole === 'admin' || userRole === 'journalist') {
      return next('/dashboard')
    } else {
      return next('/')
    }
  }
  
  // All checks passed, proceed to route
  next()
})

export default router