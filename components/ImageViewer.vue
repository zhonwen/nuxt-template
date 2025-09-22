<template>
  <n-modal
    v-model:show="visible"
    :mask-closable="true"
    :close-on-esc="true"
    preset="card"
    :style="{ width: '95vw', maxWidth: '1400px', height: '90vh' }"
    :header-style="{ display: 'none', padding: '0' }"
    :body-style="{ padding: '0', background: 'transparent', height: '100%' }"
    :content-style="{ padding: '0', height: '100%' }"
    :auto-focus="false"
    :trap-focus="false"
    :mask-style="{ background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(8px)' }"
  >
    <div class="image-viewer">
      <!-- 顶部工具栏 -->
      <div class="toolbar">
        <div class="toolbar-left">
          <div class="image-counter">
            <n-icon size="16" color="#fff">
              <ImageOutline />
            </n-icon>
            <span>{{ currentIndex + 1 }} / {{ images.length }}</span>
          </div>
        </div>
        
        <div class="toolbar-right">
          <div class="toolbar-btn" @click="downloadImage" title="下载图片">
            <n-icon size="18" color="#fff">
              <DownloadOutline />
            </n-icon>
          </div>
          <div class="toolbar-btn" @click="close" title="关闭">
            <n-icon size="18" color="#fff">
              <CloseOutline />
            </n-icon>
          </div>
        </div>
      </div>
      
      <!-- 主图片区域 -->
      <div class="main-image-container">
        <img 
          :src="currentImageUrl" 
          :alt="`商品图片 ${currentIndex + 1}`"
          class="main-image"
          @load="onImageLoad"
          @error="onImageError"
        />
        
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-overlay">
          <n-spin size="large" />
          <p>加载中...</p>
        </div>
        
        <!-- 错误状态 -->
        <div v-if="error" class="error-overlay">
          <n-icon size="48" color="#ccc">
            <ImageOutline />
          </n-icon>
          <p>图片加载失败</p>
          <n-button size="small" @click="retryLoad">重试</n-button>
        </div>
        
        <!-- 导航按钮 -->
        <div v-if="images.length > 1" class="nav-buttons">
          <div 
            class="nav-btn prev-btn"
            :class="{ disabled: currentIndex === 0 }"
            @click="prevImage"
          >
            <n-icon size="24" color="white">
              <ChevronBackOutline />
            </n-icon>
          </div>
          
          <div 
            class="nav-btn next-btn"
            :class="{ disabled: currentIndex === images.length - 1 }"
            @click="nextImage"
          >
            <n-icon size="24" color="white">
              <ChevronForwardOutline />
            </n-icon>
          </div>
        </div>
      </div>
      
      <!-- 底部缩略图导航 -->
      <div v-if="images.length > 1" class="thumbnail-nav">
        <div class="thumbnail-scroll">
          <div 
            v-for="(img, index) in images" 
            :key="index"
            class="thumbnail-item"
            :class="{ active: index === currentIndex }"
            @click="setCurrentIndex(index)"
          >
            <img 
              :src="getThumbnailUrl(img)" 
              :alt="`缩略图 ${index + 1}`"
              class="thumbnail-image"
            />
            <div class="thumbnail-overlay">
              <n-icon size="12" color="white">
                <EyeOutline />
              </n-icon>
            </div>
          </div>
        </div>
      </div>
    </div>
  </n-modal>
</template>

<script setup>
import { CloseOutline, ImageOutline, ChevronBackOutline, ChevronForwardOutline, DownloadOutline, EyeOutline } from '@vicons/ionicons5'

// Props
const props = defineProps({
  images: {
    type: Array,
    default: () => []
  },
  initialIndex: {
    type: Number,
    default: 0
  }
})

// Emits
const emit = defineEmits(['close'])

// 响应式数据
const visible = ref(false)
const currentIndex = ref(0)
const loading = ref(false)
const error = ref(false)

// 计算属性
const currentImageUrl = computed(() => {
  if (props.images.length === 0) return ''
  const currentImg = props.images[currentIndex.value]
  return getImageUrl(currentImg)
})

