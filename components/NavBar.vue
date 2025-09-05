<template>
  <div class="navbar">
    <div class="container flex items-center h-[60px]">
      <!-- Logo -->
      <div class="logo">
        <div class="logo-square">货</div>
        <span class="logo-text">货源平台</span>
      </div>
      
      <!-- 导航菜单 -->
      <nav class="nav-menu">
        <a 
          v-for="(item, index) in menus" 
          :key="index" 
          :href="item.path"
          :class="['nav-item', { active: isMenuItemActive(item) }]"
          @click.prevent="handleOpen(item.path)"
        >
          {{ item.name }}
        </a>
      </nav>

      <!-- 搜索框和按钮 -->
      <div class="search-section">
        <div class="search-box">
          <input 
            type="text" 
            placeholder="在2万+精选货源里搜索看看"
            class="search-input"
            v-model="searchKeyword"
          />
          <button class="search-btn" @click="handleSearch">搜索</button>
        </div>
        <button class="publish-btn" @click="handlePublish">发布信息</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const router = useRouter()

const searchKeyword = ref('')

const menus = [
  { name: "首页", path: "/" },
  { name: "精选货源", path: "/featured" },
  { name: "找货指南", path: "/guide" },
  { name: "清货指南", path: "/clearance" },
  { name: "批发市场", path: "/wholesale" },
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
    navigateTo(`/search?q=${encodeURIComponent(searchKeyword.value)}`)
  }
}

function handlePublish() {
  // 发布信息功能
  console.log('发布信息')
}
</script>

<style scoped>
.navbar {
  z-index: 1000;
  @apply bg-white fixed top-0 left-0 right-0 shadow-sm;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.logo {
  @apply flex items-center mr-8;
}

.logo-square {
  @apply w-8 h-8 bg-red-500 text-white flex items-center justify-center text-lg font-bold mr-2;
}

.logo-text {
  @apply text-xl font-bold text-gray-800;
}

.nav-menu {
  @apply flex items-center space-x-8;
}

.nav-item {
  @apply text-gray-700 hover:text-red-500 transition-colors duration-200 font-medium;
  /* white-space: nowrap;
  font-size: 14px;
  color: #333; */
  /* text-decoration: none;
  transition: color 0.3s ease;
  &:hover {
    color: #e53e3e;
  } */
}

.nav-item.active {
  @apply text-red-500;
}

.search-section {
  @apply ml-auto flex items-center space-x-4;
}

.search-box {
  @apply flex items-center border border-gray-300 rounded-lg overflow-hidden;
}

.search-input {
  @apply px-4 py-2 w-80 focus:outline-none;
}

.search-btn {
  @apply bg-red-500 text-white px-6 py-2 hover:bg-red-600 transition-colors duration-200;
}

.publish-btn {
  @apply bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200;
}
</style>
