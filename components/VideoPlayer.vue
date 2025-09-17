<template>
  <n-modal
    v-model:show="visible"
    :mask-closable="true"
    :close-on-esc="true"
    preset="card"
    :style="{ width: '95vw', maxWidth: '1200px' }"
    :header-style="{ display: 'none', padding: '0' }"
    :body-style="{ padding: '0', background: 'transparent' }"
    :content-style="{ padding: '0' }"
    :auto-focus="false"
    :trap-focus="false"
    :mask-style="{ background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(8px)' }"
  >
    <div class="video-player">
      <!-- 顶部工具栏 -->
      <div class="toolbar">
        <div class="toolbar-left">
          <div class="video-info">
            <n-icon size="16" color="#fff">
              <VideocamOutline />
            </n-icon>
            <span>{{ videoTitle }}</span>
          </div>
        </div>
        
        <div class="toolbar-right">
          <div class="toolbar-btn" @click="downloadVideo" title="下载视频">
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
      
      <!-- 视频容器 -->
      <div class="video-container">
        <video
          ref="videoRef"
          :src="videoUrl"
          class="video-element"
          controls
          preload="metadata"
          @loadstart="onLoadStart"
          @loadeddata="onLoadedData"
          @error="onError"
          @play="onPlay"
          @pause="onPause"
          @ended="onEnded"
        >
          您的浏览器不支持视频播放
        </video>
        
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-overlay">
          <n-spin size="large" />
          <p>视频加载中...</p>
        </div>
        
        <!-- 错误状态 -->
        <div v-if="error" class="error-overlay">
          <n-icon size="48" color="#ccc">
            <VideocamOutline />
          </n-icon>
          <p>视频加载失败</p>
          <n-button size="small" @click="retry">重试</n-button>
        </div>
        
        <!-- 播放按钮覆盖层 -->
        <div 
          v-if="!playing && !loading && !error" 
          class="play-overlay"
          @click="playVideo"
        >
          <div class="play-button">
            <n-icon size="64" color="white">
              <PlayOutline />
            </n-icon>
          </div>
        </div>
      </div>
      
      <!-- 底部控制栏 -->
      <div class="control-bar">
        <div class="control-info">
          <span v-if="duration" class="duration">{{ formatTime(duration) }}</span>
          <span v-if="videoSize" class="file-size">{{ formatFileSize(videoSize) }}</span>
        </div>
        
        <div class="control-actions">
          <n-button 
            :type="playing ? 'error' : 'primary'" 
            size="small"
            @click="togglePlay"
            :loading="loading"
          >
            {{ playing ? '暂停' : '播放' }}
          </n-button>
          
          <n-button size="small" @click="toggleMute">
            {{ muted ? '取消静音' : '静音' }}
          </n-button>
          
          <n-button size="small" @click="toggleFullscreen">
            全屏
          </n-button>
        </div>
      </div>
    </div>
  </n-modal>
</template>

<script setup>
import { CloseOutline, PlayOutline, VideocamOutline, DownloadOutline } from '@vicons/ionicons5'

// Props
const props = defineProps({
  videoUrl: {
    type: String,
    required: true
  },
  title: {
    type: String,
    default: '视频播放'
  }
})

// Emits
const emit = defineEmits(['close', 'play', 'pause', 'ended'])

// 响应式数据
const visible = ref(false)
const loading = ref(false)
const error = ref(false)
const playing = ref(false)
const muted = ref(false)
const duration = ref(0)
const videoSize = ref(0)

// Refs
const videoRef = ref(null)

// 计算属性
const videoTitle = computed(() => props.title)

// 方法
const playVideo = () => {
  if (videoRef.value) {
    videoRef.value.play()
  }
}

const togglePlay = () => {
  if (videoRef.value) {
    if (playing.value) {
      videoRef.value.pause()
    } else {
      videoRef.value.play()
    }
  }
}

const toggleMute = () => {
  if (videoRef.value) {
    videoRef.value.muted = !videoRef.value.muted
    muted.value = videoRef.value.muted
  }
}

