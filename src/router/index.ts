import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import HomePage from '@/views/HomePage.vue'
import CategoryPage from '@/views/CategoryPage.vue'
import ArticleDetail from '@/views/ArticleDetail.vue'
import SavedArticles from '@/views/SavedArticles.vue'
import SettingsPage from '@/views/SettingsPage.vue'
import ProfilePage from '@/views/ProfilePage.vue'
import LoginPage from '@/views/LoginPage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import NewsDashboard from '@/components/NewsDashboard.vue'
import NotFound from '@/views/NotFound.vue'

const routes = [
  { path: '/login', component: LoginPage, meta: { requiresGuest: true } },
  { path: '/signup', component: RegisterPage, meta: { requiresGuest: true } },

  { path: '/', component: HomePage },
  { path: '/category/:id', component: CategoryPage },
  { path: '/article/:id', component: ArticleDetail },

  { path: '/dashboard', component: NewsDashboard, meta: { requiresAuth: true } },
  { path: '/profile', component: ProfilePage, meta: { requiresAuth: true } },
  { path: '/settings', component: SettingsPage, meta: { requiresAuth: true } },
  { path: '/saved', component: SavedArticles, meta: { requiresAuth: true } },

  { path: '/:pathMatch(.*)*', component: NotFound },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 🔐 Global Guard
router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return '/login'
  }

  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    return '/dashboard'
  }
})

export default router
