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
</script>

<style scoped>
.clearance-page {
  @apply py-16;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.page-title {
  @apply text-3xl font-bold text-center mb-8 text-gray-800;
}

.page-intro {
  @apply text-center mb-12;
}

.intro-text {
  @apply text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed;
}
</style>
