<template>
  <div class="navbar">
    <div class="container">
      <!-- Logo -->
      <div class="logo" @click="handleOpen('/')">
        <img src="@/public/images/logo.png" alt="logo" class="logo-img">
        <span class="logo-text">天天货清清</span>
      </div>

      <!-- 导航菜单 -->
      <nav class="nav-menu">
        <div class="nav-item-taxt" v-for="(item, index) in menus" :key="index" :href="item.path"
          :class="['nav-item', { active: isMenuItemActive(item) }]" @click.prevent="handleOpen(item.path)">
          {{ item.name }}
        </div>
      </nav>

      <!-- 搜索框和按钮 -->
      <div class="search-section">
        <div class="search-box">
          <input type="text" placeholder="在2万+精选货源里搜索看看~" class="search-input" v-model="searchKeyword" />
          <button class="search-btn" @click="handleSearch">搜索</button>
        </div>
        <!-- 使用PublishInfoButton组件 -->
        <!-- <PublishInfoButton 
          button-title="发布信息" 
          :image-src="publishImageSrc"
          image-alt="发布信息" 
        /> -->
        <n-popover trigger="hover" placement="bottom">
            <template #trigger>
              <ActionButton
                text="发布信息"
                size="large"
                variant="primary"
              />
            </template>
            <img
              src="@/assets/images/fbxx-code.png"
              style="width: 180px;"
            />
          </n-popover>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const router = useRouter()

const searchKeyword = ref('')

// 引入发布信息图片
import publishImageSrc from '@/assets/images/fbxx-code.png'

// 页面加载时从URL参数恢复搜索框的值
onMounted(() => {
  if (route.query.searchList) {
    searchKeyword.value = route.query.searchList
  }
})

// 监听路由参数变化，同步更新搜索框
watch(() => route.query.searchList, (newSearchList) => {
  if (newSearchList) {
    searchKeyword.value = newSearchList
  } else {
    searchKeyword.value = ''
  }
})

// 发布信息功能已移至PublishInfoButton组件

const menus = [
  { name: "首页", path: "/" },
  { name: "精选货源", path: "/featured" },
  { name: "找货指南", path: "/guide" },
  { name: "清货指南", path: "/clearance" },
  { name: "批发市场", path: "/wholesale" },
  { name: "知识库", path: "/knowledge" },
  { name: "关于我们", path: "/about" }
]

function handleOpen(path) {
  navigateTo(path)
}

const isMenuItemActive = (item) => {
  return route.path === item.path
}

function handleSearch() {
  if (searchKeyword.value.trim()) {
    // 将搜索关键词作为searchList参数传递
    navigateTo(`/featured?searchList=${encodeURIComponent(searchKeyword.value)}`)
  } else {
    // 如果没有搜索关键词，跳转到featured页面但不带搜索参数
    navigateTo('/featured')
  }
}

// 发布信息相关函数已移至PublishInfoButton组件
</script>

<style scoped>
.navbar {
  z-index: 1100;
  background-color: white;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  overflow-x: auto; /* 允许横向滚动 */
  overflow-y: visible; /* 允许纵向溢出，确保提示框可见 */
}

.container {
  max-width: 1200px;
  min-width: 1200px; /* 确保最小宽度 */
  margin: 0 auto;
  height: 76.46px;
  display: flex;
  align-items: center;
  flex-shrink: 0; /* 防止容器被压缩 */
}

.logo {
  display: flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
  cursor: pointer;
}

.logo:hover {
  opacity: 0.8;
}

.logo-img {
  width: 30px;
  height: 30px;
}

.logo-text {
  font-size: 15px;
  font-weight: 400;
  color: #333;
}

.nav-menu {
  margin-left: 40px;
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0; /* 防止菜单被压缩 */
}

.nav-item {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  white-space: nowrap;
  cursor: pointer;
}

.nav-item:hover {
  color: #EF4444;
}

.nav-item.active {
  color: #EF4444;
}

.search-section {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: nowrap; /* 防止换行 */
  flex-shrink: 0; /* 防止搜索区域被压缩 */
}

.search-box {
  display: flex;
  align-items: center;
  overflow: hidden;
  flex-shrink: 0; /* 防止搜索框被压缩 */
  /* Safari 特定修复 */
  -webkit-align-items: center;
  -webkit-box-align: center;
}

.search-input {
  padding: 8px 12px;
  width: 240px;
  min-width: 240px; /* 确保搜索框最小宽度 */
  border-radius: 8px 0 0 8px;
  border-top: 1px solid #D1D5DB;
  border-left: 1px solid #D1D5DB;
  border-bottom: 1px solid #D1D5DB;
  border-right: 1px solid #fff;
  height: 36px; /* 统一高度 */
  line-height: 20px; /* 确保文字垂直居中 */
  outline: none;
  flex-shrink: 0; /* 防止输入框被压缩 */
  box-sizing: border-box; /* 确保边框计算正确 */
  vertical-align: top; /* Safari 对齐修复 */
  /* Safari 特定修复 */
  appearance: none; /* 标准属性 */
  -webkit-appearance: none; /* 移除 Safari 默认样式 */
  -webkit-border-radius: 8px 0 0 8px; /* Safari 圆角修复 */
  -webkit-box-sizing: border-box; /* Safari 盒模型修复 */
}

.search-btn {
  background-color: #EF4444;
  color: white;
  padding: 0 16px; /* 移除垂直 padding */
  border: 1px solid #EF4444;
  border-radius: 0 8px 8px 0;
  cursor: pointer;
  flex-shrink: 0; /* 防止按钮被压缩 */
  height: 36px; /* 与输入框相同高度 */
  line-height: 34px; /* 确保文字垂直居中 */
  box-sizing: border-box; /* 确保边框计算正确 */
  vertical-align: top; /* Safari 对齐修复 */
  font-size: 14px; /* 确保字体大小一致 */
  font-family: inherit; /* 继承字体 */
  /* Safari 特定修复 */
  appearance: none; /* 标准属性 */
  -webkit-appearance: none; /* 移除 Safari 默认样式 */
  -webkit-border-radius: 0 8px 8px 0; /* Safari 圆角修复 */
  -webkit-box-sizing: border-box; /* Safari 盒模型修复 */
}

/* 发布信息相关样式已移至PublishInfoButton组件 */

/* 导航栏横向滚动条样式 */
.navbar::-webkit-scrollbar {
  height: 4px;
}

.navbar::-webkit-scrollbar-track {
  background: transparent;
}

.navbar::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 2px;
}

.navbar::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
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

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
</style>
