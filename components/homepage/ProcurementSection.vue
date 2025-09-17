<template>
    <section class="procurement-section">
        <div class="container-hot">
            <SectionTitle title="热门采购" description="10000+买家求购中！" button-text="我要报价 >" />
            <div class="procurement-content">
                <!-- 左侧图片滚动区域 -->
                <div class="procurement-left">
                    <div class="image-scroll-container" @mouseenter="pauseScroll" @mouseleave="resumeScroll">
                        <!-- 初始加载状态 -->
                        <div v-if="isLoading || scrollImages.length === 0" class="loading-container">
                            <n-spin size="large">
                                <template #description>
                                    <span class="loading-text">加载中...</span>
                                </template>
                            </n-spin>
                        </div>
                        <!-- 图片滚动列表 -->
                        <div v-else class="image-scroll-list" :style="{ transform: `translateY(${scrollOffset}px)` }">
                            <div class="scroll-image-item" v-for="image in scrollImages" :key="image.id">
                                <img :src="image.src" :alt="image.alt"
                                    class="scroll-image" @load="onImageLoad" />
                            </div>
                            <!-- 复制一份用于无缝滚动 -->
                            <div class="scroll-image-item" v-for="image in scrollImages" :key="`copy-${image.id}`">
                                <img :src="image.src" :alt="image.alt"
                                    class="scroll-image" @load="onImageLoad" />
                            </div>
                        </div>
                    </div>
                </div>

                
            </div>
        </div>
        <!-- 右侧二维码区域 -->
        <div class="procurement-right">
                    <div class="qr-section">
                        <div v-if="isLoading" class="loading-container">
                            <n-spin size="large">
                                <template #description>
                                    <span class="loading-text">加载中...</span>
                                </template>
                            </n-spin>
                        </div>
                        <img v-else :src="qrCodeImage" class="qr-code"
                            @load="onImageLoad" alt="扫码发布" />
                    </div>
                </div>
    </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'

// 图片映射
const imageMap = {
    'rmcg_ds': () => import('@/assets/images/rmcg_ds.png'),
    'rmcg_ds2': () => import('@/assets/images/rmcg_ds2.png'),
    'rmcg_wm': () => import('@/assets/images/rmcg_wm.png'),
    'rmcg_zb': () => import('@/assets/images/rmcg_zb.png'),
    'rmcg_zb2': () => import('@/assets/images/rmcg_zb2.png'),
    'qr_code': () => import('@/assets/images/wx_qrcode.png')
}

// 滚动图片数据
const scrollImages = ref([])
const qrCodeImage = ref('')

// 加载状态
const isLoading = ref(true)

// 图片加载完成状态
const isImageLoaded = ref(false)

// 图片加载计数器
const loadedImageCount = ref(0)
const totalImageCount = ref(0)

// 加载图片
const loadImages = async () => {
    isLoading.value = true
    isImageLoaded.value = false
    loadedImageCount.value = 0
    
    try {
        // 加载滚动图片
        const imageKeys = ['rmcg_ds', 'rmcg_ds2', 'rmcg_wm', 'rmcg_zb', 'rmcg_zb2']
        const loadedImages = []
        
        // 设置总图片数量（滚动图片 + 二维码图片）
        totalImageCount.value = imageKeys.length + 1

        // 并行加载所有图片
        const imagePromises = imageKeys.map(async (key) => {
            const imageModule = await imageMap[key]()
            return {
                id: key,
                src: imageModule.default,
                alt: `热门采购图片 ${key}`
            }
        })

        // 同时加载二维码图片
        const qrPromise = imageMap['qr_code']().then(module => module.default)

        // 等待所有图片加载完成
        const [loadedImagesResult, qrImageResult] = await Promise.all([
            Promise.all(imagePromises),
            qrPromise
        ])

        scrollImages.value = loadedImagesResult
        qrCodeImage.value = qrImageResult
        
        // 图片资源加载完成后，立即显示
        isLoading.value = false
        isImageLoaded.value = true
        
        console.log('所有图片资源加载完成')
    } catch (error) {
        console.error('图片加载失败:', error)
        isLoading.value = false
    }
}