// 方法
const getImageUrl = (img) => {
  if (img.type === 'video') {
    // 如果是视频，生成第一帧缩略图
    return `${img.fileId}?vframe/jpg/offset/0&imageMogr2/format/webp/thumbnail/!800x800r/gravity/Center/crop/800x800`
  }
  return img.fileId
}

const getThumbnailUrl = (img) => {
  if (img.type === 'video') {
    // 视频缩略图
    return `${img.fileId}?vframe/jpg/offset/0&imageMogr2/format/webp/thumbnail/!100x100r/gravity/Center/crop/100x100`
  }
  // 图片缩略图
  return `${img.fileId}?imageMogr2/format/webp/thumbnail/!100x100r/gravity/Center/crop/100x100`
}

const setCurrentIndex = (index) => {
  if (index >= 0 && index < props.images.length) {
    currentIndex.value = index
    loading.value = true
    error.value = false
  }
}

const prevImage = () => {
  if (currentIndex.value > 0) {
    setCurrentIndex(currentIndex.value - 1)
  }
}

const nextImage = () => {
  if (currentIndex.value < props.images.length - 1) {
    setCurrentIndex(currentIndex.value + 1)
  }
}

const onImageLoad = (event) => {
  loading.value = false
  error.value = false
  
  // 动态调整图片尺寸以充分利用容器空间
  if (event.target) {
    const img = event.target
    const container = img.parentElement
    if (container) {
      const containerRect = container.getBoundingClientRect()
      const imgAspectRatio = img.naturalWidth / img.naturalHeight
      const containerAspectRatio = containerRect.width / containerRect.height
      
      // 根据容器和图片的宽高比，选择最佳的显示方式
      if (imgAspectRatio > containerAspectRatio) {
        // 图片更宽，以宽度为准
        img.style.width = '100%'
        img.style.height = 'auto'
      } else {
        // 图片更高，以高度为准
        img.style.width = 'auto'
        img.style.height = '100%'
      }
    }
  }
}

const onImageError = () => {
  loading.value = false
  error.value = true
}

const retryLoad = () => {
  error.value = false
  loading.value = true
  // 重新加载当前图片
  if (process.client && typeof Image !== 'undefined') {
    const img = new Image()
    img.onload = () => {
      loading.value = false
      error.value = false
    }
    img.onerror = () => {
      loading.value = false
      error.value = true
    }
    img.src = currentImageUrl.value
  }
}

const downloadImage = () => {
  if (currentImageUrl.value && process.client && typeof document !== 'undefined') {
    const link = document.createElement('a')
    link.href = currentImageUrl.value
    link.download = `商品图片_${currentIndex.value + 1}.jpg`
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

const close = () => {
  visible.value = false
  emit('close')
}

// 键盘事件
const handleKeydown = (e) => {
  if (!visible.value) return
  
  switch (e.key) {
    case 'Escape':
      close()
      break
    case 'ArrowLeft':
      prevImage()
      break
    case 'ArrowRight':
      nextImage()
      break
  }
}

// 重新计算图片尺寸的函数
const recalculateImageSize = () => {
  if (process.client) {
    const img = document.querySelector('.main-image')
    const container = document.querySelector('.main-image-container')
    if (img && container) {
      const containerRect = container.getBoundingClientRect()
      const imgAspectRatio = img.naturalWidth / img.naturalHeight
      const containerAspectRatio = containerRect.width / containerRect.height
      
      if (imgAspectRatio > containerAspectRatio) {
        img.style.width = '100%'
        img.style.height = 'auto'
      } else {
        img.style.width = 'auto'
        img.style.height = '100%'
      }
    }
  }
}

// 生命周期
onMounted(() => {
  if (process.client && typeof document !== 'undefined') {
    document.addEventListener('keydown', handleKeydown)
    window.addEventListener('resize', recalculateImageSize)
  }
})

onUnmounted(() => {
  if (process.client && typeof document !== 'undefined') {
    document.removeEventListener('keydown', handleKeydown)
    window.removeEventListener('resize', recalculateImageSize)
  }
})

// 监听props变化
watch(() => props.images, (newImages) => {
  if (newImages.length > 0) {
    currentIndex.value = Math.min(props.initialIndex, newImages.length - 1)
    loading.value = true
    error.value = false
  }
}, { immediate: true })

// 暴露方法
defineExpose({
  open: (index = 0) => {
    currentIndex.value = Math.min(index, props.images.length - 1)
    visible.value = true
    loading.value = true
    error.value = false
  },
  close
})
</script>

<style scoped lang="scss">
// 覆盖 Naive UI Modal 的默认样式
:deep(.n-modal .n-card) {
  .n-card__content, .n-card__footer {
    padding: 0 !important;
  }
}

:deep(.n-modal .n-card__content) {
  background: transparent !important;
  padding: 0 !important;
}

:deep(.n-modal .n-card__footer) {
  padding: 0 !important;
}

// 更强制性的覆盖
:global(.n-modal .n-card .n-card__content) {
  padding: 0 !important;
}
:deep(.n-card__content) {
  background: transparent !important;
  display: flex;
  align-items: center;
}

:global(.n-modal .n-card .n-card__footer) {
  padding: 0 !important;
}

.image-viewer {
  position: relative;
  background: transparent;
  overflow: hidden;
  min-height: 500px;
  height: 90vh; /* 使用固定高度 */
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(10px);
  width: 100%;
}

.toolbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.8), transparent);
  
  .toolbar-left {
    .image-counter {
      display: flex;
      align-items: center;
      gap: 8px;
      color: white;
      font-size: 14px;
      font-weight: 500;
      background: rgba(255, 255, 255, 0.1);
      padding: 8px 12px;
      border-radius: 20px;
      backdrop-filter: blur(10px);
    }
  }
  
  .toolbar-right {
    display: flex;
    gap: 8px;
    
    .toolbar-btn {
      width: 36px;
      height: 36px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);
      
      &:hover {
        background: rgba(255, 255, 255, 0.2);
        transform: scale(1.05);
      }
    }
  }
}

