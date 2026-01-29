
<template>

  <!-- <router-view></router-view> -->
    <div class="min-h-screen bg-background">
    <!-- Navbar -->
    <NewsNavbar 
      @logout="handleLogout"
    />
    
    <!-- Main Content -->
    <router-view />
    
    <!-- Toast Provider -->
     <Toaster />
    <!-- <ToastProvider /> -->
  </div>
</template>

<script>
import NewsNavbar from '@/components/NewsNavbar.vue'
import { Toaster } from './components/ui/sonner';

export default {
  name: 'App',
  components: {
    NewsNavbar
  },
  data() {
    return {
      // currentUser: {
      //   name: 'John Doe',
      //   email: 'john.doe@example.com',
      //   avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
      // }
    }
  },
  methods: {
    handleLogout() {
      console.log('User logged out');
      //  this.$emit('logout');
      // Add your logout logic here
      // For example: 
       this.$store.dispatch('logout');
      // alert('Logout clicked - implement your logout logic here');
    }
  }
}
</script>

<style scoped>
/* .logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
} */
</style>


