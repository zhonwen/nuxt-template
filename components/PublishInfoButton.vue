<template>
  <div class="publish-info-container">
    <ActionButton
    
      :text="buttonTitle"
      variant="primary"
      size="large"
      @click="togglePublishModal"
      @mouseenter="showPublishPreview"
      @mouseleave="hidePublishPreview"
      class="publish-info-btn"
    />
    
    <!-- 悬停提示框 -->
    <div 
      class="publish-tooltip" 
      :style="tooltipStyle"
      v-if="showPublishTooltip"
    >
      <img :src="imageSrc" :alt="imageAlt" class="tooltip-image">
    </div>
    
    <!-- 图片预览弹窗 -->
    <div v-if="showPublishModal" class="publish-modal-overlay" @click="closePublishModal">
      <div class="publish-modal-content" @click.stop>
        <img :src="imageSrc" :alt="imageAlt" class="modal-image">
        <button class="close-btn" @click="closePublishModal">×</button>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * PublishInfoButton 组件 - 发布信息按钮组件
 * 集成ActionButton和发布信息预览功能
 * 
 * @param {string} buttonTitle - 按钮文字（必填）
 * @param {string} imageSrc - 预览图片路径（默认：fbxx-code.png）
 * @param {string} imageAlt - 图片alt文本（默认：发布信息）
 * @param {boolean} enableHover - 是否启用悬停预览（默认：true）
 * @param {boolean} enableClick - 是否启用点击弹窗（默认：true）
 */
const props = defineProps({
  buttonTitle: {
    type: String,
    required: true
  },
  imageSrc: {
    type: String,
    default: ''
  },
  imageAlt: {
    type: String,
    default: '发布信息'
  },
  enableHover: {
    type: Boolean,
    default: true
  },
  enableClick: {
    type: Boolean,
    default: true
  }
})

// 发布信息预览状态管理
const showPublishTooltip = ref(false)
const showPublishModal = ref(false)
const tooltipStyle = ref({})

// 显示发布信息预览（hover功能）
function showPublishPreview(event) {
  if (!props.enableHover) return
  
  console.log('显示发布信息预览')
  
  // 获取按钮的位置
  const button = event.currentTarget
  const rect = button.getBoundingClientRect()
  
  // 计算提示框位置（向下显示）
  const top = rect.bottom + 10 // 按钮下方10px
  const left = rect.left + rect.width / 2 // 按钮中心位置
  
  tooltipStyle.value = {
    top: `${top}px`,
    left: `${left}px`,
    transform: 'translateX(-50%)'
  }
  
  showPublishTooltip.value = true
}

// 隐藏发布信息预览（鼠标离开）
function hidePublishPreview() {
  if (!props.enableHover) return
  
  console.log('隐藏发布信息预览')
  showPublishTooltip.value = false
}

// 切换发布信息预览（点击功能）
function togglePublishModal() {
  if (!props.enableClick) return
  
  showPublishModal.value = !showPublishModal.value
}

// 关闭发布信息弹窗
function closePublishModal() {
  showPublishModal.value = false
}

// 暴露方法给父组件
defineExpose({
  openModal: () => { showPublishModal.value = true },
  closeModal: closePublishModal,
  toggleModal: togglePublishModal
})
</script>

<style scoped>
.publish-info-container {
  position: relative;
  display: inline-block;
}

.publish-info-btn {
  /* ActionButton的样式继承，可以在这里添加自定义样式 */
  display: inline-block;
}

/* 悬停提示框基础样式 - 只显示图片 */
.publish-tooltip {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  z-index: 99999;
  animation: fadeInDown 0.3s ease;
}

.tooltip-image {
  width: 250px;
  /* height: 150px; */
  border-radius: 8px;
  object-fit: contain;
  display: block;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

/* 图片预览弹窗样式 */
.publish-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease;
}

.publish-modal-content {
  position: relative;
  max-width: 90%;
  max-height: 90%;
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.modal-image {
  max-width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 4px;
}

.close-btn {
  position: absolute;
  top: 10px;
  right: 15px;
  background: none;
  border: none;
  font-size: 24px;
  color: #666;
  cursor: pointer;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #f0f0f0;
  color: #333;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
</style>
