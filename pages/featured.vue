<template>
  <div class="featured-page">
    <!-- 主容器 -->
    <div class="main-container">
      <!-- 背景遮盖层 -->
      <div class="background-cover"></div>
      <!-- 顶部分类筛选区域 -->
      <div class="top-controls">
        <div class="category-tabs">
          <div
            v-for="category in categories"
            :key="category.id"
            :class="[
              'category-tab',
              { active: activeCategory === category.id },
            ]"
            @click="switchCategory(category.id)"
          >
            {{ category.name }}
          </div>
        </div>
        <div class="view-all-btn">
          <!-- <ActionButton
            text="精选货源不够看?→全部货源"
            variant="primary"
            @click="handleAllGoods"
          /> -->

          <n-popover trigger="hover" placement="bottom">
            <template #trigger>
              <ActionButton
                text="精选货源不够看?→全部货源"
                variant="primary"
                @click="handleAllGoods"
              />
            </template>
            <img
              src="@/assets/images/smkh-code.png"
              alt="精选货源不够看?→全部货源"
              style="width: 180px;"
            />
          </n-popover>
        </div>
      </div>

      <!-- 内容滚动区域 -->
      <div class="content-scroll-area">
        <ClientOnly>
          <!-- 加载状态 -->
          <div v-if="isLoading" class="loading-state">
            <n-spin size="large" />
            <p>正在加载商品数据...</p>
          </div>

          <!-- 错误状态 -->
          <div v-else-if="error" class="error-state">
            <n-alert type="error" :title="error" />
            <n-button
              @click="initAllGoods"
              type="primary"
              style="margin-top: 16px"
            >
              重新加载
            </n-button>
          </div>

          <!-- 商品网格 -->
          <div v-else-if="currentPageProducts.length > 0" class="products-grid">
            <div
              v-for="product in currentPageProducts"
              :key="product.id"
              class="product-card"
              @click="goToProductDetail(product)"
            >
              <div class="product-image">
                <div
                  class="product-image-bg"
                  :style="{
                    backgroundImage: `url(${product.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: '50% 50%',
                  }"
                ></div>
                <!-- 视频播放图标 -->
                <div
                  v-if="product.mediaType === 'video'"
                  class="video-play-icon"
                >
                  <n-icon size="32" color="rgba(255, 255, 255, 0.9)">
                    <PlayOutline />
                  </n-icon>
                </div>
              </div>
              <div class="product-info">
                <div class="product-description">{{ product.description }}</div>
                <div class="product-block">
                  <div class="product-time">{{ product.timeAgo }}</div>
                  <div
                    class="product-price"
                    :class="{ 'price-private': !product.price }"
                  >
                    {{ product.price ? `¥ ${product.price}` : "价格私聊" }}
                  </div>
                </div>

                <div class="seller-info">
                  <div class="seller-avatar">
                    <img
                      :src="product.seller.avatar"
                      :alt="product.seller.name"
                    />
                  </div>
                  <div class="seller-details">
                    <div class="seller-name">{{ product.seller.name }}</div>
                    <div class="seller-location">
                      📍 {{ product.seller.location }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 暂无数据状态 -->
          <div v-else class="empty-state">
            <div class="empty-icon">📦</div>
            <div class="empty-title">暂无商品数据</div>
            <div class="empty-description">
              {{ getEmptyStateMessage() }}
            </div>
            <n-button
              @click="initAllGoods"
              type="primary"
              style="margin-top: 16px"
            >
              重新加载
            </n-button>
          </div>

          <!-- 分页控件在内容下方 -->
          <div
            v-if="!isLoading && !error && totalProducts > 0"
            class="pagination-wrapper"
          >
            <n-pagination
              :page="currentPage"
              :page-size="pageSize"
              :item-count="totalProducts"
              :show-size-picker="false"
              :show-quick-jumper="true"
              @update:page="handlePageChange"
            />
          </div>

          <template #fallback>
            <!-- 服务端渲染时的占位符 -->
            <div class="loading-state">
              <n-spin size="large" />
              <p>正在加载商品数据...</p>
            </div>
          </template>
        </ClientOnly>
      </div>
    </div>

    <!-- 右侧浮动按钮 -->
    <FloatingButtons />
  </div>
</template>

<script setup>
import SMKHImageSrc from "@/assets/images/smkh-code.png";
import { PlayOutline } from "@vicons/ionicons5";
import { useGoodsSearchApiWithFetch, CACHE_TIMES } from "~/apis/goods.js";
import goodsData from "~/composables/goods-data.js";
import { fotmatTimeLongScope } from "~/composables/useUtil.js";
// 设置页面标题
useHead({
  title: "精选货源",
});

// 响应式数据
const activeCategory = ref("latest");
const currentPage = ref(1);
const pageSize = 50;

// 分类数据 - 使用中文分类
const categories = [
  { id: "latest", name: "最新精选" },
  { id: "服装内衣", name: "服装内衣" },
  { id: "鞋靴", name: "鞋靴" },
  { id: "服装配饰", name: "服装配饰" },
  { id: "首饰饰品", name: "首饰饰品" },
  { id: "箱包皮具", name: "箱包皮具" },
  { id: "彩妆护肤", name: "彩妆护肤" },
  { id: "日用百货", name: "日用百货" },
  { id: "其他", name: "其他" },
];

// 搜索参数
const searchParams = reactive({
  page: 1,
  rows: 50, // 增加每页显示数量
  direction: "desc",
  sortProp: "",
  newTags: "",
  shopId: "",
  searchList: [],
  typeList: [],
});

// 获取路由参数
const route = useRoute();

// 分割搜索词函数 - 按逗号分隔搜索词（支持中文逗号和英文逗号）
const splitSearchWords = (searchText) => {
  if (!searchText) return [];
  
  // 按中文逗号和英文逗号分割搜索词
  const words = searchText.split(/[,，]/).map(word => word.trim()).filter(word => word !== '');
  
  return words;
};
// 处理商品数据格式转换
const processGoodsData = (goodsData) => {
  if (!goodsData || !Array.isArray(goodsData)) return [];

  return goodsData.map((item) => {
    // 处理媒体数据
    let mediaUrl = ""; // 默认图片
    let mediaType = "image"; // 媒体类型
    try {
      if (item.media) {
        const mediaArray = JSON.parse(item.media);
        if (mediaArray && mediaArray.length > 0) {
          const mediaItem = mediaArray[0];
          mediaUrl = mediaItem.url;
          mediaType = mediaItem.type || "image";

          // 如果是视频，生成第一帧缩略图URL
          if (mediaType === "video" && mediaUrl.includes(".mp4")) {
            // 使用七牛云的视频截帧功能
            const videoThumbnailUrl = `${mediaUrl}?vframe/jpg/offset/0&imageMogr2/format/webp/thumbnail/!500x500r/gravity/Center/crop/500x500`;
            mediaUrl = videoThumbnailUrl;
          }
        }
      }
    } catch (e) {
      console.warn("解析媒体数据失败:", e);
    }

    // 处理用户头像URL
    let avatarUrl = "/images/logo.png"; // 默认头像
    if (item.shopLogo) {
      if (item.shopLogo.startsWith("http")) {
        avatarUrl = item.shopLogo;
      } else {
        avatarUrl = `https://image.huoqingqing.com/${item.shopLogo}`;
      }
    }

    // 处理价格显示
    let price = null;
    if (item.clearPrice && item.clearPrice > 0) {
      price = item.clearPrice;
    } else if (item.batchPrice && item.batchPrice > 0) {
      price = item.batchPrice;
    }

    return {
      id: item.id,
      name: item.content || "",
      description: item.content || "",
      image: mediaUrl,
      mediaType: mediaType, // 保存媒体类型
      price: price,
      timeAgo: item.publishTime && fotmatTimeLongScope(item.publishTime),
      seller: {
        name: item.shopName || "",
        avatar: avatarUrl,
        location:
          `${item.provinceName || ""} ${item.cityName || ""}`.trim() || "",
      },
      // 保留原始数据用于其他用途
      originalData: item,
    };
  });
};

