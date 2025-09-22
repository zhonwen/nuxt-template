<template>
  <div class="product-detail-page">
    <div class="container">
      <!-- 左侧商品信息区域 -->
      <div class="product-main">
        <!-- 商品描述 -->
        <div class="product-description">
          <h1>{{ productData?.description || "商品描述" }}</h1>
          <div class="price-info">
            <span class="price">{{
              productData?.price ? `¥ ${productData.price}` : "价格私聊"
            }}</span>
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
                backgroundPosition: '50% 50%',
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
            <div class="seller-location">
              <n-icon
                :component="LocationOutline"
                size="16"
                :depth="1"
                color="#1890ff"
              />
              <p style="margin-left: 5px">{{ sellerLocation }}</p>
            </div>
          </div>

          <ActionButton
            text="联系他"
            variant="primary"
            @click="handleButtonClick"
          />
          
          <!-- 二维码弹窗 -->
          <n-modal v-model:show="showQRCode" preset="card" title="扫码联系商家" style="width: 300px">
            <div style="text-align: center;">
              <div style="margin-bottom: 16px;">
                <img 
                  v-if="qrCodeDataUrl" 
                  :src="qrCodeDataUrl" 
                  alt="商家二维码" 
                  style="width: 200px; height: 200px;"
                />
              </div>
              <p style="color: #666; font-size: 14px; margin-bottom: 16px;">
                扫描二维码进入商家店铺
              </p>
              <n-button @click="showQRCode = false" type="primary" block>
                关闭
              </n-button>
            </div>
          </n-modal>
        </div>

        <!-- 更多精选货源 -->
        <div class="recommended-products">
          <div class="recommended-title">更多他的精选货源</div>
          <ClientOnly>
            <template #fallback>
              <div class="recommended-list">
                <div class="loading-placeholder">
                  <n-spin size="small" />
                  <span>加载推荐商品中...</span>
                </div>
              </div>
            </template>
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
                    backgroundPosition: '50% 50%',
                  }"
                ></div>
                <!-- 视频播放图标 -->
                <div
                  v-if="item.mediaType === 'video'"
                  class="video-play-icon-small"
                >
                  <n-icon size="16" color="rgba(255, 255, 255, 0.9)">
                    <PlayOutline />
                  </n-icon>
                </div>
              </div>
              <div class="recommended-info">
                <p>{{ item.description }}</p>
              </div>
            </div>
            </div>
          </ClientOnly>
        </div>
      </div>
    </div>

    <!-- 图片查看器 -->
    <ImageViewer
      ref="imageViewerRef"
      :images="mediaList.filter((item) => item.type === 'image')"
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
import { PlayOutline, EyeOutline, LocationOutline } from "@vicons/ionicons5";
import { useGoodsSearchApiWithFetch, useGoodsDetailApi } from "~/apis/goods.js";
import {
  useImageUrl,
  useAvatarUrl,
  fotmatTimeLongScope,
} from "~/composables/useUtil.js";
import ImageViewer from "~/components/ImageViewer.vue";
import VideoPlayer from "~/components/VideoPlayer.vue";
import QRCode from 'qrcode';

// 获取路由参数
const route = useRoute();
const productId = route.params.id;

// 响应式数据
const productData = ref(null);

// 动态设置页面标题和SEO
useHead(() => ({
  title: productData.value?.description ? `${productData.value.description} - 货清清` : "商品详情 - 货清清",
  meta: [
    {
      name: "description",
      content: productData.value?.description ? 
        `${productData.value.description} - 精选货源，价格优惠，品质保证` : 
        "精选货源，价格优惠，品质保证"
    },
    {
      name: "keywords",
      content: productData.value?.description ? 
        `${productData.value.description},货源,批发,进货` : 
        "货源,批发,进货,精选商品"
    }
  ]
}));
const mediaList = ref([]);
const sellerName = ref("");
const sellerLocation = ref("");
const sellerAvatar = ref("/images/logo.png");
const recommendedProducts = ref([]);
const isLoading = ref(true);
const qrCodeDataUrl = ref("");
const showQRCode = ref(false);

