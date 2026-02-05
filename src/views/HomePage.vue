<template>
  <div class="min-h-screen bg-background">
    <!-- Breaking News Banner -->
    <BreakingNewsBanner />
    
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Left Column: Latest News -->
        <div class="lg:col-span-2">
          <!-- Featured Headline -->
          <FeaturedHeadline />
          
          <!-- Latest Articles Grid -->
          <LatestArticlesGrid />
          
          <!-- Category Tabs -->
          <!-- <CategoryTabs /> -->
        </div>
        
        <!-- Right Column: Sidebar -->
        <div class="space-y-8">
          <!-- Trending News -->
          <TrendingNews />
          
          <!-- Editor's Pick -->
          <EditorsPick />
          
          <!-- Newsletter -->
          <NewsletterSubscription />
          
          <!-- Advertisement -->
          <AdvertisementSpot />
        </div>
      </div>
      
      <!-- Multimedia Section -->
      <MultimediaSection />
      
      <!-- Opinion Section -->
      <OpinionSection />
      
      <!-- Subscribe Section -->
      <SubscribeSection />
    </div>
  </div>
</template>

<script setup lang="ts">
import BreakingNewsBanner from '@/components/landing/BreakingNewsBanner.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import FeaturedHeadline from '@/components/landing/FeaturedHeadline.vue'
import LatestArticlesGrid from '@/components/landing/LatestArticlesGrid.vue'
import CategoryTabs from '@/components/landing/CategoryTabs.vue'
import TrendingNews from '@/components/landing/TrendingNews.vue'
import EditorsPick from '@/components/landing/EditorsPick.vue'
import NewsletterSubscription from '@/components/landing/NewsletterSubscription.vue'
import AdvertisementSpot from '@/components/landing/AdvertisementSpot.vue'
import MultimediaSection from '@/components/landing/MultimediaSection.vue'
import OpinionSection from '@/components/landing/OpinionSection.vue'
import SubscribeSection from '@/components/landing/SubscribeSection.vue'
</script>