const handleAllGoods = async () => {};

// 所有产品数据 - 改为响应式数据
const allProducts = ref([]);
const totalProducts = ref(0);
const isLoading = ref(false);
const error = ref(null);

// 通用的数据加载函数
const loadGoodsData = async () => {
  try {
    isLoading.value = true;
    error.value = null;
    // console.log(searchParams, "看一下搜索参数");
    
    const res = await useGoodsSearchApiWithFetch(searchParams);
    if (res.code === 0 && res.returnData) {
      const { total, rows } = res.returnData;
      // 处理商品数据
      const processedGoods = processGoodsData(rows);
      // 更新数据
      allProducts.value = processedGoods;
      totalProducts.value = total;
    } else {
      error.value = res.errorMessage || "获取数据失败";
    }
  } catch (err) {
    error.value = err.message || "网络请求失败";
  } finally {
    isLoading.value = false;
  }
};

// 初始化商品数据
const initAllGoods = async () => {
  // 重置搜索参数
  searchParams.page = 1;
  currentPage.value = 1;
  
  // 根据当前分类设置newTags
  if (activeCategory.value === "latest") {
    searchParams.newTags = "精品";
    searchParams.sortProp = "addTagsTime";
  } else {
    searchParams.newTags = "";
    searchParams.sortProp = "";
  }
  
  // 处理URL中的搜索参数
  const searchListParam = route.query.searchList;
  if (searchListParam && searchListParam.trim() !== '') {
    // 将搜索关键词按逗号分割并转换为数组
    const searchWords = splitSearchWords(searchListParam);
    searchParams.searchList = searchWords;
    console.log('从URL获取搜索关键词:', searchListParam, '按逗号分割后:', searchWords);
  } else {
    // 清空搜索列表
    searchParams.searchList = [];
    console.log('搜索参数为空，清空searchList');
  }
  
  await loadGoodsData();
};