.main-image-container {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  max-height: calc(90vh - 200px);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 8px;
  margin: 0 20px;
  overflow: hidden;
  width: calc(100% - 40px);
  /* 确保容器能够充分利用可用空间 */
  height: calc(90vh - 200px);
  margin-top: 65px;
}

.main-image {
  /* 初始样式，会被 JavaScript 动态调整 */
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  object-position: center;
  border-radius: 8px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease;
  display: block;
  
  &:hover {
    transform: scale(1.02);
  }
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  
  p {
    margin-top: 16px;
    font-size: 16px;
  }
}

.error-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #ccc;
  background: rgba(0, 0, 0, 0.5);
  
  p {
    margin: 16px 0;
    font-size: 16px;
  }
}

.thumbnail-nav {
  padding: 20px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
}

.thumbnail-scroll {
  display: flex;
  gap: 12px;
  justify-content: center;
  overflow-x: auto;
  padding: 8px 0;
  
  &::-webkit-scrollbar {
    height: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 2px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 2px;
  }
}

.thumbnail-item {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  border: 3px solid transparent;
  transition: all 0.3s ease;
  flex-shrink: 0;
  
  &.active {
    border-color: #1890ff;
    transform: scale(1.05);
    box-shadow: 0 8px 20px rgba(24, 144, 255, 0.3);
  }
  
  &:hover {
    border-color: rgba(255, 255, 255, 0.5);
    transform: scale(1.02);
  }
}

.thumbnail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.thumbnail-item:hover .thumbnail-overlay {
  opacity: 1;
}

.nav-buttons {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  pointer-events: none;
  padding: 0 20px;
}

.nav-btn {
  width: 48px;
  height: 48px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  pointer-events: auto;
  backdrop-filter: blur(10px);
  
  &:hover:not(.disabled) {
    background: rgba(0, 0, 0, 0.8);
    transform: scale(1.1);
  }
  
  &.disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .image-viewer {
    max-height: 70vh;
  }
  
  .main-image-container {
    margin: 0 10px;
    max-height: calc(70vh - 150px);
  }
  
  .main-image {
    max-width: 100%;
    max-height: 100%;
  }
  
  .thumbnail-nav {
    padding: 12px;
  }
  
  .thumbnail-item {
    width: 50px;
    height: 50px;
  }
  
  .nav-btn {
    width: 40px;
    height: 40px;
  }
  
  .close-btn {
    width: 36px;
    height: 36px;
    top: 12px;
    right: 12px;
  }
}
</style>
