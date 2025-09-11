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
  width: 100%;
}

.list-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 1.5rem;
  text-align: center;
}

.articles-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  min-width: 0; /* 防止网格收缩 */
}

.article-item {
  cursor: pointer;
  transition: all 0.3s;
}

.article-item:hover {
  transform: scale(1.05);
}

.article-card {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid #e5e7eb;
  padding: 1.5rem;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s;
}

.article-card:hover {
  border-color: #93c5fd;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.article-icon {
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
}

.article-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.article-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-description {
  color: #4b5563;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  color: #6b7280;
}

.article-date {
  background-color: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
}

</style>
