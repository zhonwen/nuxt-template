<template>
  <div class="about-page">
    <div class="container">
      <h1 class="page-title">关于我们</h1>
      <div class="content-placeholder">
        <p>关于我们页面内容将在这里显示</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// 关于我们页面逻辑
// 设置页面标题
useHead({
  title: '关于我们'
})
</script>

<style scoped>
.about-page {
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

.content-placeholder {
  text-align: center;
  color: #6b7280;
  padding: 5rem 0;
}
</style>
