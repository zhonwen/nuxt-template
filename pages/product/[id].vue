<template>
  <div class="product-detail-page">
    <div class="container">
      <!-- 左侧商品信息区域 -->
      <div class="product-main">
        <!-- 商品描述 -->
        <div class="product-description">
          <h1>{{ productData?.description || '商品描述' }}</h1>
          <div class="price-info">
            <span class="price">{{ productData?.price ? `¥ ${productData.price}` : '价格私聊' }}</span>
          </div>
        </div>

        <!-- 商品图片/视频网格 -->
        <div 
          class="product-media-grid"
          :class="getGridLayoutClass(mediaList.length)"
        >
          <div 
            v-for="(media, index) in mediaList" 
            :key="index"
            class="media-item"
            @click="handleMediaClick(media, index)"
          >
            <div 
              class="media-bg"
              :style="{ 
                backgroundImage: `url(${getMediaUrl(media)})`,
                backgroundSize: 'cover',
                backgroundPosition: '50% 50%'
              }"
            ></div>
            <!-- 视频播放图标 -->
            <div v-if="media.type === 'video'" class="video-play-icon">
              <n-icon size="24" color="rgba(255, 255, 255, 0.9)">
                <PlayOutline />
              </n-icon>
            </div>
            <!-- 图片查看图标 -->
            <div v-else class="image-view-icon">
              <n-icon size="20" color="rgba(255, 255, 255, 0.9)">
                <EyeOutline />
              </n-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧商家信息区域 -->
      <div class="seller-sidebar">
        <!-- 商家信息 -->
        <div class="seller-info">
          <div class="seller-avatar">
            <img :src="sellerAvatar" :alt="sellerName" />
          </div>
          <div class="seller-details">
            <h3>{{ sellerName }}</h3>
            <p class="seller-location">📍 {{ sellerLocation }}</p>
          </div>
          <ActionButton 
            text="联系他" 
            variant="primary"
            @click="handleButtonClick"
          />
        </div>

        <!-- 更多精选货源 -->
        <div class="recommended-products">
          <h4>更多他的精选货源</h4>
          <div class="recommended-list">
            <div 
              v-for="item in recommendedProducts" 
              :key="item.id"
              class="recommended-item"
              @click="goToProductDetail(item)"
            >
              <div class="recommended-image">
                <div 
                  class="recommended-bg"
                  :style="{ 
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: '50% 50%'
                  }"
                ></div>
                <!-- 视频播放图标 -->
                <div v-if="item.mediaType === 'video'" class="video-play-icon-small">
                  <n-icon size="16" color="rgba(255, 255, 255, 0.9)">
                    <PlayOutline />
                  </n-icon>
                </div>
              </div>
              <div class="recommended-info">
                <p>{{ item.description }}</p>
                <div class="recommended-actions">
                  <span class="mobile-icon">📱 手机看货</span>
                  <span class="contact-icon">💬 联系客服</span>
                  <span class="top-icon">⬆️ 回到顶部</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 图片查看器 -->
    <ImageViewer 
      ref="imageViewerRef"
      :images="mediaList.filter(item => item.type === 'image')"
      @close="() => {}"
    />
    
    <!-- 视频播放器 -->
    <VideoPlayer 
      ref="videoPlayerRef"
      :video-url="getCurrentVideoUrl()"
      :title="productData?.description || '商品视频'"
      @close="() => {}"
    />
  </div>
</template>

<script setup>
import { PlayOutline, EyeOutline } from '@vicons/ionicons5'
import { useGoodsSearchApiWithFetch, useGoodsDetailApi } from '~/apis/goods.js'
import { useImageUrl, useAvatarUrl } from '~/composables/useUtil.js'
import ImageViewer from '~/components/ImageViewer.vue'
import VideoPlayer from '~/components/VideoPlayer.vue'

// 设置页面标题
useHead({
  title: '商品详情'
})

// 获取路由参数
const route = useRoute()
const productId = route.params.id

// 响应式数据
const productData = ref(null)
const mediaList = ref([])
const sellerName = ref('')
const sellerLocation = ref('')
const sellerAvatar = ref('/images/logo.png')
const recommendedProducts = ref([])
const isLoading = ref(true)

