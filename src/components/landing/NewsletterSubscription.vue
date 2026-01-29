<template>
  <Card class="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
    <CardContent class="p-6">
      <Mail class="h-10 w-10 text-primary mb-4" />
      <h3 class="text-xl font-bold mb-2">Stay Informed</h3>
      <p class="text-sm text-muted-foreground mb-4">
        Get daily news updates, exclusive analysis, and breaking alerts delivered to your inbox.
      </p>
      
      <form @submit.prevent="subscribe" class="space-y-3">
        <Input 
          v-model="email"
          type="email" 
          placeholder="Enter your email" 
          required
        />
        <Button type="submit" class="w-full">
          <Send class="h-4 w-4 mr-2" />
          Subscribe Now
        </Button>
      </form>
      
      <p class="text-xs text-muted-foreground mt-4">
        By subscribing, you agree to our Privacy Policy and consent to receive updates.
      </p>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import { useToast } from '@/components/ui/toast'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Mail, Send } from 'lucide-vue-next'

const email = ref('')
// const { toast } = useToast()

const subscribe = () => {
  if (email.value) {
    // toast({
    //   title: 'Subscribed!',
    //   description: `Thank you for subscribing with ${email.value}`,
    // })
    email.value = ''
  }
}
</script>