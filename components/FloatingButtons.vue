<template>
  <div class="floating-buttons">
    <div class="floating-item" @click="handleMobileView">
      <div class="floating-icon">📱</div>
      <div class="floating-text">手机看货</div>
    </div>
    
    <div class="floating-item" @click="handleContact">
      <div class="floating-icon">🎧</div>
      <div class="floating-text">联系客服</div>
    </div>
    
    <div class="floating-item" @click="scrollToTop" v-show="showBackToTop">
      <div class="floating-icon">↑</div>
      <div class="floating-text">回到顶部</div>
    </div>
  </div>
</template>

<script setup>
const showBackToTop = ref(false)

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

function handleScroll() {
  showBackToTop.value = window.scrollY > 300
}

function handleMobileView() {
  // 手机看货功能
  console.log('手机看货')
}

function handleContact() {
  // 联系客服功能
  console.log('联系客服')
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>

<style scoped>
.floating-buttons {
  @apply fixed right-4 top-1/2 transform -translate-y-1/2 z-50 flex flex-col space-y-3;
}

.floating-item {
  @apply bg-white shadow-lg rounded-lg p-3 cursor-pointer hover:shadow-xl transition-all duration-200 flex flex-col items-center space-y-1 min-w-[80px];
}

.floating-item:hover {
  @apply bg-red-50;
}

.floating-icon {
  @apply text-xl;
}

.floating-text {
  @apply text-xs text-gray-600 font-medium;
}
</style>