// 页面加载时立即初始化数据
initAllGoods();

// 监听路由参数变化
watch(() => route.query.searchList, async (newSearchList) => {
  if (newSearchList && newSearchList.trim() !== '') {
    // 将搜索关键词按逗号分割并转换为数组
    const searchWords = splitSearchWords(newSearchList);
    searchParams.searchList = searchWords;
    console.log('路由参数变化，更新搜索关键词:', newSearchList, '按逗号分割后:', searchWords);
  } else {
    // 清空搜索列表
    searchParams.searchList = [];
    console.log('路由参数变化，搜索参数为空，清空searchList');
  }
  
  // 重置到第一页并重新加载数据
  searchParams.page = 1;
  currentPage.value = 1;
  await loadGoodsData();
}, { immediate: false });

// 跳转到商品详情页
const goToProductDetail = (product) => {
  navigateTo(`/product/${product.id}`);
};

// 当前页产品 - 直接从接口获取的数据，不需要切片
const currentPageProducts = computed(() => {
  return allProducts.value;
});

// 获取空状态提示信息
const getEmptyStateMessage = () => {
  const category = categories.find((cat) => cat.id === activeCategory.value);
  if (category) {
    return `当前${category.name}分类下暂无商品，请尝试其他分类或稍后再试`;
  }
  return "暂无商品数据，请稍后再试";
};

