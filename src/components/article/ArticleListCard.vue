<!-- ArticleListCard.vue -->
<template>
    <div
        class="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300 overflow-hidden">
        <div class="md:flex">
            <!-- Image -->
            <div class="md:w-48 flex-shrink-0">
                <img :src="getArticleImage(article)" :alt="article.title" class="h-full w-full object-cover md:h-48"
                    @error="handleImageError" />
            </div>

            <!-- Content -->
            <div class="p-6 flex-1">
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center space-x-2">
                        <span class="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                            {{ article.category_name || 'Uncategorized' }}
                        </span>
                        <span v-if="article.featured"
                            class="text-xs font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded">
                            Featured
                        </span>
                        <span class="text-xs text-gray-500">
                            {{ formatDate(article.created_at) }}
                        </span>
                    </div>
                    <div v-if="article.status == 'draft'">
                        <Badge variant="destructive">
                            {{ article.status || 'published' }}
                        </Badge>
                    </div>
                    <div v-else>
                        <Badge variant="secondary">
                            {{ article.status || 'published' }}
                        </Badge>
                    </div>
                </div>

                <h3 class="text-xl font-semibold text-gray-900 mb-2">
                    {{ article.title }}
                </h3>

                <p class="text-gray-600 mb-4 line-clamp-2">
                    {{ article.content }}
                </p>

                <!-- Article Stats and Actions -->
                <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div class="flex items-center space-x-4 text-sm text-gray-500">
                        <span class="flex items-center">
                            <svg class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            {{ article.views || 0 }} views
                        </span>
                        <span class="flex items-center">
                            <svg class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                            {{ article.comments_count || 0 }} comments
                        </span>
                        <span class="flex items-center">
                            <svg class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            {{ article.likes || 0 }} likes
                        </span>
                        <span class="flex items-center">
                            <svg class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            {{ article.dislikes || 0 }} dislikes
                        </span>
                    </div>

                    <div class="flex items-center space-x-3">
                        <span class="text-sm font-medium text-gray-700">
                            {{ article.author?.username || 'Unknown Author' }}
                        </span>
                        <router-link :to="`/Detail/${article.id}`">
                            <Button variant="default">
                                Read more
                                <svg class="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Button>
                        </router-link>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Badge from '../ui/badge/Badge.vue';
import { Button } from '../ui/button';

export default defineComponent({
    name: 'ArticleListCard',

    props: {
        article: {
            type: Object,
            required: true
        }
    },
    components: {
        Badge,
        Button
    },

    methods: {
        getArticleImage(article: any): string {
            return article.image ||
                article.image_url ||
                'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=200&q=80'
        },

        formatDate(dateString: string | undefined): string {
            if (!dateString) return 'N/A'
            try {
                return new Date(dateString).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                })
            } catch {
                return dateString
            }
        },

        handleImageError(event: Event) {
            const img = event.target as HTMLImageElement
            img.src = 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=200&q=80'
        }
    }
})
</script>

<style scoped>
.line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
}
</style>