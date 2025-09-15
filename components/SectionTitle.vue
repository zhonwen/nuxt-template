<template>
  <div class="section-title">
    <!-- 左侧标题区域 -->
    <div class="title-section">
      <div class="title-wrapper">
        <div class="title-icon"></div>
        <h3 class="title">{{ title }}</h3>
      </div>
      <p v-if="description" class="description">{{ description }}</p>
    </div>
    
    <!-- 右侧按钮区域 -->
    <div v-if="buttonText" class="button-section">
      <n-popover trigger="hover" placement="bottom">
            <template #trigger>
              <ActionButton
                :text="buttonText"
                variant="primary"
              />
            </template>
            <img
              src="@/assets/images/smkh-code.png"
              style="width: 180px;"
            />
          </n-popover>
      <!-- <PublishInfoButton 
          :button-title="buttonText" 
          :image-src="SMKHImageSrc"
          image-alt="buttonText" 
        /> -->
    </div>
  </div>
</template>

<script setup>
import SMKHImageSrc from '@/assets/images/smkh-code.png'
import FBXXImageSrc from '@/assets/images/fbxx-code.png'

const publicImgSrc = ref('')
/**
 * SectionTitle 组件 - 统一的区块标题组件
 * 使用货源信息部分的样式设计，支持自定义文案内容
 * 
 * @param {string} title - 主标题文字（必填）
 * @param {string} description - 描述文字（可选）
 * @param {string} buttonText - 按钮文字（可选，不传则不显示按钮）
 */
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  buttonText: {
    type: String,
    default: ''
  }
})

onMounted(() => {
  console.log(props.buttonText, "看一下按钮文字")
//  if (buttonText.) {
  
//  }
})

// 定义事件，当按钮被点击时触发
const emit = defineEmits(['button-click'])

/**
 * 处理按钮点击事件
 * 向父组件发送点击事件
 */
function handleButtonClick() {
  emit('button-click')
}
</script>

<style scoped>
/* 主容器样式 */
.section-title {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}

/* 左侧标题区域 */
.title-section {
  flex: 1;
}

/* 标题包装器 */
.title-wrapper {
  display: flex;
  height: 20px;
  margin-bottom: 0.5rem;
}

/* 红色竖线装饰 */
.title-icon {
  width: 4px;
  height: 22px;
  border-radius: 15px;
  background-color: #EF4444;
  flex-shrink: 0; /* 防止压缩 */
}

/* 主标题样式 */
.title {
  margin: 0;
  margin-left: 8px;
  font-size: 1.2rem;
  line-height: 20px;
  font-weight: bold;
  color: #1f2937;
}

/* 描述文字样式 */
.description {
  margin: 0;
  color: #6b7280;
  font-size: 0.912rem;
  font-weight: 400;
  line-height: 1.4;
  text-align: left;
}

/* 右侧按钮区域 */
.button-section {
  margin-left: 1rem;
  flex-shrink: 0; /* 防止按钮被压缩 */
}


</style>