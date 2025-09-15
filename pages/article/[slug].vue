<template>
  <div class="article-detail-page">
    <div class="container">
      <!-- 返回按钮 -->
      <div class="back-button">
        <n-button @click="goBack" type="primary" ghost>
          <template #icon>
            <n-icon><ArrowBackOutline /></n-icon>
          </template>
          返回上一页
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
const collection = route.query.collection || 'blog' // 从查询参数获取集合类型

// 检查slug是否有效
if (!slug) {
  throw createError({
    statusCode: 404,
    message: '文章不存在'
  })
}

console.log(slug, path, collection, "看一下参数")

// 根据集合类型和路径动态获取文章
const { data: article } = await useAsyncData(async () => {
  try {
    // 根据集合类型选择正确的collection
    const validCollections = ['blog', 'clearance']
    const targetCollection = validCollections.includes(collection) ? collection : 'blog'
    
    console.log(`正在从${targetCollection}集合查找文章: ${path}`)
    return await queryCollection(targetCollection).path(`${path}`).first()
  } catch (error) {
    console.error('获取文章时出错:', error)
    return null
  }
})

console.log(article.value, "看一下文章数据")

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
  // 方法1: 使用浏览器历史记录返回
  if (window.history.length > 1) {
    window.history.back()
  } else {
    // 如果没有历史记录，返回默认页面
    navigateTo('/')
  }
  
  // 方法2: 使用Nuxt的useRouter (备选方案)
  // const router = useRouter()
  // router.back()
  
  // 方法3: 根据collection参数返回对应页面 (备选方案)
  // if (collection === 'clearance') {
  //   navigateTo('/clearance')
  // } else if (collection === 'blog') {
  //   navigateTo('/guide')
  // } else {
  //   navigateTo('/')
  // }
}

// 设置页面标题
useHead({
  title: `${articleTitle} - 货清清`
})
</script>

<style scoped>
.article-detail-page {
  padding: 2rem 0;
  min-height: 100vh;
  background-color: #f9fafb;
}

.container {
  max-width: 1000px;
  min-width: 1000px; /* 确保最小宽度 */
  margin: 0 auto;
  padding: 0 20px;
}

.back-button {
  margin-bottom: 1.5rem;
}

.article-content {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 2rem;
}

.article-header {
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 1.5rem;
  margin-bottom: 2rem;
}

.article-title {
  font-size: 1.875rem;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 1rem;
}

.article-meta {
  display: flex;
  align-items: center;
  color: #6b7280;
}

.article-date {
  background-color: #dbeafe;
  color: #1e40af;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.875rem;
}

.article-body {
  color: #374151;
  line-height: 1.625;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 24rem;
}

/* Markdown内容样式 */
:deep(.markdown-content) {
  color: #374151;
  line-height: 1.625;
}

:deep(.markdown-content h1) {
  font-size: 1.875rem;
  font-weight: bold;
  color: #1f2937;
  margin-top: 2rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 0.5rem;
}

:deep(.markdown-content h2) {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}

:deep(.markdown-content h3) {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
}

:deep(.markdown-content p) {
  margin-bottom: 1rem;
  color: #374151;
  line-height: 1.625;
}

:deep(.markdown-content ul) {
  margin-bottom: 1rem;
  padding-left: 1.5rem;
}

:deep(.markdown-content ol) {
  margin-bottom: 1rem;
  padding-left: 1.5rem;
}

:deep(.markdown-content li) {
  margin-bottom: 0.5rem;
  color: #374151;
}

:deep(.markdown-content table) {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #d1d5db;
  margin-bottom: 1rem;
}

:deep(.markdown-content th) {
  background-color: #f3f4f6;
  border: 1px solid #d1d5db;
  padding: 1rem;
  text-align: left;
  font-weight: 600;
}

:deep(.markdown-content td) {
  border: 1px solid #d1d5db;
  padding: 1rem;
}

:deep(.markdown-content img) {
  max-width: 100%;
  height: auto;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  margin: 1rem 0;
}

:deep(.markdown-content blockquote) {
  border-left: 4px solid #3b82f6;
  padding-left: 1rem;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  background-color: #eff6ff;
  margin: 1rem 0;
  font-style: italic;
}

:deep(.markdown-content code) {
  background-color: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace;
}

:deep(.markdown-content pre) {
  background-color: #111827;
  color: #f3f4f6;
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin: 1rem 0;
}

:deep(.markdown-content pre code) {
  background-color: transparent;
  padding: 0;
  font-size: 0.875rem;
}

</style>
