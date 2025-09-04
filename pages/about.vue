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
</script>

<style scoped>
.about-page {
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

.content-placeholder {
  @apply text-center text-gray-500 py-20;
}
</style>
