<template>
  <button 
    :class="buttonClass" 
    :disabled="disabled"
    @click="handleClick"
  >
    <span>{{ text }}</span>
  </button>
</template>

<script setup>
/**
 * ActionButton 组件 - 可复用的操作按钮组件
 * 支持自定义样式变体和点击事件
 * 
 * @param {string} text - 按钮文字（必填）
 * @param {string} variant - 按钮样式变体：'primary' | 'secondary' | 'outline'（默认：'primary'）
 * @param {boolean} disabled - 是否禁用按钮（默认：false）
 * @param {string} size - 按钮尺寸：'small' | 'medium' | 'large'（默认：'medium'）
 */
const props = defineProps({
  text: {
    type: String,
    required: true
  },
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  }
})

// 定义事件
const emit = defineEmits(['click'])

/**
 * 处理按钮点击事件
 */
function handleClick() {
  if (!props.disabled) {
    emit('click')
  }
}

/**
 * 计算按钮的 CSS 类名
 */
const buttonClass = computed(() => {
  return [
    'action-btn',
    `action-btn--${props.variant}`,
    `action-btn--${props.size}`,
    {
      'action-btn--disabled': props.disabled
    }
  ]
})
</script>

<style scoped>
/* 基础按钮样式 */
.action-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: none;
  border-radius: 0.375rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
  text-decoration: none;
  outline: none;
}

/* 尺寸变体 */
.action-btn--small {
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
}

.action-btn--medium {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.action-btn--large {
  padding: 0.70rem 1.5rem;
  font-size: 0.875rem;
}

/* 主要样式变体 */
.action-btn--primary {
  background-color: #EF4444;
  color: white;
}

.action-btn--primary:hover:not(.action-btn--disabled) {
  background-color: #dc2626;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(239, 68, 68, 0.3);
}

.action-btn--primary:active:not(.action-btn--disabled) {
  transform: translateY(0);
}

/* 次要样式变体 */
.action-btn--secondary {
  background-color: #f3f4f6;
  color: #374151;
  border: 1px solid #d1d5db;
}

.action-btn--secondary:hover:not(.action-btn--disabled) {
  background-color: #e5e7eb;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.action-btn--secondary:active:not(.action-btn--disabled) {
  transform: translateY(0);
}

/* 轮廓样式变体 */
.action-btn--outline {
  background-color: transparent;
  color: #EF4444;
  border: 1px solid #EF4444;
}

.action-btn--outline:hover:not(.action-btn--disabled) {
  background-color: #EF4444;
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(239, 68, 68, 0.3);
}

.action-btn--outline:active:not(.action-btn--disabled) {
  transform: translateY(0);
}

/* 禁用状态 */
.action-btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

.action-btn--disabled:hover {
  transform: none !important;
  box-shadow: none !important;
}
</style>