const handleButtonClick = () => {
  // 获取shopId
  const shopId = productData.value?.seller?.shopId || productData.value?.shopId;
  
  if (shopId) {
    // 生成小程序二维码
    generateMiniProgramQRCode(shopId);
  } else {
    console.error("无法获取shopId");
    // 可以显示错误提示
    $message?.error("无法获取商家信息");
  }
};

// 生成小程序二维码
const generateMiniProgramQRCode = async (shopId) => {
  try {
    const url = `https://h5.huoqingqing.com/#/shop?shopId=${shopId}`;
    
    // 生成二维码
    const qrCodeData = await QRCode.toDataURL(url, {
      width: 200,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    
    qrCodeDataUrl.value = qrCodeData;
    showQRCode.value = true;
    
  } catch (error) {
    console.error("生成二维码失败:", error);
    $message?.error("生成二维码失败");
  }
};

// 组件引用
const imageViewerRef = ref(null);
const videoPlayerRef = ref(null);

// 处理媒体数据
const getMediaUrl = (media) => {
  // 优先使用fileId字段
  const mediaUrl = media.fileId || media.url;

  if (media.type === "video" && mediaUrl.includes(".mp4")) {
    const videoThumbnail = `${mediaUrl}?vframe/jpg/offset/0&imageMogr2/format/webp/thumbnail/!500x500r/gravity/Center/crop/500x500`;
    return videoThumbnail;
  }

  // 处理图片URL - 如果是fileId路径，需要添加完整的前缀
  let imageUrl = mediaUrl;
  if (imageUrl && !imageUrl.startsWith("http")) {
    // 如果fileId不是完整URL，添加图片服务器前缀
    imageUrl = `https://image.huoqingqing.com/${imageUrl}`;
  }
  return imageUrl;
};

// 根据图片数量获取网格布局类名
const getGridLayoutClass = (count) => {
  if (count === 1) return "single-image";
  if (count === 2) return "two-images";
  if (count === 3) return "three-images";
  if (count === 4) return "four-images";
  if (count === 5) return "five-images";
  if (count === 6) return "six-images";
  if (count === 7) return "seven-images";
  if (count === 8) return "eight-images";
  if (count === 9) return "nine-images";
  return "default-layout";
};

// 处理商品数据格式转换
const processGoodsData = (goodsData) => {
  if (!goodsData || !Array.isArray(goodsData)) return [];

  return goodsData.map((item) => {
    // 处理媒体数据
    let mediaUrl = "";
    let mediaType = "image";
    try {
      if (item.media) {
        const mediaArray = JSON.parse(item.media);
        if (mediaArray && mediaArray.length > 0) {
          const mediaItem = mediaArray[0];
          mediaUrl = mediaItem.url;
          mediaType = mediaItem.type || "image";

          // 如果是视频，生成第一帧缩略图URL
          if (mediaType === "video" && mediaUrl.includes(".mp4")) {
            const videoThumbnailUrl = `${mediaUrl}?vframe/jpg/offset/0&imageMogr2/format/webp/thumbnail/!500x500r/gravity/Center/crop/500x500`;
            mediaUrl = videoThumbnailUrl;
          }
        }
      }
    } catch (e) {
      console.warn("解析媒体数据失败:", e);
    }

    // 处理用户头像URL
    const avatarUrl = useAvatarUrl(item.shopLogo);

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
      mediaType: mediaType,
      price: price,
      timeAgo: item.publishTime && fotmatTimeLongScope(item.publishTime),
      seller: {
        name: item.shopName || "",
        avatar: avatarUrl,
        location:
          `${item.provinceName || ""} ${item.cityName || ""}`.trim() || "",
      },
      originalData: item,
    };
  });
};

// 加载商品详情
const loadProductDetail = async () => {
  try {
    isLoading.value = true;

    // 调用商品详情接口获取基本信息
    const detailRes = await useGoodsDetailApi(productId);

    if (detailRes.code === 0 && detailRes.returnData) {
      const detailData = detailRes.returnData;

      // 设置商品基本信息
      productData.value = {
        id: productId,
        description: detailData.content || "商品描述",
        price: detailData.clearPrice || detailData.batchPrice || null,
        shopId: detailData.shopId, // 添加shopId到productData
        seller: {
          name: detailData.shopName || "未知商家",
          avatar: useAvatarUrl(detailData.shopLogo),
          location:
            `${detailData.provinceName || ""} ${
              detailData.cityName || ""
            }`.trim() || "未知地区",
          shopId: detailData.shopId, // 添加shopId到seller对象
        },
      };

      // 设置商家信息
      sellerName.value = detailData.shopName || "未知商家";
      sellerLocation.value =
        `${detailData.provinceName || ""} ${
          detailData.cityName || ""
        }`.trim() || "未知地区";
      sellerAvatar.value = useAvatarUrl(detailData.shopLogo);

      // 处理图片列表 - 根据imgs数组进行正方形布局
      if (detailData.imgs && Array.isArray(detailData.imgs)) {
        mediaList.value = detailData.imgs.map((img) => ({
          fileId: img.fileId, // fileId是图片/视频路径
          type: img.type || "image", // 使用原始type字段，默认为image
          url: img.fileId, // 保持兼容性
        }));
      } else {
        // 如果没有imgs数组，尝试从media字段解析
        try {
          if (detailData.media) {
            mediaList.value = JSON.parse(detailData.media);
          } else {
            mediaList.value = [];
          }
        } catch (e) {
          console.warn("解析媒体数据失败:", e);
          mediaList.value = [];
        }
      }

      // 获取推荐商品（同商家的其他商品）
      if (detailData.shopId) {
        await loadRecommendedProducts(detailData.shopId);
      }
    }
  } catch (error) {
    console.error("加载商品详情失败:", error);
  } finally {
    isLoading.value = false;
  }
};

// 加载推荐商品
const loadRecommendedProducts = async (shopId) => {
  try {
    const searchParams = {
      page: 1,
      rows: 50, // 修改为50条，与featured页面保持一致
      direction: "desc",
      sortProp: "createTime",
      newTags: "",
      shopId: shopId, // 使用商品详情接口返回的shopId
      searchList: [],
      typeList: [],
    };

    const res = await useGoodsSearchApiWithFetch(searchParams);

    if (res.code === 0 && res.returnData) {
      const { rows } = res.returnData;
      const filteredRows = rows;

      // // 处理数据格式
      const processedGoods = processGoodsData(filteredRows);
      // 取前6个商品，保持接口返回的顺序
      recommendedProducts.value = processedGoods.slice(0, 20);
      // recommendedProducts.value = rows && rows.length > 0 ? rows.slice(0, 6) : []
    }
  } catch (error) {
    console.error("加载推荐商品失败:", error);
  }
};

// 获取当前视频URL
const getCurrentVideoUrl = () => {
  const videoItem = mediaList.value.find((item) => item.type === "video");
  return videoItem ? videoItem.fileId : "";
};

// 处理媒体点击事件
const handleMediaClick = (media, index) => {
  if (media.type === "video") {
    // 打开视频播放器
    if (videoPlayerRef.value) {
      videoPlayerRef.value.open();
    }
  } else {
    // 打开图片查看器
    if (imageViewerRef.value) {
      imageViewerRef.value.open(index);
    }
  }
};

// 跳转到商品详情页
const goToProductDetail = (product) => {
  navigateTo(`/product/${product.id}`);
};

// 服务端渲染时获取数据
await loadProductDetail();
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
  grid-template-columns: 1fr 320px;
  gap: 15px;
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

/* 商品图片/视频网格 - 紧凑正方形布局 */
.product-media-grid {
  display: grid;
  gap: 6px;
  max-width: 100%;

  /* 根据图片数量自动计算紧凑布局 */
  &.single-image {
    grid-template-columns: 1fr;
    max-width: 100%; /* 单张图片时撑满整个容器宽度 */
  }

  &.two-images {
    grid-template-columns: 1fr 1fr;
  }

  &.three-images {
    grid-template-columns: repeat(3, 1fr);
  }

  &.four-images {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 1fr);
  }

  &.five-images {
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);

    .media-item:first-child {
      grid-column: span 2;
    }
  }

  &.six-images {
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
  }

  &.seven-images {
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);

    .media-item:first-child {
      grid-column: span 2;
      grid-row: span 2;
    }
  }

  &.eight-images {
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 1fr);
  }

  &.nine-images {
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
  }

  /* 10张以上图片使用自动布局 */
  &:not(.single-image):not(.two-images):not(.three-images):not(
      .four-images
    ):not(.five-images):not(.six-images):not(.seven-images):not(
      .eight-images
    ):not(.nine-images) {
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    grid-auto-rows: minmax(100px, 1fr);
  }
}

