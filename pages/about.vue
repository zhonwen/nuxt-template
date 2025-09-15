<template>
  <div class="about-page">
    <img src="@/assets/images/about-banner.png" alt="关于我们" class="about-image">
    <div class="container">
      <img src="@/assets/images/about-us.png" class="about-us">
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

<style scoped lang="scss">
.about-page {
  box-sizing: border-box;

  .about-image{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.container {
  padding:0 50px;
  max-width: 1200px;
  margin: 0 auto;
  margin-top: -10px;
  background-color: #ffffff;
  .about-us{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

</style>
