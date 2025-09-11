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
            :class="['category-tab', { active: activeCategory === category.id }]"
            @click="switchCategory(category.id)"
          >
            {{ category.name }}
          </div>
        </div>
        <div class="view-all-btn">
          <!-- <n-button type="error" size="small">精选货源不够看?→全部货源</n-button> -->
          <ActionButton 
            text="精选货源不够看?→全部货源" 
            variant="primary"
            
          />
        </div>
      </div>

      <!-- 内容滚动区域 -->
      <div class="content-scroll-area">
        <div class="products-grid">
          <div 
            v-for="product in currentPageProducts" 
            :key="product.id"
            class="product-card"
          >
            <div class="product-image">
              <img :src="product.image" :alt="product.name" />
            </div>
            <div class="product-info">
              <div class="product-description">{{ product.description }}</div>
              <div class="product-time">{{ product.timeAgo }}</div>
              <div class="product-price" :class="{ 'price-private': !product.price }">
                {{ product.price ? `¥ ${product.price}` : '价格私聊' }}
              </div>
              <div class="seller-info">
                <div class="seller-avatar">
                  <img :src="product.seller.avatar" :alt="product.seller.name" />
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
        
        <!-- 分页控件在内容下方 -->
        <div class="pagination-wrapper">
          <n-pagination
            v-model:page="currentPage"
            :page-size="pageSize"
            :item-count="totalProducts"
            :show-size-picker="false"
            :show-quick-jumper="true"
            @update:page="handlePageChange"
          />
        </div>
      </div>
    </div>

    <!-- 右侧浮动按钮 -->
    <FloatingButtons />
  </div>
</template>

<script setup>
// import { LocationSharp } from '@vicons/ionicons5'

// 设置页面标题
useHead({
  title: '精选货源'
})

// 响应式数据
const activeCategory = ref('latest')
const currentPage = ref(1)
const pageSize = 50

// 分类数据
const categories = [
  { id: 'latest', name: '最新精选' },
  { id: 'clothing', name: '服装' },
  { id: 'general', name: '百货' },
  { id: 'shoes', name: '鞋靴' },
  { id: 'beauty', name: '美妆' },
  { id: 'bags', name: '箱包' },
  { id: 'accessories', name: '配饰' },
  { id: 'other', name: '其他' }
]

// 模拟产品数据 - 使用固定种子确保SSR一致性
const generateMockProducts = (count = 200) => {
  const products = []
  const descriptions = [
    '还有最后6万套!仓库现货!支持分货,清货便宜',
    '库存清仓!质量保证!支持一件代发',
    '工厂直供!价格优势!量大从优',
    '尾货处理!品质优良!支持验货',
    '现货供应!快速发货!支持定制'
  ]
  const locations = ['苏州', '广州', '杭州', '深圳', '上海', '北京', '成都', '武汉']
  const sellerNames = ['司魁18734*****', '货源王12345*****', '批发商67890*****', '供应商11111*****', '厂家直销22222*****']
  
  // 使用固定种子确保服务端和客户端生成相同的数据
  const seed = 12345
  const seededRandom = (index) => {
    const x = Math.sin(seed + index) * 10000
    return x - Math.floor(x)
  }
  for (let i = 1; i <= count; i++) {
    products.push({
      id: i,
      name: `产品 ${i}`,
      description: descriptions[Math.floor(seededRandom(i) * descriptions.length)],
      image: '/images/bh.png', // 使用public目录中的图片
      price: seededRandom(i + 100) > 0.7 ? Math.floor(seededRandom(i + 200) * 50) + 10 : null, // 30%概率显示价格
      timeAgo: `${Math.floor(seededRandom(i + 300) * 24)}小时前`,
      seller: {
        name: sellerNames[Math.floor(seededRandom(i + 400) * sellerNames.length)],
        avatar: '/images/logo.png',
        location: locations[Math.floor(seededRandom(i + 500) * locations.length)]
      }
    })
  }
  return products
}

// 所有产品数据
const allProducts = generateMockProducts(200)
const totalProducts = computed(() => allProducts.length)

// 当前页产品
const currentPageProducts = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return allProducts.slice(start, end)
})

// 切换分类
const switchCategory = (categoryId) => {
  activeCategory.value = categoryId
  currentPage.value = 1 // 重置到第一页
}

// 分页变化
const handlePageChange = (page) => {
  currentPage.value = page
  // 滚动到顶部
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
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
  z-index: 9999;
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

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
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
