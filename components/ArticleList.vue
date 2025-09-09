<template>
  <div class="article-list">
    <h2 class="list-title">相关文章</h2>
    <div class="articles-grid">
      <div 
        v-for="article in articles" 
        :key="article.title"
        class="article-item"
        @click="navigateToArticle(article.title, article.path)"
      >
        <div class="article-card">
          <div class="article-icon">
            <!-- <n-icon size="24" color="#1890ff">
              <DocumentTextOutline />
            </n-icon> -->
            <n-icon :component="DocumentTextOutline" size="24" :depth="1" color="#1890ff"/>
          </div>
          <div class="article-content">
            <h3 class="article-title">{{ article.title }}</h3>
            <p class="article-description">{{ article.description }}</p>
            <div class="article-meta">
              <span class="article-date">{{ article.date }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { DocumentTextOutline } from '@vicons/ionicons5'

// 获取所有文章并按日期排序
const allPosts = await queryCollection('blog').order('date', 'DESC').all()

// 处理文章数据，提取需要的字段
const articles = allPosts.map(post => ({
  title: post.title || '',
  description: post.description || '',
  date: post.date || '',
  path: post.path || ''
})) || []

// 导航到文章详情页
const navigateToArticle = (title, path) => {
  navigateTo(`/article/${title}?path=${path}`)
}
</script>

<style scoped>
.article-list {
  @apply w-full;
}

.list-title {
  @apply text-2xl font-bold text-gray-800 mb-6 text-center;
}

.articles-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6;
}

.article-item {
  @apply cursor-pointer transition-all duration-300 hover:transform hover:scale-105;
}

.article-card {
  @apply bg-white rounded-lg shadow-md hover:shadow-lg border border-gray-200 p-6 h-full flex flex-col transition-all duration-300;
}

.article-card:hover {
  @apply border-blue-300 shadow-lg;
}

.article-icon {
  @apply flex justify-center mb-4;
}

.article-content {
  @apply flex-1 flex flex-col;
}

.article-title {
  @apply text-lg font-semibold text-gray-800 mb-2 line-clamp-2;
}

.article-description {
  @apply text-gray-600 text-sm mb-4 flex-1 line-clamp-3;
}

.article-meta {
  @apply flex justify-between items-center text-xs text-gray-500;
}

.article-date {
  @apply bg-gray-100 px-2 py-1 rounded;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .articles-grid {
    @apply grid-cols-1;
  }
  
  .article-card {
    @apply p-4;
  }
}
</style>
