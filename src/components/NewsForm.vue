<template>
  <form @submit.prevent="handleSubmit">
    <div class="grid gap-4 py-4">
      <div class="grid gap-2">
        <Label for="title">Title</Label>
        <Input
          id="title"
          v-model="formData.title"
          placeholder="Enter article title"
          required
        />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="grid gap-2">
          <Label for="category">Category</Label>
          <Select v-model="formData.category">
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="politics">Politics</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="business">Business</SelectItem>
              <SelectItem value="sports">Sports</SelectItem>
              <SelectItem value="entertainment">Entertainment</SelectItem>
              <SelectItem value="health">Health</SelectItem>
              <SelectItem value="science">Science</SelectItem>
              <SelectItem value="world">World</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div class="grid gap-2">
          <Label for="status">Status</Label>
          <Select v-model="formData.status">
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div class="grid gap-2" v-if="formData.status === 'scheduled'">
        <Label for="publishDate">Publish Date</Label>
        <Input
          id="publishDate"
          v-model="formData.publishedDate"
          type="date"
        />
      </div>

      <div class="grid gap-2">
        <Label for="content">Content</Label>
        <Textarea
          id="content"
          v-model="formData.content"
          placeholder="Write your article content here..."
          rows="8"
        />
      </div>

      <div class="grid gap-2">
        <Label for="tags">Tags</Label>
        <Input
          id="tags"
          v-model="formData.tags"
          placeholder="Enter tags separated by commas"
        />
      </div>

      <div class="grid gap-2">
        <Label for="image">Featured Image URL</Label>
        <Input
          id="image"
          v-model="formData.imageUrl"
          placeholder="https://example.com/image.jpg"
          type="url"
        />
      </div>

      <div class="flex items-center space-x-2">
        <Checkbox id="featured" v-model="formData.featured" />
        <Label for="featured" class="cursor-pointer">Mark as featured article</Label>
      </div>

      <div class="flex items-center space-x-2">
        <Checkbox id="breaking" v-model="formData.breakingNews" />
        <Label for="breaking" class="cursor-pointer">Breaking news</Label>
      </div>
    </div>

    <DialogFooter>
      <Button type="button" variant="outline" @click="$emit('cancel')">
        Cancel
      </Button>
      <Button type="submit">
        {{ isEditing ? 'Update Article' : 'Create Article' }}
      </Button>
    </DialogFooter>
  </form>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { format } from 'date-fns'
import {
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

interface Props {
  article?: any
}

const props = defineProps<Props>()
const emit = defineEmits(['submit', 'cancel'])

const isEditing = computed(() => !!props.article)

const formData = ref({
  title: '',
  category: 'technology',
  status: 'draft',
  content: '',
  tags: '',
  imageUrl: '',
  featured: false,
  breakingNews: false,
  publishedDate: format(new Date(), 'yyyy-MM-dd'),
})

// Initialize form with article data if editing
watch(() => props.article, (article) => {
  if (article) {
    formData.value = {
      title: article.title || '',
      category: article.category || 'technology',
      status: article.status || 'draft',
      content: article.content || '',
      tags: article.tags || '',
      imageUrl: article.imageUrl || '',
      featured: article.featured || false,
      breakingNews: article.breakingNews || false,
      publishedDate: article.publishedDate || format(new Date(), 'yyyy-MM-dd'),
    }
  }
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', formData.value)
}
</script>