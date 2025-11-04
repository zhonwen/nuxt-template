<template>
  <div class="navbar">
    <div class="container">
      <!-- Logo -->
      <div class="logo" @click="handleOpen('/')">
        <img src="@/public/images/logo-name.svg" alt="logo" class="logo-img" />
      </div>

      <!-- 导航菜单 -->
      <nav class="nav-menu">
        <div
          class="nav-item-taxt"
          v-for="(item, index) in menus"
          :key="index"
          :class="['nav-item', { active: isMenuItemActive(item) }]"
          @click.prevent="handleOpen(item)"
        >
          {{ item.label }}
        </div>
      </nav>
      <div class="language-item" @click="toggleLocale">
        <img src="@/public/images/language.svg" class="language-icon" />
        {{ locale === "zh" ? "EN" : "CN" }}
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const router = useRouter();

const searchKeyword = ref("");

// 引入发布信息图片
import publishImageSrc from "@/assets/images/fbxx-code.png";

// 页面加载时从URL参数恢复搜索框的值
onMounted(() => {
  if (route.query.searchList) {
    searchKeyword.value = route.query.searchList;
  }
});

// 监听路由参数变化，同步更新搜索框
watch(
  () => route.query.searchList,
  (newSearchList) => {
    if (newSearchList) {
      searchKeyword.value = newSearchList;
    } else {
      searchKeyword.value = "";
    }
  }
);

// 发布信息功能已移至PublishInfoButton组件

// 简易中英切换（后续可替换为 @nuxtjs/i18n）
const locale = ref((process.client && localStorage.getItem("locale")) || "zh");

const labels = {
  zh: {
    home: "首页",
    map: "艺术地图",
    exhibition: "艺展",
    purchase: "艺购",
    fun: "艺趣",
    services: "艺术服务",
    space185: "185空间",
  },
  en: {
    home: "Home",
    map: "Art Map",
    exhibition: "Exhibitions",
    purchase: "Shop Art",
    fun: "Fun",
    services: "Services",
    space185: "185 Space",
  },
};

const menus = computed(() => [
  { key: "home", label: labels[locale.value].home, path: "/", hash: "#hero" },
  { key: "map", label: labels[locale.value].map, path: "/", hash: "#map" },
  {
    key: "exhibition",
    label: labels[locale.value].exhibition,
    path: "/",
    hash: "#exhibition",
  },
  {
    key: "purchase",
    label: labels[locale.value].purchase,
    path: "/",
    hash: "#purchase",
  },
  { key: "fun", label: labels[locale.value].fun, path: "/", hash: "#fun" },
  {
    key: "services",
    label: labels[locale.value].services,
    path: "/",
    hash: "#services",
  },
  {
    key: "space185",
    label: labels[locale.value].space185,
    path: "/",
    hash: "#space185",
  },
]);

function handleOpen(item) {
  // 在任意页面点击都定位到首页对应锚点
  router.push({ path: "/", hash: item.hash });
}

const isMenuItemActive = (item) => {
  return route.path === "/" && route.hash === item.hash;
};

function handleSearch() {
  // 搜索后跳到“艺购/购买”锚点，便于后续扩展列表过滤
  router.push({ path: "/", hash: "#purchase" });
}

function toggleLocale() {
  locale.value = locale.value === "zh" ? "en" : "zh";
  if (process.client) {
    localStorage.setItem("locale", locale.value);
  }
}

// 发布信息相关函数已移至PublishInfoButton组件
</script>

<style scoped lang="scss">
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
  height: 96px;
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
  width: 153px;
  height: 72px;
  object-fit: contain;
  flex-shrink: 0;
}

.logo-text {
  font-size: 15px;
  font-weight: 400;
  color: #333;
}

.nav-menu {
  margin-left: 232px;
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0; /* 防止菜单被压缩 */
  .nav-item-taxt {
    font-size: 14px;
    font-weight: 500;
    margin-right: 69px;
    color: #333;
    white-space: nowrap;
    cursor: pointer;
  }
  .nav-item {
    font-size: 14px;
    font-weight: 500;
    color: #333;
    white-space: nowrap;
    cursor: pointer;
  }

  .nav-item:hover {
    color: #ef4444;
  }

  .nav-item.active {
    color: #ef4444;
  }
}
.language-item {
  display: flex;
  align-items: center;
  cursor: pointer;
  .language-icon {
    width: 16px;
    height: 17px;
    margin-right: 12px;
  }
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
  border-top: 1px solid #d1d5db;
  border-left: 1px solid #d1d5db;
  border-bottom: 1px solid #d1d5db;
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
  background-color: #ef4444;
  color: white;
  padding: 0 16px; /* 移除垂直 padding */
  border: 1px solid #ef4444;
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
