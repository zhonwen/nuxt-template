<template>
  <div class="article-detail-page">
    <div class="container">
      <!-- 返回按钮 -->
      <!-- <div class="back-button">
        <n-button @click="goBack" type="primary" ghost>
          <template #icon>
            <n-icon><ArrowBackOutline /></n-icon>
          </template>
          返回上一页
        </n-button>
      </div> -->
      
      <!-- 主要内容区域 -->
      <div class="main-layout">
        <!-- 左侧文章内容 -->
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
        
        <!-- 右侧相关文章推荐 -->
        <div class="sidebar">
          <div class="sidebar-content">
            <h3 class="sidebar-title">其他{{ articleType }}相关文章</h3>
            
            <!-- 主要推荐横幅 -->
            <!-- <div class="featured-banner" @click="handleBannerClick">
              <div class="banner-content">
                <h4 class="banner-title">如何找到便宜的尾货?</h4>
                <p class="banner-subtitle">如何找到便宜的尾货货源?电商、直播、地摊买家必看!</p>
              </div>
            </div> -->
            
            <!-- 相关文章列表 -->
            <div class="related-articles" v-if="relatedArticles && relatedArticles.length > 0">
              <div 
                v-for="relatedArticle in relatedArticles" 
                :key="relatedArticle.path"
                class="article-item" 
                @click="handleRelatedArticleClick(relatedArticle)"
              >
                <div class="article-item-header">
                  <h5 class="article-item-title">{{ relatedArticle.title }}</h5>
                </div>
                <div class="article-item-body">
                  <div class="article-item-subtitle">{{ relatedArticle.subTitle || '相关文章' }}</div>
                  <p class="article-item-desc">{{ relatedArticle.description }}</p>
                  <div class="article-item-meta">
                    <span class="article-item-date">{{ relatedArticle.date }}</span>
                    <span class="article-item-readmore">阅读全文 ></span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 如果没有相关文章，显示默认内容 -->
            <div class="related-articles" v-else>
              <div class="no-articles">
                <p>暂无其他{{ articleType }}相关文章</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowBackOutline } from '@vicons/ionicons5'

// 获取路由参数
const route = useRoute()
console.log(route.params, `看一下route====> (来自 /article/[slug].vue)`)
console.log(route.path, `当前路径====>`)

// 使用计算属性来响应路由变化
const slug = computed(() => route.params.slug)

// 检查slug是否有效
watch(slug, (newSlug) => {
  if (!newSlug) {
    throw createError({
      statusCode: 404,
      message: '文章不存在'
    })
  }
}, { immediate: true })

console.log(slug.value, "看一下slug参数")

// 根据slug从content集合中查找文章，使用path方式，添加key来确保路由变化时重新获取
const { data: article } = await useAsyncData(`article-${slug.value}`, async () => {
  try {
    console.log(`正在从content集合查找文章: /${slug.value}`)
    return await queryCollection('content').path(`/${slug.value}`).first()
  } catch (error) {
    console.error('获取文章时出错:', error)
    return null
  }
}, {
  watch: [slug] // 监听slug变化
})

console.log(article.value, "看一下文章数据")

// 如果文章不存在，抛出404错误
if (!article.value) {
  throw createError({
    statusCode: 404,
    message: '文章不存在'
  })
}

// 从文章数据中提取信息，使用计算属性来响应数据变化
const articleTitle = computed(() => article.value?.title || '')
const articleDate = computed(() => article.value?.date || '')
const articleType = computed(() => article.value?.type || '')

// 获取同类型的相关文章，添加key来确保路由变化时重新获取
const { data: relatedArticles } = await useAsyncData(`related-articles-${slug.value}`, async () => {
  try {
    if (!article.value) return []
    
    console.log(`正在获取${article.value.type}类型的相关文章`)
    const allPosts = await queryCollection('content').order('date', 'DESC').all()
    
    // 过滤出同类型且不是当前文章的文章
    const filteredPosts = allPosts.filter(post => 
      post.type === article.value.type && post.path !== article.value.path
    )
    
    // 限制显示数量，最多5篇
    const limitedPosts = filteredPosts.slice(0, 5)
    
    console.log(limitedPosts, `找到${limitedPosts.length}篇${article.value.type}类型相关文章`)
    
    return limitedPosts.map(post => ({
      title: post.title || '',
      description: post.description || '',
      date: post.date || '',
      path: post.path || '',
      slug: post.slug || '',
      subTitle: post.subTitle || ''
    }))
  } catch (error) {
    console.error('获取相关文章时出错:', error)
    return []
  }
}, {
  watch: [article] // 监听article变化
})

