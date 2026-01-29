<template>
  <Card class="overflow-hidden">
    <CardContent class="p-0">
      <div class="relative bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
        <div class="absolute top-4 right-4">
          <Badge variant="secondary" class="bg-white/20 text-white">Sponsored</Badge>
        </div>
        
        <div class="mb-4">
          <Megaphone class="h-10 w-10 mb-2" />
          <h4 class="text-lg font-bold">Elevate Your Brand</h4>
          <p class="text-sm opacity-90">Reach millions of engaged readers</p>
        </div>
        
        <Button class="w-full bg-white text-blue-600 hover:bg-gray-100">
          Advertise With Us
          <ArrowRight class="ml-2 h-4 w-4" />
        </Button>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Megaphone, ArrowRight } from 'lucide-vue-next'
</script>