// 图片加载完成回调（用于调试）
const onImageLoad = () => {
    loadedImageCount.value++
    // console.log(`图片DOM加载完成: ${loadedImageCount.value}/${totalImageCount.value}`)
}

// 热门采购数据
const procurementItems = ref([
    {
        id: 1,
        user: 'Z',
        content: '电商平台商家,需要夏季连衣裙,单价28-35元,数量1万件起,款式要多。',
        quantity: '10000',
        price: '28-35'
    },
    {
        id: 2,
        user: '地球',
        content: '做外贸的,求购鞋子,发往非洲,价格2元起,数量1个柜子,要实地看货',
        quantity: '不限',
        price: '2'
    },
    {
        id: 3,
        user: '方方',
        content: '做电商的,求购POLO衫,25-35元,数量3000件以上,货源长期稳定。',
        quantity: '3000',
        price: '25-35'
    },
    {
        id: 4,
        user: '蛋蛋',
        content: '做直播的,求购女鞋,质量好的时装女鞋、休闲鞋,数量600左右',
        quantity: '600',
        price: '16至20'
    },
    {
        id: 5,
        user: '京仔',
        content: '做电商的,求购红牛、东鹏、怡宝、百岁山等等半期临期货',
        quantity: '不限',
        price: '不限'
    },
    {
        id: 6,
        user: '人生',
        content: '有直播团队,求购针织衫,单价5-10元,数量3000件。',
        quantity: '3000',
        price: '5-10'
    }
])

// 滚动相关
const scrollOffset = ref(0)
const isScrolling = ref(true)
let scrollTimer = null

// 暂停滚动
const pauseScroll = () => {
    isScrolling.value = false
    if (scrollTimer && process.client && typeof clearInterval !== 'undefined') {
        clearInterval(scrollTimer)
    }
}

// 恢复滚动
const resumeScroll = () => {
    isScrolling.value = true
    startScroll()
}

// 开始滚动
const startScroll = () => {
    if (scrollTimer && process.client && typeof clearInterval !== 'undefined') {
        clearInterval(scrollTimer)
    }

    if (process.client && typeof setInterval !== 'undefined') {
        scrollTimer = setInterval(() => {
            if (isScrolling.value) {
                scrollOffset.value -= 1
                // 当滚动到一半时重置位置，实现无缝滚动
                // 每张图片高度205px，5张图片总高度1025px，滚动一半512.5px重置
                // if (Math.abs(scrollOffset.value) >= 512) {
                //     scrollOffset.value = 0
                // }
            }
        }, 50)
    }
}

// 生命周期
onMounted(() => {
    // 确保在客户端环境才执行
    if (process.client) {
        loadImages()
        startScroll()
    }
})

onUnmounted(() => {
    if (scrollTimer && process.client) {
        clearInterval(scrollTimer)
    }
})
</script>

<style lang="scss" scoped>
// 导入变量和mixins
@use "@/assets/scss/_variables" as *;
@use "@/assets/scss/_mixins" as *;

// 热门采购部分样式
.procurement-section {
    padding: $spacing-12 0;
    background-color: $bg-secondary;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
}
.container-hot{
    background-color: $bg-primary;
    padding: $spacing-6;
    padding-bottom: 0;
    border-radius: $rounded-lg;
    width: calc(100% - 252px - 15px);
    height: 409px;
    overflow-y: auto;
}

.procurement-content {
    display: flex;
    gap: 1rem;
    margin-top: $spacing-6;
}

.procurement-left {
    flex: 1;
}

