<template>
  <ClientOnly>
    <div class="floating-buttons">
      <n-popover trigger="hover" placement="left-start">
        <template #trigger>
          <div
            class="floating-item"
            @click="handleMobileView"
            @mouseenter="hoveredItem = 'mobile'"
            @mouseleave="hoveredItem = null"
          >
            <n-icon
              :component="Phone24Regular"
              size="36"
              :color="hoveredItem === 'mobile' ? '#F6535D' : '#4B5563'"
            />
            <div class="floating-text">手机看货</div>
          </div>
        </template>
        <img src="@/assets/images/smkh-code.png" style="width: 180px" />
      </n-popover>

      <n-popover trigger="hover" placement="left-start">
        <template #trigger>
          <div
            class="floating-item"
            @click="handleContact"
            @mouseenter="hoveredItem = 'contact'"
            @mouseleave="hoveredItem = null"
          >
            <n-icon
              :component="Headset16Regular"
              size="36"
              :color="hoveredItem === 'contact' ? '#F6535D' : '#4B5563'"
            />
            <div class="floating-text">联系客服</div>
          </div>
        </template>
        <img src="@/assets/images/gf-kf.png" style="width: 180px" />
      </n-popover>

      <div
        class="floating-item"
        @click="scrollToTop"
        v-show="showBackToTop"
        @mouseenter="hoveredItem = 'top'"
        @mouseleave="hoveredItem = null"
      >
        <n-icon
          :component="ArrowUpload16Regular"
          size="36"
          :color="hoveredItem === 'top' ? '#F6535D' : '#4B5563'"
        />
        <div class="floating-text">回到顶部</div>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup>
import {
  Phone24Regular,
  ArrowUpload16Regular,
  Headset16Regular,
} from "@vicons/fluent";

const showBackToTop = ref(false);
const hoveredItem = ref(null);

onMounted(() => {
  // 确保在客户端环境才添加事件监听器
  if (process.client && typeof window !== 'undefined') {
    window.addEventListener("scroll", handleScroll);
  }
});

onUnmounted(() => {
  // 确保在客户端环境才移除事件监听器
  if (process.client && typeof window !== 'undefined') {
    window.removeEventListener("scroll", handleScroll);
  }
});

function handleScroll() {
  // 确保在客户端环境才访问window对象
  if (process.client && typeof window !== 'undefined') {
    showBackToTop.value = window.scrollY > 300;
  }
}

function handleMobileView() {
  // 手机看货功能
  console.log("手机看货");
}

function handleContact() {
  // 联系客服功能
  console.log("联系客服");
}

function scrollToTop() {
  if (process.client && typeof window !== 'undefined') {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
}
</script>

<style scoped>
.floating-buttons {
  position: fixed;
  right: 1.5rem;
  top: 80%;
  transform: translateY(-80%);
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.floating-item {
  background-color: white;
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  border-radius: 0.5rem;
  padding: 0.75rem;
  cursor: pointer;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  min-width: 80px;
}

.floating-item:hover {
  box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1),
    0 8px 10px -6px rgb(0 0 0 / 0.1);
}

.floating-icon {
  font-size: 1.25rem;
}

.floating-text {
  font-size: 0.8rem;
  color: #4b5563;
  font-weight: 500;
}

.floating-item:hover .floating-text {
  color: #f6535d;
}
</style>
