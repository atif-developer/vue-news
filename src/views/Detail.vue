<template>
    <div class="min-h-screen bg-background">
        <main class="container mx-auto px-4 py-8">
            <!-- Back Button -->
            <router-link to="/"
                class="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
                <ChevronLeft class="h-4 w-4" />
                <span>Back to Home</span>
            </router-link>

            <!-- Article Header -->
            <article class="max-w-4xl mx-auto">
                <header class="mb-8">
                    <span class="inline-block text-sm font-semibold uppercase tracking-wider text-red-600 mb-4">
                        {{ articles.category_name }}
                    </span>
                    <h1 class="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        {{ articles.title }}
                    </h1>
                    <!-- Article Meta -->
                    <div class="flex flex-wrap items-center gap-6 pb-8 border-b border-border">
                        <div class="flex items-center gap-2">
                            <User class="h-4 w-4 text-muted-foreground" />
                            <span class="font-medium">{{ articles.author?.username }}</span>
                        </div>
                        <div class="flex items-center gap-2 text-muted-foreground">
                            <Calendar class="h-4 w-4" />
                            <span>{{ articles.created_at }}</span>
                        </div>
                        <div class="flex items-center gap-2 text-muted-foreground">
                            <Clock class="h-4 w-4" />
                            <span>6 min</span>
                        </div>
                        <div class="flex-1" />
                        <div class="flex items-center gap-2">
                            <button
                                class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10"
                                variant="ghost" size="icon">
                                <Share2 class="h-4 w-4" />
                            </button>
                            <button v-on:click="saveArticle(articles.id)"
                                class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10"
                                variant="ghost" size="icon">
                                <Bookmark class="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </header>

                <!-- Featured Image -->
                <div class="aspect-[16/9] overflow-hidden rounded-xl mb-10">
                    <img :src="articles.image" :alt="articles.title" class="w-full h-full object-cover" />
                </div>
                <div class="flex items-center gap-3 my-6">
                    <!-- Like Button -->
                    <button @click="handleLike(articles.id)" :class="[
                        'group relative flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300',
                        'border focus:outline-none focus:ring-2 focus:ring-offset-2',
                        isLiked
                            ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 text-green-700 shadow-sm hover:shadow focus:ring-green-200'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-green-300 hover:bg-green-50 hover:text-green-700 focus:ring-green-100'
                    ]">
                        <!-- Pulse Animation -->
                        <div v-if="isLiked" class="absolute inset-0 bg-green-100 rounded-lg opacity-50 animate-pulse">
                        </div>

                        <div class="relative z-10 flex items-center gap-2">
                            <div class="relative">
                                <ThumbsUp :class="[
                                    'h-5 w-5 transition-all duration-300',
                                    isLiked
                                        ? 'text-green-600 transform scale-125'
                                        : 'text-gray-400 group-hover:text-green-500 group-hover:scale-110'
                                ]" />
                                <!-- Checkmark Animation -->
                                <svg v-if="isLiked"
                                    class="absolute -top-1 -right-1 h-3 w-3 text-green-500 animate-bounce"
                                    fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clip-rule="evenodd" />
                                </svg>
                            </div>

                            <span class="font-semibold text-sm tracking-wide">
                                {{ articles.likes }}
                            </span>

                            <!-- Hover Text -->
                            <span v-if="!isLiked"
                                class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                                Like this article
                            </span>
                        </div>
                    </button>
                    <!-- Dislike Button -->
                    <button @click="handleDislike(articles.id)" :class="[
                        'group relative flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300',
                        'border focus:outline-none focus:ring-2 focus:ring-offset-2',
                        isDisliked
                            ? 'bg-gradient-to-r from-red-50 to-rose-50 border-red-200 text-red-700 shadow-sm hover:shadow focus:ring-red-200'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus:ring-red-100'
                    ]">
                        <!-- Pulse Animation -->
                        <div v-if="isDisliked" class="absolute inset-0 bg-red-100 rounded-lg opacity-50 animate-pulse">
                        </div>

                        <div class="relative z-10 flex items-center gap-2">
                            <div class="relative">
                                <ThumbsDown :class="[
                                    'h-5 w-5 transition-all duration-300',
                                    isDisliked
                                        ? 'text-red-600 transform scale-125'
                                        : 'text-gray-400 group-hover:text-red-500 group-hover:scale-110'
                                ]" />
                                <!-- X Mark Animation -->
                                <svg v-if="isDisliked"
                                    class="absolute -top-1 -right-1 h-3 w-3 text-red-500 animate-bounce"
                                    fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd"
                                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                        clip-rule="evenodd" />
                                </svg>
                            </div>

                            <span class="font-semibold text-sm tracking-wide">
                                {{ articles.dislikes }}
                            </span>

                            <!-- Hover Text -->
                            <span v-if="!isDisliked"
                                class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                                Dislike this article
                            </span>
                        </div>
                    </button>
                </div>
                <!-- Article Content -->
                <div class="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-muted-foreground prose-p:leading-relaxed prose-blockquote:border-l-4 prose-blockquote:border-accent prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-xl prose-blockquote:text-foreground prose-blockquote:my-8"
                    v-html="articles.content" />
                <!-- Author Bio -->
                <div class="mt-12 p-6 bg-card rounded-xl flex items-start gap-4">
                    <div class="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <User class="h-8 w-8 text-accent" />
                    </div>
                    <div>
                        <h3 class="font-serif text-lg font-bold mb-2">{{ articles.author?.username }}</h3>
                        <p class="text-muted-foreground">Bio Lorem ipsum dolor sit amet consectetur.</p>
                    </div>
                </div>
                <!-- Comments Section -->
                <section class="mt-12 pt-8 border-t border-border">
                    <div class="flex items-center gap-2 mb-8">
                        <MessageSquare class="h-6 w-6 text-destructive" />
                        <h2 class="font-serif text-2xl font-bold">Comments ({{ articles.comments_count }})</h2>
                    </div>

                    <!-- Add Comment -->
                    <div class="mb-8 p-6 bg-card rounded-xl">
                        <h3 class="font-semibold mb-4">Join the discussion</h3>
                        <textarea v-model="commentText" placeholder="Share your thoughts..."
                            class="min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none mb-4" />
                        <div class="flex justify-end">
                            <button @click="postComment(articles.id)"
                                class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 gap-2">
                                <Send class="h-4 w-4" />
                                Post Comment
                            </button>
                        </div>
                    </div>

                    <!-- Comments List -->
                    <div>
                        <div v-for="comment in articles.comments" :key="comment.id" class="py-6 border-b border-border">
                            <div class="flex gap-4">
                                <div
                                    class="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                                    <span class="text-black text-sm font-medium">{{ comment?.user?.substring(0,
                                        2)?.toUpperCase() }}</span>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-center gap-2 mb-2">
                                        <span class="font-semibold text-foreground">{{ comment.user }}</span>
                                        <span class="text-xs text-muted-foreground">{{ comment.created_at }}</span>
                                    </div>
                                    <p class="text-muted-foreground leading-relaxed mb-3">{{ comment.comment }}</p>
                                    <div class="flex items-center gap-4">
                                        <button @click="toggleLike(comment.id)" :class="`flex items-center gap-1.5 text-sm transition-colors ${comment.id ? 'text-destructive' : 'text-muted-foreground hover:text-foreground'
                                            }`">
                                            <ThumbsUp class="h-4 w-4" />
                                            <span>{{ comment?.likes }}</span>
                                        </button>
                                        <button @click="toggleDisLike(comment.id)" :class="`flex items-center gap-1.5 text-sm transition-colors ${comment.id ? 'text-destructive' : 'text-muted-foreground hover:text-foreground'
                                            }`">
                                            <ThumbsDown class="h-4 w-4" />
                                            <span>{{ comment?.dislikes }}</span>
                                        </button>
                                        <button @click="toggleReplyInput(comment.id)"
                                            class="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                                            <Reply class="h-4 w-4" />
                                            <span>Reply</span>
                                        </button>
                                    </div>

                                    <!-- Reply Input -->
                                    <div v-if="showReplyInput[comment.id]" class="mt-4 flex gap-2">
                                        <textarea v-model="replyTexts[comment.id]" placeholder="Write a reply..."
                                            class="min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none" />
                                        <button @click="submitReply(comment.id)"
                                            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 w-10 shrink-0">
                                            <Send class="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Replies -->
                            <div v-for="reply in comment.replies" :key="reply.id" class="ml-12 mt-4">
                                <div class="flex gap-4">
                                    <div
                                        class="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                                        <span class="text-destructive text-sm font-medium">{{ reply.user?.substring(0,
                                            2)?.toUpperCase() }}</span>
                                    </div>
                                    <div class="flex-1">
                                        <div class="flex items-center gap-2 mb-2">
                                            <span class="font-semibold text-foreground">{{ reply.user }}</span>
                                            <span class="text-xs text-muted-foreground">{{ reply.created_at }}</span>
                                        </div>
                                        <p class="text-muted-foreground leading-relaxed mb-3">{{ reply.comment }}</p>
                                        <div class="flex items-center gap-4">
                                            <button @click="toggleLike(reply.id)" :class="`flex items-center gap-1.5 text-sm transition-colors ${reply.id ? 'text-destructive' : 'text-muted-foreground hover:text-foreground'
                                                }`">
                                                <ThumbsUp class="h-4 w-4" />
                                                <span>{{ reply.likes }}</span>
                                            </button>
                                            <button @click="toggleDisLike(reply.id)" :class="`flex items-center gap-1.5 text-sm transition-colors ${reply.id ? 'text-destructive' : 'text-muted-foreground hover:text-foreground'
                                                }`">
                                                <ThumbsDown class="h-4 w-4" />
                                                <span>{{ reply.dislikes }}</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </article>
            <!-- Related Articles -->
             <div>
                <RelatedArticles />
             </div>
        </main>
    </div>
</template>

<script lang="ts">
import {
    Clock,
    Calendar,
    User,
    Share2,
    Bookmark,
    ChevronLeft,
    MessageSquare,
    ThumbsUp,
    Reply,
    Send,
    ThumbsDown,
} from 'lucide-vue-next'
import { publicApiService, authApiService } from '@/services/api'
import Toast from '@/components/Toast'
import RelatedArticles from '@/components/article/RelatedArticles.vue'

export default {
    name: 'ArticlePage',

    components: {
        Clock,
        Calendar,
        User,
        Share2,
        Bookmark,
        ChevronLeft,
        MessageSquare,
        ThumbsUp,
        Reply,
        Send,
        ThumbsDown,
        RelatedArticles
    },

    data() {
        return {
            articleId: 1,
            newComment: '',
            comments: [],
            showReplyInput: {} as { [key: number]: boolean },
            replyTexts: {} as { [key: number]: string },
            loading: false,
            articles: {} as any,
            isLiked: false,
            isDisliked: false,
            commentText: '',
        }
    },

    computed: {
        article() {
            // @ts-ignore
            return articlesData.find((a:any) => a.id === this.articleId) || articlesData[0]
        },
    },

    created() {
        // @ts-ignore
        this.articleId = parseInt(this.$route.params.id || "1")
    },
    mounted() {
        this.fetchArticleFromAPI()
    },

    methods: {
        async fetchArticleFromAPI() {
            try {
                console.log('Fetching article from API for ID:', this.articleId)
                const response = await publicApiService.getNewsById(this.articleId)
                this.articles = response
            } catch (error) {
                console.error('Error fetching article:', error)
            }
        },

        async toggleLike(id: any) {
            const payload = {
                comment_id: id,
                reaction: "like"
            }
            try {
                const res = await authApiService.comment_react(id, payload)
                Toast.fire({
                    icon: "success",
                    title: res.message
                });
                await this.fetchArticleFromAPI()
            } catch (error) {
                console.log(error)
            }
        },
        
        async toggleDisLike(id: any) {
            const payload = {
                comment_id: id,
                reaction: "dislike"
            }
            try {
                const res = await authApiService.comment_react(id, payload)
                Toast.fire({
                    icon: "success",
                    title: res.message
                });
                await this.fetchArticleFromAPI()
            } catch (error) {
                console.log(error)
            }
        },

        toggleReplyInput(commentId: any) {
            // Vue 3 میں $set کی بجائے direct assignment کریں
            this.showReplyInput = {
                ...this.showReplyInput,
                [commentId]: !this.showReplyInput[commentId]
            };
            
            // جب reply field کھولیں تو textarea کو خالی کریں
            if (!this.replyTexts[commentId]) {
                this.replyTexts = {
                    ...this.replyTexts,
                    [commentId]: ''
                };
            }
        },

        async postComment(id: any) {
            const payload = {
                comment: this.commentText
            }

            try {
                const res = await authApiService.comment(id, payload)
                Toast.fire({
                    icon: "success",
                    title: res.message
                });
                this.commentText = ''
                await this.fetchArticleFromAPI()
            } catch (error: any) {
                console.log('error', error)
                if (error.status == 400) {
                    Toast.fire({
                        icon: "error",
                        title: error.response.data.message
                    });
                }
            }
        },

        async submitReply(commentId: any) {
            const replyText = this.replyTexts[commentId]?.trim()
            if (!replyText) return

            try {
                const payload = {
                    comment: replyText,
                    parent: commentId
                }

                const res = await authApiService.comment(this.articleId, payload)
                
                Toast.fire({
                    icon: "success",
                    title: res.message
                });

                // Clear and hide the reply input
                this.replyTexts = {
                    ...this.replyTexts,
                    [commentId]: ''
                };
                
                this.showReplyInput = {
                    ...this.showReplyInput,
                    [commentId]: false
                };

                // Refresh comments
                await this.fetchArticleFromAPI()

            } catch (error: any) {
                console.error('Error submitting reply:', error)
                Toast.fire({
                    icon: "error",
                    title: error.response?.data?.message || "Failed to post reply"
                });
            }
        },
        
        async fetchArticle() {
            this.loading = true
            try {
                // Example API call
                // const response = await publicApiService.getArticle(this.articleId)
                // this.article = response.data
            } catch (error) {
                console.error('Error fetching article:', error)
            } finally {
                this.loading = false
            }
        },
        
        async handleLike(id: any) {
            if (this.isLiked) {
                // Unlike
                this.isLiked = false
            } else {
                // Like
                this.isLiked = true
                this.isDisliked = false

                try {
                    const payload = { reaction: "like" }
                    const res = await authApiService.like(id, payload)
                    Toast.fire({
                        icon: "success",
                        title: res.message
                    });
                    await this.fetchArticleFromAPI()
                } catch (error: any) {
                    if (error.status == 400) {
                        Toast.fire({
                            icon: "error",
                            title: error.response.data.message
                        });
                    }
                    console.error('Error liking article:', error)
                }
            }
        },
        
        async handleDislike(id: any) {
            if (this.isDisliked) {
                // Undislike
                this.isDisliked = false
            } else {
                // Dislike
                this.isDisliked = true
                this.isLiked = false
                try {
                    const payload = { reaction: "dislike" }
                    const res = await authApiService.dislike(id, payload)
                    Toast.fire({
                        icon: "success",
                        title: res.message
                    });
                    await this.fetchArticleFromAPI()
                } catch (error: any) {
                    console.error('Error disliking article:', error)
                    if (error.status == 400) {
                        Toast.fire({
                            icon: "error",
                            title: error.response.data.message
                        });
                    }
                }
            }
        },
        
        async saveArticle(id: any) {
            try {
                const res = await authApiService.fav_add_remove(id)
                Toast.fire({
                    icon: "success",
                    title: res.message
                });
            } catch (error) {
                console.log(error)
            }
        },
    },

    watch: {
        '$route.params.id': {
            handler(newId: string) {
                const newArticleId = parseInt(newId) || 1
                if (newArticleId !== this.articleId) {
                    console.log('Route changed, new article ID:', newArticleId)
                    this.articleId = newArticleId
                    this.fetchArticleFromAPI()
                }
            }
        }
    }
}
</script>
<style scoped>
/* Custom Animations */
@keyframes pulse {

    0%,
    100% {
        opacity: 0.5;
    }

    50% {
        opacity: 0.8;
    }
}

.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes fade-in {
    from {
        opacity: 0;
        transform: translateY(-5px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
}

@keyframes bounce {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-3px);
    }
}

.animate-bounce {
    animation: bounce 0.5s ease-in-out 2;
}

/* Smooth transitions */
.transition-all {
    transition-property: all;
}

.duration-300 {
    transition-duration: 300ms;
}

.duration-1000 {
    transition-duration: 1000ms;
}

/* Hover effects */
.group:hover .group-hover\:scale-110 {
    transform: scale(1.1);
}

.group:hover .group-hover\:text-green-500 {
    color: #10b981;
}

.group:hover .group-hover\:text-red-500 {
    color: #ef4444;
}
</style>