.procurement-right {
    width: 252px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.image-scroll-container {
    position: relative;
    height: 334px; // 与右侧二维码高度对齐
    overflow: hidden;
    border-radius: $rounded-lg;
    // @include shadow-level(1);
}

.image-scroll-list {
    transition: transform 0.1s ease-linear;
}

.scroll-image-item {
    height: auto;
    margin-bottom: 0;
    overflow: hidden;
    border-radius: $rounded-lg;
}

.scroll-image {
    width: 100%;
    height: 100%;
    object-fit: contain; // 改为contain确保图片完整显示不变形
    opacity: 1;
    transition: opacity 0.3s ease-in-out;
}

.procurement-item {
    @include flex-center;
    align-items: flex-start;
    gap: $spacing-4;
    padding: $spacing-4;
    background-color: $bg-primary;
    border-radius: $rounded-lg;
    margin-bottom: $spacing-4;
    @include shadow-level(1);
    // transition: box-shadow $transition-normal;

    &:hover {
        @include shadow-level(2);
    }
}

.user-avatar {
    width: 2.5rem; // 40px
    height: 2.5rem; // 40px
    background-color: $primary-color;
    color: white;
    border-radius: 50%;
    @include flex-center;
    font-weight: bold;
    font-size: $text-sm;
    flex-shrink: 0;
}

.procurement-content {
    flex: 1;
}

.procurement-text {
    color: $text-primary;
    font-size: $text-sm;
    margin-bottom: $spacing-2;
}

.procurement-details {
    display: flex;
    gap: $spacing-4;
}

.detail-item {
    color: $text-light;
    font-size: $text-xs;
}

// 图片区域样式
.image-section {
    display: flex;
    flex-direction: column;
    gap: $spacing-3;
}

.image-container {
    width: 100%;
    height: 120px;
    border-radius: $rounded-lg;
    overflow: hidden;
    @include shadow-level(1);
    transition: box-shadow $transition-normal;

    &:hover {
        @include shadow-level(2);
    }
}

.procurement-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform $transition-normal;

    &:hover {
        transform: scale(1.05);
    }
}

// 二维码区域样式
.qr-section {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 409px; // 与左侧滚动容器高度对齐
    width: 100%;
}

.qr-code {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: $rounded-md;
    @include shadow-level(1);
    opacity: 1;
    transition: opacity 0.3s ease-in-out;
}

// 加载状态样式
.loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    width: 100%;
    // background-color: $bg-light;
    background-color: $bg-primary;
    border-radius: $rounded-lg;
}

.loading-text {
    color: $text-secondary;
    font-size: $text-sm;
    margin-top: $spacing-2;
}


// 从 index.scss 移过来的样式
.procurement-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-8;
}

.procurement-title {
    font-size: $text-3xl;
    font-weight: bold;
    color: $text-primary;
}

.procurement-subtitle {
    color: $text-secondary;
    font-size: $text-lg;
}

.quote-btn {
    @include button-primary;
}

.procurement-container {
    position: relative;
    height: 20rem; // 320px
    overflow: hidden;
}

.procurement-list {
    transition: transform 0.1s ease-linear;
}

.procurement-item {
    @include flex-center;
    align-items: flex-start;
    gap: $spacing-4;
    padding: $spacing-4;
    background-color: $bg-primary;
    border-radius: $rounded-lg;
    margin-bottom: $spacing-4;
    @include shadow-level(1);
    transition: box-shadow $transition-normal;

    &:hover {
        @include shadow-level(2);
    }
}

.user-avatar {
    width: 2.5rem; // 40px
    height: 2.5rem; // 40px
    background-color: $primary-color;
    color: white;
    border-radius: 50%;
    @include flex-center;
    font-weight: bold;
    font-size: $text-sm;
    flex-shrink: 0;
}

.procurement-content {
    flex: 1;
}

.procurement-text {
    color: $text-primary;
    font-size: $text-sm;
    margin-bottom: $spacing-2;
}

.procurement-details {
    display: flex;
    gap: $spacing-4;
}

.detail-item {
    color: $text-light;
    font-size: $text-xs;
}
</style>
