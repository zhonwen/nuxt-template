<template>
  <div class="article-list">
    <div class="articles-grid">
      <div 
        v-for="article in articles" 
        :key="article.title"
        class="article-item"
        @click="navigateToArticle(article)"
      >
        <div class="article-card">
          <!-- 顶部标题区域 -->
          <div class="article-header">
            <h3 class="article-main-title">{{ article.title }}</h3>
          </div>
          
          <!-- 底部内容区域 -->
          <div class="article-content">
            <h4 class="article-subtitle">{{ article.subTitle }}</h4>
            <div class="article-description">{{ article.description }}</div>
            <span class="article-date">{{ article.date }}</span>
            <div class="article-footer">
              <span class="read-more">阅读全文 ></span>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { DocumentTextOutline } from '@vicons/ionicons5'

/**
 * ArticleList 组件 - 文章列表组件
 * 支持根据文章类型显示不同分类的文章
 * 
 * @param {string} type - 文章类型：'找货' | '清货'（默认：'找货'）
 */
const props = defineProps({
  type: {
    type: String,
    default: '找货',
    validator: (value) => ['找货', '清货'].includes(value)
  }
})

// 从content集合中获取所有文章，然后通过JavaScript过滤
let allPosts = []
try {
  allPosts = await queryCollection('content').order('date', 'DESC').all()
  console.log(allPosts, `看一下所有文章`)
  
  // 通过JavaScript过滤出指定类型的文章
  allPosts = allPosts.filter(post => post.type === props.type)
  console.log(allPosts, `看一下${props.type}类型的文章`)
} catch (error) {
  console.error(`获取文章时出错:`, error)
  allPosts = []
}

// 处理文章数据，提取需要的字段
const articles = allPosts.map(post => ({
  title: post.title || '',
  description: post.description || '',
  date: post.date || '',
  path: post.path || '',
  slug: post.slug || '',
  subTitle: post.subTitle || post.meta?.subTitle || ''
})) || []

// 导航到文章详情页
const navigateToArticle = (item) => {
  console.log(item, `item`)
  navigateTo(`/article${item.path}`)
}
</script>

<style scoped>
.article-list {
  width: 100%;
  margin-top: 20px;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  min-width: 0; /* 防止网格收缩 */
}

.article-item {
  cursor: pointer;
  transition: all 0.3s;
}

.article-item:hover {
  transform: translateY(-2px);
}

.article-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  height: 280px;
  display: flex;
  flex-direction: column;
  transition: all 0.3s;
  overflow: hidden;
}

.article-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

/* 顶部标题区域 - 橙色背景 */
.article-header {
  background-color: #fb6c41;
  font-size: 25px;
  font-weight: bold;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  
}

.article-main-title {
  color: white;
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  margin: 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 底部内容区域 - 白色背景 */
.article-content {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: white;
}

.article-subtitle {
  color: #000000;
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 10px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-description {
  color: #666666;
  font-size: 13px;
  margin: 0 0 10px 0;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.5;
}

.article-footer {
  margin-top: 10px;
  text-align: left;
}

.read-more {
  color: #000000;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.read-more:hover {
  color: #ff8c69;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .articles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .articles-grid {
    grid-template-columns: 1fr;
  }
  
  .article-card {
    height: auto;
    min-height: 240px;
  }
}
</style>
