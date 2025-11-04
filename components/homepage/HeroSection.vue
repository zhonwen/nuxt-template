<template>
  <section class="hero-video">
    <video
      class="hero-video-element"
      src=""
      controls
      preload="metadata"
      poster="/images/logo.jpg"
    >
      您的浏览器不支持视频播放
    </video>
  </section>
  
</template>

<script setup>
// 保持空脚本，视频由静态资源提供。后续可改为 props 传入 URL
</script>

<style lang="scss" scoped>
// 导入变量和mixins
@use "@/assets/scss/_variables" as *;

.hero-video {
  width: 100%;
  height: 1080px;
  background: #000;
  display: flex;
}

.hero-video-element {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