// 组件引用
const imageViewerRef = ref(null)
const videoPlayerRef = ref(null)

// 处理媒体数据
const getMediaUrl = (media) => {
  // 优先使用fileId字段
  const mediaUrl = media.fileId || media.url
  console.log('getMediaUrl - media:', media, 'mediaUrl:', mediaUrl)
  
  if (media.type === 'video' && mediaUrl.includes('.mp4')) {
    const videoThumbnail = `${mediaUrl}?vframe/jpg/offset/0&imageMogr2/format/webp/thumbnail/!500x500r/gravity/Center/crop/500x500`
    console.log('视频缩略图URL:', videoThumbnail)
    return videoThumbnail
  }
  
  // 处理图片URL - 如果是fileId路径，需要添加完整的前缀
  let imageUrl = mediaUrl
  if (imageUrl && !imageUrl.startsWith('http')) {
    // 如果fileId不是完整URL，添加图片服务器前缀
    imageUrl = `https://image.huoqingqing.com/${imageUrl}`
  }
  
  console.log('最终图片URL:', imageUrl)
  return imageUrl
}

// 根据图片数量获取网格布局类名
const getGridLayoutClass = (count) => {
  if (count === 1) return 'single-image'
  if (count === 2) return 'two-images'
  if (count === 3) return 'three-images'
  if (count === 4) return 'four-images'
  if (count === 5) return 'five-images'
  if (count === 6) return 'six-images'
  if (count === 7) return 'seven-images'
  if (count === 8) return 'eight-images'
  if (count === 9) return 'nine-images'
  return 'default-layout'
}

// 处理商品数据格式转换
const processGoodsData = (goodsData) => {
  if (!goodsData || !Array.isArray(goodsData)) return []
  
  return goodsData.map(item => {
    // 处理媒体数据
    let mediaUrl = ''
    let mediaType = 'image'
    try {
      if (item.media) {
        const mediaArray = JSON.parse(item.media)
        if (mediaArray && mediaArray.length > 0) {
          const mediaItem = mediaArray[0]
          mediaUrl = mediaItem.url
          mediaType = mediaItem.type || 'image'
          
          // 如果是视频，生成第一帧缩略图URL
          if (mediaType === 'video' && mediaUrl.includes('.mp4')) {
            const videoThumbnailUrl = `${mediaUrl}?vframe/jpg/offset/0&imageMogr2/format/webp/thumbnail/!500x500r/gravity/Center/crop/500x500`
            mediaUrl = videoThumbnailUrl
          }
        }
      }
    } catch (e) {
      console.warn('解析媒体数据失败:', e)
    }
    
    // 处理用户头像URL
    const avatarUrl = useAvatarUrl(item.shopLogo)
    
    // 处理价格显示
    let price = null
    if (item.clearPrice && item.clearPrice > 0) {
      price = item.clearPrice
    } else if (item.batchPrice && item.batchPrice > 0) {
      price = item.batchPrice
    }
    
    // 处理时间显示
    const publishTime = new Date(item.publishTime)
    const now = new Date()
    const diffHours = Math.floor((now - publishTime) / (1000 * 60 * 60))
    const timeAgo = diffHours < 24 ? `${diffHours}小时前` : `${Math.floor(diffHours / 24)}天前`
    
    return {
      id: item.id,
      name: item.content || '商品',
      description: item.content || '暂无描述',
      image: mediaUrl,
      mediaType: mediaType,
      price: price,
      timeAgo: timeAgo,
      seller: {
        name: item.shopName || '未知商家',
        avatar: avatarUrl,
        location: `${item.provinceName || ''} ${item.cityName || ''}`.trim() || '未知地区'
      },
      originalData: item
    }
  })
}

