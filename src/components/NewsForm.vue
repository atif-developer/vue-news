<template>
  <form @submit.prevent="handleSubmit">
    <div class="grid gap-4 py-4">
      <!-- Title -->
      <div class="grid gap-2">
        <Label>Title</Label>
        <Input v-model="formData.title" placeholder="Article title" />
      </div>

      <!-- Category -->
      <div class="grid gap-2">
        <Label>Category</Label>
        <Select v-model="formData.category">
          <SelectTrigger>
            <SelectValue placeholder="Select Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              v-for="cat in categories"
              :key="cat.id"
              :value="cat.id"
            >
              {{ cat.name }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <!-- Image -->
      <div class="grid gap-2">
        <Label>Image URL</Label>
        <Input v-model="formData.image" placeholder="https://example.com/img.jpg" />
      </div>

      <!-- Content -->
      <div class="grid gap-2">
        <Label>Content</Label>
        <Textarea v-model="formData.content" rows="6" />
      </div>
    </div>

    <DialogFooter>
      <Button type="button" variant="outline" @click="$emit('cancel')">
        Cancel
      </Button>
      <Button type="submit">
        {{ isEditing ? "Update" : "Create" }}
      </Button>
    </DialogFooter>
  </form>
</template>

<script lang="ts">
import { defineComponent } from "vue"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DialogFooter } from "@/components/ui/dialog"

interface Category {
  id: number
  name: string
  name_display?: string
}

export default defineComponent({
  name: "NewsForm",

  components: {
    Button,
    Input,
    Label,
    Textarea,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    DialogFooter,
  },

  props: {
    articles: Object, // Changed from 'article' to 'listNews'
    categories: {
      type: Array as () => Category[],
      required: true,
    },
  },

  emits: ["submit", "cancel"],

  data() {
    return {
      formData: {
        title: "",
        image: "",
        category: null as number | null,
        content: "",
      },
    }
  },

  computed: {
    isEditing(): boolean {
      return !!this.articles // Changed from this.article
    },
  },

  watch: {
    articles: { // Changed from 'article' to 'listNews'
      immediate: true,
      handler(article: any) {
        console.log('NewsForm - Received article data:', article)
        
        if (article) {
          // Debug log
          console.log('Raw article data:', {
            title: article.title,
            category: article.category_id,
            image: article.image,
            content: article.content
          })
          
          // Check if category is object or ID
          let categoryId = null
          if (article.category) {
            if (typeof article.category_id === 'object') {
              categoryId = article.category_id
              console.log('Category object found, ID:', categoryId)
            } else if (typeof article.category === 'number') {
              categoryId = article.category_id
              console.log('Category ID found:', categoryId)
            } else {
              console.log('Category type:', typeof article.category_id, 'value:', article.category_id)
            }
          }
          
          this.formData = {
            title: article.title || "",
            image: article.image || article.image_url || "",
            category: article.category_id,
            content: article.content || article.description || "",
          }
        } else {
          this.formData = {
            title: "",
            image: "",
            category: null,
            content: "",
          }
        }
      },
    },
  },


  methods: {
    handleSubmit() {
      this.$emit("submit", this.formData)
    },
  },
})
</script>