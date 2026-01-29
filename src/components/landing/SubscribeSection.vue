<template>
  <div class="mb-16">
    <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/90 text-white">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div class="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div class="relative container mx-auto px-4 py-12 lg:py-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <!-- Left Content -->
          <div>
            <Badge class="mb-4 bg-white text-primary font-bold">
              <Star class="h-3 w-3 mr-1" />
              PREMIUM ACCESS
            </Badge>
            <h2 class="text-3xl lg:text-4xl font-bold mb-4">
              Unlimited Access to Premium Content
            </h2>
            <p class="text-lg opacity-90 mb-6">
              Get exclusive articles, in-depth analysis, ad-free experience, and early access to major stories.
            </p>
            
            <div class="space-y-4 mb-8">
              <div class="flex items-center">
                <CheckCircle class="h-5 w-5 mr-3 text-green-300" />
                <span>Ad-free reading experience</span>
              </div>
              <div class="flex items-center">
                <CheckCircle class="h-5 w-5 mr-3 text-green-300" />
                <span>Exclusive premium articles</span>
              </div>
              <div class="flex items-center">
                <CheckCircle class="h-5 w-5 mr-3 text-green-300" />
                <span>Early access to major stories</span>
              </div>
              <div class="flex items-center">
                <CheckCircle class="h-5 w-5 mr-3 text-green-300" />
                <span>Digital magazine access</span>
              </div>
              <div class="flex items-center">
                <CheckCircle class="h-5 w-5 mr-3 text-green-300" />
                <span>Member-only newsletters</span>
              </div>
            </div>

            <div class="flex items-center text-sm opacity-75">
              <Shield class="h-4 w-4 mr-2" />
              Cancel anytime • No commitment
            </div>
          </div>

          <!-- Right Content - Pricing Card -->
          <Card class="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent class="p-6">
              <div class="text-center mb-6">
                <div class="text-5xl font-bold mb-2">$9.99</div>
                <div class="text-lg opacity-90">per month</div>
                <div class="text-sm opacity-75">or $99/year (save 17%)</div>
              </div>

              <div class="space-y-4 mb-6">
                <div class="flex items-center justify-between">
                  <span class="font-medium">Current Plan</span>
                  <Badge variant="secondary" class="bg-white/20 text-white">Free</Badge>
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">Premium Plan</span>
                  <Badge class="bg-white text-primary">Recommended</Badge>
                </div>
              </div>

              <form @submit.prevent="handleSubscribe" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <Label class="text-white">Plan</Label>
                    <Select v-model="selectedPlan">
                      <SelectTrigger class="bg-white/10 border-white/20 text-white">
                        <SelectValue placeholder="Select plan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly ($9.99/month)</SelectItem>
                        <SelectItem value="yearly">Yearly ($99/year)</SelectItem>
                        <SelectItem value="student">Student ($4.99/month)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div class="space-y-2">
                    <Label class="text-white">Payment Method</Label>
                    <Select v-model="paymentMethod">
                      <SelectTrigger class="bg-white/10 border-white/20 text-white">
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="card">Credit Card</SelectItem>
                        <SelectItem value="paypal">PayPal</SelectItem>
                        <SelectItem value="apple">Apple Pay</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  class="w-full bg-white text-primary hover:bg-gray-100 font-bold py-6 text-lg"
                >
                  <Crown class="h-5 w-5 mr-2" />
                  Upgrade to Premium
                </Button>
              </form>

              <div class="text-center mt-6 text-sm opacity-75">
                <Lock class="h-3 w-3 inline mr-1" />
                Secure payment • 30-day money-back guarantee
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import { useToast } from '@/components/ui/toast'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Star, CheckCircle, Shield, Crown, Lock } from 'lucide-vue-next'

const selectedPlan = ref('monthly')
const paymentMethod = ref('card')
// const { toast } = useToast()

const handleSubscribe = () => {
//   toast({
//     title: 'Premium Subscription Activated!',
//     description: `Welcome to premium! You've subscribed to the ${selectedPlan.value} plan.`,
//   })
  // Reset form
  selectedPlan.value = 'monthly'
  paymentMethod.value = 'card'
}
</script>