const toggleFullscreen = () => {
  if (videoRef.value && process.client && typeof document !== 'undefined') {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      videoRef.value.requestFullscreen()
    }
  }
}

const retry = () => {
  error.value = false
  loading.value = true
  if (videoRef.value) {
    videoRef.value.load()
  }
}

const downloadVideo = () => {
  if (props.videoUrl && process.client && typeof document !== 'undefined') {
    const link = document.createElement('a')
    link.href = props.videoUrl
    link.download = `商品视频_${props.title || 'video'}.mp4`
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// 事件处理
const onLoadStart = () => {
  loading.value = true
  error.value = false
}

const onLoadedData = () => {
  loading.value = false
  error.value = false
  if (videoRef.value) {
    duration.value = videoRef.value.duration
    // 尝试获取视频大小（如果可能）
    if (videoRef.value.videoWidth && videoRef.value.videoHeight) {
      videoSize.value = videoRef.value.videoWidth * videoRef.value.videoHeight
    }
  }
}

const onError = () => {
  loading.value = false
  error.value = true
}

const onPlay = () => {
  playing.value = true
  emit('play')
}

const onPause = () => {
  playing.value = false
  emit('pause')
}

const onEnded = () => {
  playing.value = false
  emit('ended')
}

const close = () => {
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.currentTime = 0
  }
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
    case ' ':
      e.preventDefault()
      togglePlay()
      break
    case 'm':
    case 'M':
      toggleMute()
      break
    case 'f':
    case 'F':
      toggleFullscreen()
      break
  }
}

// 生命周期
onMounted(() => {
  if (process.client && typeof document !== 'undefined') {
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (process.client && typeof document !== 'undefined') {
    document.removeEventListener('keydown', handleKeydown)
  }
})

// 监听props变化
watch(() => props.videoUrl, (newUrl) => {
  if (newUrl && videoRef.value) {
    loading.value = true
    error.value = false
    playing.value = false
  }
})

// 暴露方法
defineExpose({
  open: () => {
    visible.value = true
    loading.value = true
    error.value = false
    playing.value = false
  },
  close,
  play: playVideo,
  pause: () => {
    if (videoRef.value) {
      videoRef.value.pause()
    }
  }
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
  padding: 0 !important;
}

:deep(.n-modal .n-card__footer) {
  padding: 0 !important;
}

.video-player {
  position: relative;
  background: transparent;
  overflow: hidden;
  min-height: 400px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(10px);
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
    .video-info {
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
      max-width: 300px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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

.video-container {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  background: rgba(255, 255, 255, 0.02);
  margin: 0 20px;
}

.video-element {
  width: 100%;
  height: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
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

.play-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: background-color 0.3s;
  
  &:hover {
    background: rgba(0, 0, 0, 0.5);
  }
}

.play-button {
  width: 100px;
  height: 100px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    transform: scale(1.1);
    background: rgba(0, 0, 0, 0.8);
  }
}

.control-bar {
  padding: 20px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.control-info {
  display: flex;
  gap: 16px;
  color: white;
  font-size: 14px;
  
  .duration {
    background: rgba(255, 255, 255, 0.1);
    padding: 6px 12px;
    border-radius: 16px;
    backdrop-filter: blur(10px);
  }
  
  .file-size {
    background: rgba(255, 255, 255, 0.1);
    padding: 6px 12px;
    border-radius: 16px;
    backdrop-filter: blur(10px);
  }
}

.control-actions {
  display: flex;
  gap: 12px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .video-player {
    max-height: 70vh;
  }
  
  .video-element {
    max-height: 50vh;
  }
  
  .play-button {
    width: 60px;
    height: 60px;
  }
  
  .close-btn {
    width: 36px;
    height: 36px;
    top: 12px;
    right: 12px;
  }
  
  .video-info {
    padding: 12px;
  }
  
  .video-title {
    font-size: 16px;
  }
  
  .video-meta {
    flex-direction: column;
    gap: 4px;
  }
  
  .control-buttons {
    padding: 12px;
    flex-wrap: wrap;
  }
}
</style>