.media-item {
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  background-color: #f5f5f5;
  aspect-ratio: 1; /* 确保每个图片项都是正方形 */
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }
}

/* 单张图片/视频时的特殊样式 */
.product-media-grid.single-image .media-item {
  aspect-ratio: 16/8; /* 单张时使用16:9的宽高比，更美观 */
  max-height: 500px; /* 限制最大高度 */
  min-height: 300px; /* 设置最小高度 */
}

/* 响应式：在移动设备上调整单张图片的宽高比 */
@media (max-width: 768px) {
  .product-media-grid.single-image .media-item {
    aspect-ratio: 4/3; /* 移动设备上使用4:3比例 */
    max-height: 300px;
    min-height: 150px;
  }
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
  // padding: 20px;

  padding-top: 50px;
  height: 328px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  // justify-content: center;

  .seller-avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    overflow: hidden;
    background-color: #f5f5f5;
    border-bottom: 1px solid rgba(237, 237, 237, 1);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      flex-shrink: 0;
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
      display: flex;
      align-items: center;
      justify-content: center;
      color: #666;
      margin-bottom: 20px;
    }
  }

  .contact-btn {
    width: 100%;
  }
}

.recommended-products {
  background: white;
  border-radius: 8px;
  padding: 15px;
  height: 635px;

  .recommended-title {
    font-size: 15px;
    font-weight: 500;
    line-height: 22px;
    height: 22px;
    color: #333;
    margin-bottom: 0px;
  }
}

.recommended-list {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  // height: 465px;
  height: 580px;
  // gap: 12px;
}

.loading-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #666;
  font-size: 14px;
  gap: 8px;
}

.recommended-item {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  cursor: pointer;
  transition: background-color 0.2s;
  border-bottom: 1px solid rgba(237, 237, 237, 1);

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
    gap: 4px;

    /* 在平板设备上优化布局 */
    &.three-images,
    &.six-images,
    &.nine-images {
      grid-template-columns: repeat(2, 1fr);
    }

    &.four-images,
    &.eight-images {
      grid-template-columns: repeat(2, 1fr);
    }

    &.five-images,
    &.seven-images {
      grid-template-columns: repeat(2, 1fr);

      .media-item:first-child {
        grid-column: span 1 !important;
        grid-row: span 1 !important;
      }
    }
  }
}

@media (max-width: 480px) {
  .product-media-grid {
    gap: 3px;

    /* 在手机设备上统一为2列布局 */
    &:not(.single-image) {
      grid-template-columns: repeat(2, 1fr) !important;

      .media-item:first-child {
        grid-column: span 1 !important;
        grid-row: span 1 !important;
      }
    }
  }
}
</style>
