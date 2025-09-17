<template>
    <section class="supply-section">
        <div class="container-inner">
            <SectionTitle title="200W+货源信息" description="货源每日更新，第一时间掌握市场动态；专供电商、地摊、直播、外贸；货源便宜、质量好"
                button-text="更多精选货源 >" />
            <div class="supply-nav">
                <div class="category-tabs">
                    <button v-for="(category, index) in categories" :key="category.id"
                        :class="['category-tab', { active: activeCategory === category.id }, getTabClass(index)]"
                        @click="switchCategory(category.id)">
                        <n-icon :component="category.icon" size="18" />
                        <span style="margin-left: 8px;">{{ category.name }}</span>
                    </button>
                </div>
            </div>

            <div class="supply-content">
                <div class="category-image-container">
                    <div v-if="isLoading" class="loading-container">
                        <n-spin size="large">
                            <template #description>
                                <span class="loading-text">加载中...</span>
                            </template>
                        </n-spin>
                    </div>
                    <div v-else class="image-wrapper">
                        <img :src="currentImage" 
                             :class="['category-image', { loaded: isImageLoaded }]" 
                             @load="onImageLoad" />
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, onMounted, markRaw } from 'vue'
import {
    ShirtOutline,
    StorefrontOutline,
    FootstepsOutline,
    ColorPaletteOutline,
    BagOutline,
    DiamondOutline,
    AppsOutline
} from '@vicons/ionicons5'

// 分类数据
const categories = ref([
    { id: 'clothing', name: '服装', icon: markRaw(ShirtOutline) },
    { id: 'general', name: '百货', icon: markRaw(StorefrontOutline) },
    { id: 'shoes', name: '鞋靴', icon: markRaw(FootstepsOutline) },
    { id: 'beauty', name: '美妆', icon: markRaw(ColorPaletteOutline) },
    { id: 'bags', name: '箱包', icon: markRaw(BagOutline) },
    { id: 'accessories', name: '配饰', icon: markRaw(DiamondOutline) },
    { id: 'other', name: '其他', icon: markRaw(AppsOutline) }
])

// 分类ID到图片文件的映射
const categoryImageMap = {
    'clothing': () => import('@/assets/images/fz.png'),
    'general': () => import('@/assets/images/bh.png'),
    'shoes': () => import('@/assets/images/xx.png'),
    'beauty': () => import('@/assets/images/mz.png'),
    'bags': () => import('@/assets/images/xb.png'),
    'accessories': () => import('@/assets/images/ps.png'),
    'other': () => import('@/assets/images/qt.png')
}

// 当前选中的分类
const activeCategory = ref('clothing')

// 当前显示的图片
const currentImage = ref('')

// 加载状态
const isLoading = ref(true)

// 图片加载完成状态
const isImageLoaded = ref(false)

// 加载图片
const loadImage = async (categoryId) => {
    isLoading.value = true
    isImageLoaded.value = false
    try {
        const imageModule = await categoryImageMap[categoryId]()
        currentImage.value = imageModule.default
    } catch (error) {
        console.error('图片加载失败:', error)
        // 如果加载失败，使用默认图片
        const defaultImageModule = await categoryImageMap['clothing']()
        currentImage.value = defaultImageModule.default
    } finally {
        // 添加最小加载时间，确保loading效果可见
        if (process.client && typeof setTimeout !== 'undefined') {
            setTimeout(() => {
                isLoading.value = false
            }, 0)
        } else {
            isLoading.value = false
        }
    }
}

// 图片加载完成回调
const onImageLoad = () => {
    isImageLoaded.value = true
}

// 切换分类
const switchCategory = (categoryId) => {
    activeCategory.value = categoryId
    loadImage(categoryId)
}

// 获取标签页动态样式类
const getTabClass = (index) => {
    const total = categories.value.length
    if (index === 0) {
        return 'tab-first'
    } else if (index === total - 1) {
        return 'tab-last'
    } else {
        return 'tab-middle'
    }
}

// 生命周期
onMounted(() => {
    loadImage(activeCategory.value)
})
</script>

<style lang="scss" scoped>
// 导入变量和mixins
@use "@/assets/scss/_variables" as *;
@use "@/assets/scss/_mixins" as *;

.container-inner {
    padding: $spacing-6;
}

.supply-nav {
    margin-bottom: $spacing-6;
}

.category-tabs {
    display: flex;
    overflow-x: auto;

    // 隐藏滚动条但保持滚动功能
    &::-webkit-scrollbar {
        height: 4px;
    }

    &::-webkit-scrollbar-track {
        background: $bg-light;
        border-radius: 2px;
    }

    &::-webkit-scrollbar-thumb {
        background: $border-color;
        border-radius: 2px;
    }

    &::-webkit-scrollbar-thumb:hover {
        background: $text-light;
    }
}