// 加载商品详情
const loadProductDetail = async () => {
  try {
    isLoading.value = true
    
    console.log('开始加载商品详情，商品ID:', productId)
    
    // 调用商品详情接口获取基本信息
    const detailRes = await useGoodsDetailApi(productId)
    console.log('商品详情接口返回:', detailRes)
    
    if (detailRes.code === 0 && detailRes.returnData) {
      const detailData = detailRes.returnData
      
      // 设置商品基本信息
      productData.value = {
        id: productId,
        description: detailData.content || '商品描述',
        price: detailData.clearPrice || detailData.batchPrice || null,
        seller: {
          name: detailData.shopName || '未知商家',
          avatar: useAvatarUrl(detailData.shopLogo),
          location: `${detailData.provinceName || ''} ${detailData.cityName || ''}`.trim() || '未知地区'
        }
      }
      
      // 设置商家信息
      sellerName.value = detailData.shopName || '未知商家'
      sellerLocation.value = `${detailData.provinceName || ''} ${detailData.cityName || ''}`.trim() || '未知地区'
      sellerAvatar.value = useAvatarUrl(detailData.shopLogo)
      
      // 处理图片列表 - 根据imgs数组进行正方形布局
      if (detailData.imgs && Array.isArray(detailData.imgs)) {
        console.log('原始imgs数据:', detailData.imgs)
        mediaList.value = detailData.imgs.map(img => ({
          fileId: img.fileId, // fileId是图片/视频路径
          type: img.type || 'image', // 使用原始type字段，默认为image
          url: img.fileId // 保持兼容性
        }))
        console.log('处理后的mediaList:', mediaList.value)
      } else {
        // 如果没有imgs数组，尝试从media字段解析
        try {
          if (detailData.media) {
            mediaList.value = JSON.parse(detailData.media)
          } else {
            mediaList.value = []
          }
        } catch (e) {
          console.warn('解析媒体数据失败:', e)
          mediaList.value = []
        }
      }
      
      // 获取推荐商品（同商家的其他商品）
      if (detailData.shopId) {
        await loadRecommendedProducts(detailData.shopId)
      }
    }
  } catch (error) {
    console.error('加载商品详情失败:', error)
  } finally {
    isLoading.value = false
  }
}

// 加载推荐商品
const loadRecommendedProducts = async (shopId) => {
  try {
    console.log('加载推荐商品，shopId:', shopId)
    
    const searchParams = {
      page: 1,
      rows: 20,
      direction: "desc",
      sortProp: "createTime",
      newTags: "",
      shopId: shopId, // 使用商品详情接口返回的shopId
      searchList: [],
      typeList: []
    }
    
    console.log('推荐商品搜索参数:', searchParams)
    
    const res = await useGoodsSearchApiWithFetch(searchParams)
    console.log('推荐商品接口返回:', res)
    
    if (res.code === 0 && res.returnData) {
      const { rows } = res.returnData
      console.log('推荐商品原始数据:', rows)
      
      // // 先过滤掉当前商品，保持原始顺序
      // const filteredRows = rows.filter(item => item.id !== productId)
      const filteredRows = rows
      // console.log('过滤后的商品数据:', filteredRows)
      
      // // 处理数据格式
      const processedGoods = processGoodsData(filteredRows)
      // console.log('处理后的商品数据:', processedGoods)
      
      // 取前6个商品，保持接口返回的顺序
      recommendedProducts.value = processedGoods.slice(0, 6)
      // recommendedProducts.value = rows && rows.length > 0 ? rows.slice(0, 6) : []
    }
  } catch (error) {
    console.error('加载推荐商品失败:', error)
  }
}

// 获取当前视频URL
const getCurrentVideoUrl = () => {
  const videoItem = mediaList.value.find(item => item.type === 'video')
  return videoItem ? videoItem.fileId : ''
}

// 处理媒体点击事件
const handleMediaClick = (media, index) => {
  if (media.type === 'video') {
    // 打开视频播放器
    if (videoPlayerRef.value) {
      videoPlayerRef.value.open()
    }
  } else {
    // 打开图片查看器
    if (imageViewerRef.value) {
      imageViewerRef.value.open(index)
    }
  }
}

// 跳转到商品详情页
const goToProductDetail = (product) => {
  navigateTo(`/product/${product.id}`)
}

// 页面加载时获取数据
onMounted(() => {
  loadProductDetail()
})
</script>

<style scoped lang="scss">
@use "@/assets/scss/_variables" as *;
@use "@/assets/scss/_mixins" as *;

.product-detail-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  padding: 20px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 30px;
}