// 切换分类
const switchCategory = async (categoryId) => {
  // 滚动到顶部
  if (process.client && typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  activeCategory.value = categoryId;
  currentPage.value = 1; // 重置到第一页

  // 根据分类更新搜索参数
  searchParams.page = 1;

  // 获取分类对应的小类列表
  if (categoryId === "latest") {
    // 最新精选不需要类型过滤，设置newTags为'精品'
    searchParams.typeList = [];
    searchParams.newTags = "精品";
    searchParams.sortProp = "addTagsTime";
  } else {
    // 获取大类下的所有小类，清空newTags
    const subCategories = goodsData[categoryId] || [];
    searchParams.typeList = subCategories;
    searchParams.newTags = "";
    searchParams.sortProp = "";
  }

  console.log(
    "切换分类:",
    categoryId,
    "小类列表:",
    searchParams.typeList,
    "newTags:",
    searchParams.newTags,
    "搜索参数:",
    searchParams
  );

  // 调用接口获取新数据
  await loadGoodsData();
};

// 分页变化
const handlePageChange = async (page) => {
  console.log("用户点击翻页，目标页码:", page, "当前页码:", currentPage.value);

  // 防止重复请求
  if (page === currentPage.value) {
    console.log("页码相同，跳过请求");
    return;
  }

  // 更新当前页码
  currentPage.value = page;
  // 更新搜索参数中的页码
  searchParams.page = page;

  console.log("更新后的搜索参数:", searchParams);

  // 调用接口获取新数据
  await loadGoodsData();

  // 滚动到顶部
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<style scoped lang="scss" >
@use "@/assets/scss/_variables" as *;
@use "@/assets/scss/_mixins" as *;
.featured-page {
  box-sizing: border-box;
  margin: $spacing-6;

  display: flex;
  justify-content: center;
  position: relative;
}

/* 背景遮盖层 - 遮盖分类组件和主容器之间的缝隙 */
.background-cover {
  position: fixed;
  top: 76px;
  left: 0;
  right: 0;
  width: 100%;
  height: 15px;
  background-color: $bg-secondary;
  z-index: 1000;
}

/* 主容器 */
.main-container {
  width: 100%;
  max-width: 1200px;
  background-color: #f8f9fa;
  border-radius: $rounded-lg;
  background-color: white;
  min-height: calc(100vh - 76px);
  display: flex;
  flex-direction: column;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  margin-top: 60px; /* 为固定定位的分类组件留出空间 */
}

/* 顶部控制区域 */
.top-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background-color: white;
  flex-shrink: 0;
  min-height: 60px;
  position: fixed;
  top: 91px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 1200px;
  z-index: 100;
  border-radius: $rounded-lg $rounded-lg 0 0;
}

.category-tabs {
  display: flex;
  gap: 24px;
  flex: 1;
}

.category-tab {
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  cursor: pointer;
  padding: 8px 0;
  transition: color 0.2s;
  white-space: nowrap;
}

.category-tab:hover {
  color: #ef4444;
}

.category-tab.active {
  color: #ef4444;
  border-bottom: 2px solid #ef4444;
}

.view-all-btn {
  margin: 0 20px;
  flex-shrink: 0;
}

/* 内容滚动区域 */
.content-scroll-area {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

/* 产品网格 */
.products-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  min-height: fit-content;
  flex: 1;
}

/* 分页控件 */
.pagination-wrapper {
  display: flex;
  justify-content: center;
  padding: 32px 0 20px 0;
  margin-top: auto;
  border-top: 1px solid #f3f4f6;
}

.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid #f3f4f6;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.product-image {
  width: 100%;
  height: 200px;
  background-color: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.product-image-bg {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: 50% 50%;
  background-repeat: no-repeat;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 视频播放图标 */
.video-play-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
  transition: all 0.3s ease;
}

.video-play-icon:hover {
  background: rgba(0, 0, 0, 0.5);
  transform: translate(-50%, -50%) scale(1.1);
}

.product-info {
  padding: 12px;
}

.product-description {
  font-size: 13px;
  color: #374151;
  line-height: 1.4;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 36px;
}

.product-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-time {
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 8px;
}

.product-price {
  font-size: 14px;
  font-weight: 600;
  color: #ef4444;
  margin-bottom: 12px;
}

.product-price.price-private {
  color: #ef4444;
}

.seller-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.seller-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  overflow: hidden;
  background-color: #d1d5db;
  flex-shrink: 0;
}

.seller-avatar img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.seller-details {
  flex: 1;
  min-width: 0;
}

.seller-name {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.seller-location {
  font-size: 11px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
}

/* 加载状态和错误状态样式 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  margin-top: 80px;
  color: #6b7280;
}

.loading-state p {
  margin-top: 16px;
  font-size: 14px;
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

/* 空状态样式 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  text-align: center;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
  opacity: 0.6;
}

.empty-title {
  font-size: 18px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.empty-description {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  max-width: 400px;
}

/* 响应式设计 */
@media (max-width: 1400px) {
  .products-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 1200px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .top-controls {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }

  .category-tabs {
    justify-content: center;
    flex-wrap: wrap;
  }

  .view-all-btn {
    margin: 0;
    text-align: center;
  }
}

@media (max-width: 600px) {
  .products-grid {
    grid-template-columns: 1fr;
  }

  .category-tabs {
    gap: 16px;
  }
}
</style>
