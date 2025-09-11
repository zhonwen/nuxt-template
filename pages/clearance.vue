<template>
  <div class="clearance-page">
    <div class="container">
      <h1 class="page-title">清货指南</h1>
      
      <!-- 页面介绍 -->
      <div class="page-intro">
        <p class="intro-text">
          欢迎来到清货指南页面！这里为您提供详细的商城购物网站项目介绍和相关技术文档，
          帮助您更好地了解我们的产品和服务。
        </p>
      </div>

      <!-- 文章列表组件 -->
      <ArticleList />
    </div>
  </div>
</template>

<script setup>
// 清货指南页面逻辑
// 设置页面标题
useHead({
  title: '清货指南'
})
</script>

<style scoped>
.clearance-page {
  padding: 4rem 0;
}

.container {
  max-width: 1200px;
  min-width: 1200px; /* 确保最小宽度 */
  margin: 0 auto;
  padding: 0 20px;
}

.page-title {
  font-size: 1.875rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2rem;
  color: #1f2937;
}

.page-intro {
  text-align: center;
  margin-bottom: 3rem;
}

.intro-text {
  font-size: 1.125rem;
  color: #4b5563;
  max-width: 48rem;
  margin: 0 auto;
  line-height: 1.625;
}
</style>