/* 左侧商品信息区域 */
.product-main {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-description {
  margin-bottom: 20px;
  
  h1 {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-bottom: 10px;
    line-height: 1.4;
  }
  
  .price-info {
    .price {
      font-size: 16px;
      font-weight: 600;
      color: #ef4444;
    }
  }
}

/* 商品图片/视频网格 - 自适应正方形布局 */
.product-media-grid {
  display: grid;
  gap: 8px;
  max-height: 600px;
  
  /* 根据图片数量自动调整布局 */
  &.single-image {
    grid-template-columns: 1fr;
    aspect-ratio: 1;
  }
  
  &.two-images {
    grid-template-columns: 1fr 1fr;
    aspect-ratio: 1;
  }
  
  &.three-images {
    grid-template-columns: 1fr 1fr 1fr;
    aspect-ratio: 1;
  }
  
  &.four-images {
    grid-template-columns: 1fr 1fr;
    aspect-ratio: 1;
  }
  
  &.five-images {
    grid-template-columns: 2fr 1fr 1fr;
    aspect-ratio: 1;
    
    .media-item:first-child {
      grid-row: span 2;
    }
  }
  
  &.six-images {
    grid-template-columns: 1fr 1fr 1fr;
    aspect-ratio: 1;
  }
  
  &.seven-images {
    grid-template-columns: 2fr 1fr 1fr;
    aspect-ratio: 1;
    
    .media-item:first-child {
      grid-row: span 2;
    }
  }
  
  &.eight-images {
    grid-template-columns: 1fr 1fr 1fr 1fr;
    aspect-ratio: 1;
  }
  
  &.nine-images {
    grid-template-columns: 1fr 1fr 1fr;
    aspect-ratio: 1;
  }
  
  /* 默认布局（10张以上图片） */
  &:not(.single-image):not(.two-images):not(.three-images):not(.four-images):not(.five-images):not(.six-images):not(.seven-images):not(.eight-images):not(.nine-images) {
    grid-template-columns: repeat(3, 1fr);
    aspect-ratio: 1;
  }
}

.media-item {
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  background-color: #f5f5f5;
  aspect-ratio: 1; /* 确保每个图片项都是正方形 */
}

.media-bg {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: 50% 50%;
  background-repeat: no-repeat;
}

/* 视频播放图标 */
.video-play-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  width: 40px;
  height: 40px;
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

/* 图片查看图标 */
.image-view-icon {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
  transition: all 0.3s ease;
  opacity: 0;
}

.media-item:hover .image-view-icon {
  opacity: 1;
}

.image-view-icon:hover {
  background: rgba(0, 0, 0, 0.5);
  transform: scale(1.1);
}

/* 右侧商家信息区域 */
.seller-sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.seller-info {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  display:flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  
  .seller-avatar {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    overflow: hidden;
    margin: 0 auto 15px;
    background-color: #f5f5f5;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  
  .seller-details {
    margin-bottom: 0;
    
    h3 {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin-bottom: 5px;
    }
    
    .seller-location {
      font-size: 14px;
      color: #666;
    }
  }
  
  .contact-btn {
    width: 100%;
  }
}

.recommended-products {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  h4 {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 15px;
  }
}

.recommended-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.recommended-item {
  display: flex;
  gap: 12px;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f8f9fa;
  }
}

.recommended-image {
  width: 60px;
  height: 60px;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
  background-color: #f5f5f5;
  flex-shrink: 0;
}

.recommended-bg {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: 50% 50%;
  background-repeat: no-repeat;
}

.video-play-icon-small {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(2px);
}

.recommended-info {
  flex: 1;
  
  p {
    font-size: 13px;
    color: #333;
    line-height: 1.4;
    margin-bottom: 8px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

.recommended-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  
  span {
    font-size: 11px;
    color: #666;
    background: #f0f0f0;
    padding: 2px 6px;
    border-radius: 3px;
  }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .container {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .seller-sidebar {
    order: -1;
  }
}

@media (max-width: 768px) {
  .product-media-grid {
    /* 在平板设备上，所有布局都改为2列 */
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 6px;
    
    .media-item:first-child {
      grid-row: span 1 !important;
    }
  }
}

@media (max-width: 480px) {
  .product-media-grid {
    /* 在手机设备上，所有布局都改为1列 */
    grid-template-columns: 1fr !important;
    gap: 4px;
    
    .media-item:first-child {
      grid-row: span 1 !important;
    }
  }
}
</style>
