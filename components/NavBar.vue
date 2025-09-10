<template>
  <div class="navbar">
    <div class="container flex items-center h-[60px]">
      <!-- Logo -->
      <div class="logo cursor-pointer" @click="handleOpen('/')">
        <img src="@/public/images/logo.png" alt="logo" class="w-[30px] h-[30px]">
        <span class="logo-text">天天货清清</span>
      </div>

      <!-- 导航菜单 -->
      <nav class="nav-menu">
        <a v-for="(item, index) in menus" :key="index" :href="item.path"
          :class="['nav-item', { active: isMenuItemActive(item) }]" @click.prevent="handleOpen(item.path)">
          {{ item.name }}
        </a>
      </nav>

      <!-- 搜索框和按钮 -->
      <div class="search-section">
        <div class="search-box">
          <input type="text" placeholder="在2万+精选货源里搜索看看~" class="search-input" v-model="searchKeyword" />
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
  background-color: white;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  height: 76.46px;
  display: flex;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
}

.logo:hover {
  opacity: 0.8;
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
}

.nav-item {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  white-space: nowrap;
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
}

.search-box {
  display: flex;
  align-items: center;
  overflow: hidden;
}

.search-input {
  padding: 8px 12px;
  width: 240px;
  border-radius: 8px 0 0 8px;
  border-top: 1px solid #D1D5DB;
  border-left: 1px solid #D1D5DB;
  border-bottom: 1px solid #D1D5DB;
  outline: none;
}

.search-btn {
  background-color: #EF4444;
  color: white;
  padding: 8px 16px;
  border: 1px solid #EF4444;
  border-radius: 0 8px 8px 0;
  cursor: pointer;
}

.publish-btn {
  background-color: #EF4444;
  color: white;
  padding: 8px 16px;
  border: 1px solid #EF4444;
  border-radius: 8px;
  cursor: pointer;
}
</style>
