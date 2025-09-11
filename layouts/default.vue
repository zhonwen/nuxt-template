<template>
  <div class="layout">
    <NavBar />
    <div class="content-wrapper">
      <main class="main-content">
        <slot />
      </main>
      <PageFooter />
    </div>
    <FloatingButtons />
  </div>
</template>

<script setup>
// 默认布局逻辑
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding-top: 76.5px; /* 为固定导航栏留出空间 */
  background-color: #f9f9f9;
}
</style>