.category-tab {
    padding: $spacing-3 $spacing-6;
    color: $text-secondary;
    cursor: pointer;
    transition: all $transition-normal;
    background: none;
    border: none;
    white-space: nowrap;
    font-size: $text-base;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;

    &:hover {
        color: $primary-color;
        background-color: rgba($primary-color, 0.1);
    }

    &.active {
        color: white;
        background-color: $primary-color;
        box-shadow: 0 2px 8px rgba($primary-color, 0.3);
    }

    // 动态样式类
    &.tab-first {
        border-radius: 5px 0 0 5px;
    }

    &.tab-last {
        border-radius: 0 5px 5px 0;
    }

    &.tab-middle {
        border-radius: 0;
    }
}

.supply-content {
    width: 100%;
}

.category-image-container {
    width: 100%;
    height: 300px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #fff;
    border-radius: $rounded-lg;
}

.image-wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.category-image {
    max-width: 100%;
    height: auto;
    border-radius: $rounded-lg;
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
    
    &.loaded {
        opacity: 1;
    }
}

.loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 300px;
    width: 100%;
    background-color: $bg-primary;
    border-radius: $rounded-lg;
}

.loading-text {
    color: $text-secondary;
    font-size: $text-sm;
    margin-top: $spacing-2;
}

// 从 index.scss 移过来的样式
.supply-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: $spacing-6;
    flex-wrap: nowrap; /* 防止换行 */
    min-width: 0; /* 防止收缩 */
}

.supply-title-section {
    flex: 1;
}

.supply-wrapper-item {
    display: flex;
    align-items: center;
    height: 20px;
    .supply-title-icon {
        width: 3px;
        height: 16px;
        border-radius: 15px;
        background-color: $primary-color;
    }

    .supply-title {
        margin-left: 8px;
        font-size: $text-base;
        line-height: 20px;
        font-weight: bold;
        color: $text-primary;
    }
}

.supply-desc {
    color: $secondary-color;
    font-size: $text-sm;
    margin-top: 10px;
}

.find-goods-btn {
    background-color: #fff;
    border-radius: $rounded-lg;
    border: 1px solid $primary-color;
    font-weight: 400;
    font-size: $text-sm;
    color: $primary-color;
    padding: $spacing-2 $spacing-4;
    display: flex;
    align-items: center;

    &:hover {
        background-color: #e63939;
        border-color: #e63939;
    }
}

.supply-content {
    width: 100%;
}

.supply-scroll-container {
    width: 100%;
    overflow-x: auto;
    padding-bottom: $spacing-2;

    // 自定义滚动条样式
    &::-webkit-scrollbar {
        height: 6px;
    }

    &::-webkit-scrollbar-track {
        background: $bg-light;
        border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb {
        background: $border-color;
        border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb:hover {
        background: $text-light;
    }
}

.supply-scroll-list {
    display: flex;
    gap: $spacing-4;
    padding: $spacing-2 0;
    min-width: max-content;
}

.supply-item {
    @include card;
    border: 1px solid $border-color;
    overflow: hidden;
    width: 200px;
    flex-shrink: 0;
    transition: all $transition-normal;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }
}

.supply-image {
    height: 160px;
    background-color: $bg-light;
    position: relative;
    overflow: hidden;
}

.placeholder-image {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: $text-light;
    font-size: $text-sm;

    &::before {
        content: '商品图片';
    }
}

.supply-info {
    padding: $spacing-3;
}

.supply-item-title {
    font-size: $text-sm;
    font-weight: 500;
    color: $text-primary;
    margin-bottom: $spacing-2;
    line-height: 1.4;
    height: 2.8em;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
}

.supply-price {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: $spacing-2;
}

.price {
    color: #ff4444;
    font-weight: bold;
    font-size: $text-lg;
}

.quantity {
    color: $text-light;
    font-size: $text-xs;
    background-color: $bg-light;
    padding: $spacing-1 $spacing-2;
    border-radius: $rounded;
}

.supply-sidebar {
    display: flex;
    flex-direction: column;
    gap: $spacing-4;
    width: 8rem; // 128px
}

.sidebar-btn {
    background-color: $bg-light;
    color: $text-secondary;
    padding: $spacing-2 $spacing-4;
    border-radius: $rounded-lg;
    border: none;
    cursor: pointer;
    transition: background-color $transition-normal;
    font-size: $text-sm;

    &:hover {
        background-color: $border-color;
    }
}
</style>