// 返回上一页
const goBack = () => {
  // 使用Nuxt的useRouter进行客户端路由导航
  const router = useRouter()
  
  // 检查是否在客户端环境
  if (process.client && typeof window !== 'undefined') {
    // 在客户端使用浏览器历史记录
    if (window.history.length > 1) {
      router.back()
    } else {
      // 如果没有历史记录，根据文章类型返回对应页面
      if (article.value?.type === 'clearance') {
        navigateTo('/knowledge')
      } else {
        navigateTo('/knowledge')
      }
    }
  } else {
    // 在服务端直接导航到知识库页面
    navigateTo('/knowledge')
  }
}

// 处理横幅点击
const handleBannerClick = () => {
  // 这里可以跳转到相关页面或显示更多信息
  console.log('点击了推荐横幅')
  // 可以添加具体的跳转逻辑，比如：
  // navigateTo('/article/cheap-overruns-guide')
}

// 处理相关文章点击
const handleRelatedArticleClick = (relatedArticle) => {
  console.log('点击了相关文章:', relatedArticle)
  
  // 跳转到相关文章页面
  if (relatedArticle.path) {
    navigateTo(`/article${relatedArticle.path}`)
  } else {
    console.error('相关文章路径不存在')
  }
}

// 设置页面标题，使用计算属性来响应数据变化
useHead({
  title: computed(() => `${articleTitle.value} - 货清清`)
})
</script>

<style scoped>
.article-detail-page {
  padding: 2rem 0;
  /* min-height: 100vh; */
  background-color: #f9fafb;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.back-button {
  margin-bottom: 1.5rem;
}

.main-layout {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.article-content {
  flex: 1;
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 2rem;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

.sidebar {
  width: 300px;
  flex-shrink: 0;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

.sidebar-content {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.sidebar-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1.5rem;
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 10;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.featured-banner {
  background: linear-gradient(135deg, #f97316, #ea580c);
  border-radius: 0.5rem;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.featured-banner:hover {
  transform: translateY(-2px);
}

.banner-content {
  text-align: center;
}

.banner-title {
  font-size: 1.25rem;
  font-weight: bold;
  color: white;
  margin-bottom: 0.5rem;
}

.banner-subtitle {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.4;
}

.related-articles {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.article-item {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  margin-bottom: 1rem;
}

.article-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.article-item-header {
  background: linear-gradient(135deg, #f97316, #ea580c);
  padding: 0.75rem 1rem;
  color: white;
}

.article-item-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: white;
  margin: 0;
  line-height: 1.3;
}

.article-item-body {
  padding: 1rem;
}

.article-item-subtitle {
  font-size: 0.8rem;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.article-item-desc {
  font-size: 0.75rem;
  color: #6b7280;
  line-height: 1.4;
  margin: 0 0 0.75rem 0;
}

.article-item-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
}

.article-item-date {
  font-size: 0.7rem;
  color: #9ca3af;
}

.article-item-readmore {
  font-size: 0.75rem;
  color: #1f2937;
  font-weight: 500;
}

.no-articles {
  text-align: center;
  padding: 2rem 1rem;
  color: #6b7280;
}

.no-articles p {
  margin: 0;
  font-size: 0.875rem;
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

/* 响应式设计 */
@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }
  
  .main-layout {
    flex-direction: column;
    gap: 1rem;
  }
  
  .sidebar {
    width: 100%;
    order: -1; /* 在移动设备上将侧边栏放在主内容上方 */
  }
  
  .article-content {
    padding: 1.5rem;
  }
  
  .sidebar-content {
    padding: 1rem;
  }
  
  .featured-banner {
    padding: 1rem;
  }
  
  .banner-title {
    font-size: 1.125rem;
  }
  
  .banner-subtitle {
    font-size: 0.8rem;
  }
  
  .article-item {
    padding: 0.75rem;
  }
  
  .article-item-title {
    font-size: 0.8rem;
  }
  
  .article-item-desc {
    font-size: 0.7rem;
  }
  
  .article-item-header {
    padding: 0.5rem 0.75rem;
  }
  
  .article-item-body {
    padding: 0.75rem;
  }
  
  .article-item-title {
    font-size: 0.8rem;
  }
  
  .article-item-subtitle {
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .article-detail-page {
    padding: 1rem 0;
  }
  
  .back-button {
    margin-bottom: 1rem;
  }
  
  .article-content {
    padding: 1rem;
  }
  
  .sidebar-content {
    padding: 0.75rem;
  }
  
  .article-title {
    font-size: 1.5rem;
  }
  
  .sidebar-title {
    font-size: 1rem;
  }
}

</style>
