<template>
  <div class="article-detail-page">
    <div class="container">
      <!-- 返回按钮 -->
      <div class="back-button">
        <n-button @click="goBack" type="primary" ghost>
          <template #icon>
            <n-icon><ArrowBackOutline /></n-icon>
          </template>
          返回清货指南
        </n-button>
      </div>
      <!-- 文章内容 -->
      <div class="article-content">
        <div class="article-header">
          <h1 class="article-title">{{ articleTitle }}</h1>
          <div class="article-meta">
            <span class="article-date">{{ articleDate }}</span>
          </div>
        </div>
        
        <div class="article-body">
          <ContentRenderer v-if="article" :value="article" class="markdown-content" />
          <div v-else>文章加载中...</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowBackOutline } from '@vicons/ionicons5'

// 获取路由参数
const route = useRoute()
const slug = route.params.slug
const path = route.query.path

// 文章映射 - 现在直接使用slug作为路径

// 检查slug是否有效
if (!slug) {
  throw createError({
    statusCode: 404,
    message: '文章不存在'
  })
}

// console.log(slug, "看一下slug")
// 根据slug动态构建路径
const { data: article } = await useAsyncData(() => {
  // return queryCollection('blog').path(`/blog/3`).first()
  return queryCollection('blog').path(`${path}`).first()
})
// console.log(article, "看一下文档")

// 如果文章不存在，抛出404错误
if (!article.value) {
  throw createError({
    statusCode: 404,
    message: '文章不存在'
  })
}

// 从文章数据中提取信息
const articleTitle = article.value.title
const articleDate = article.value.date

// 返回上一页
const goBack = () => {
  navigateTo('/clearance')
}

// 设置页面标题
useHead({
  title: `${articleTitle} - 货清清`
})
</script>

<style scoped>
.article-detail-page {
  @apply py-8 min-h-screen bg-gray-50;
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
}

.back-button {
  @apply mb-6;
}

.article-content {
  @apply bg-white rounded-lg shadow-md p-8;
}

.article-header {
  @apply border-b border-gray-200 pb-6 mb-8;
}

.article-title {
  @apply text-3xl font-bold text-gray-800 mb-4;
}

.article-meta {
  @apply flex items-center text-gray-500;
}

.article-date {
  @apply bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm;
}

.article-body {
  @apply text-gray-700 leading-relaxed;
}

.loading-container {
  @apply flex justify-center items-center min-h-96;
}

/* Markdown内容样式 */
:deep(.markdown-content) {
  @apply text-gray-700 leading-relaxed;
}

:deep(.markdown-content h1) {
  @apply text-3xl font-bold text-gray-800 mt-8 mb-4 border-b border-gray-200 pb-2;
}

:deep(.markdown-content h2) {
  @apply text-2xl font-semibold text-gray-800 mt-6 mb-3;
}

:deep(.markdown-content h3) {
  @apply text-xl font-semibold text-gray-800 mt-5 mb-2;
}

:deep(.markdown-content p) {
  @apply mb-4 text-gray-700 leading-relaxed;
}

:deep(.markdown-content ul) {
  @apply mb-4 pl-6;
}

:deep(.markdown-content ol) {
  @apply mb-4 pl-6;
}

:deep(.markdown-content li) {
  @apply mb-2 text-gray-700;
}

:deep(.markdown-content table) {
  @apply w-full border-collapse border border-gray-300 mb-4;
}

:deep(.markdown-content th) {
  @apply bg-gray-100 border border-gray-300 px-4 py-2 text-left font-semibold;
}

:deep(.markdown-content td) {
  @apply border border-gray-300 px-4 py-2;
}

:deep(.markdown-content img) {
  @apply max-w-full h-auto rounded-lg shadow-md my-4;
}

:deep(.markdown-content blockquote) {
  @apply border-l-4 border-blue-500 pl-4 py-2 bg-blue-50 my-4 italic;
}

:deep(.markdown-content code) {
  @apply bg-gray-100 px-2 py-1 rounded text-sm font-mono;
}

:deep(.markdown-content pre) {
  @apply bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4;
}

:deep(.markdown-content pre code) {
  @apply bg-transparent p-0 text-sm;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .container {
    @apply px-4;
  }
  
  .article-content {
    @apply p-4;
  }
  
  .article-title {
    @apply text-2xl;
  }
}
</style>
