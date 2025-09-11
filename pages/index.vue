<template>
    <div class="homepage">
        <!-- Hero Section -->
        <HeroSection />
        
        <div class="container-content">
            <!-- 货源信息部分 -->
            <SupplySection />

            <!-- 热门采购部分 -->
            <ProcurementSection />

            <!-- 库存尾货群和行业名录 -->
            <GroupsSection />

            <!-- 找货资讯 -->
            <!-- <section class="news-section">
                <div class="container">
                    <div style="display: flex;justify-content: center;">
                        <h2 class="section-title">更多找货资讯,点击查看</h2>
                        <n-button type="success" style="margin-left: 20px;width: 100px;">
                            Success
                        </n-button>
                        <n-button type="warning" style="margin-left: 20px;width: 100px;">
                            Warning
                        </n-button>
                    </div>
                    <div class="news-grid">
                        <div class="news-item" v-for="(item, index) in newsItems" :key="index">
                            <div class="news-image">
                                <div class="placeholder-image"></div>
                            </div>
                            <div class="news-content">
                                <h3 class="news-title">{{ item.title }}</h3>
                                <p class="news-desc">{{ item.description }}</p>
                                <a href="#" class="news-link">阅读全文></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section> -->
        </div>
    </div>
</template>

<script setup>
// 导入首页组件
import HeroSection from '@/components/homepage/HeroSection.vue'
import SupplySection from '@/components/homepage/SupplySection.vue'
import ProcurementSection from '@/components/homepage/ProcurementSection.vue'
import GroupsSection from '@/components/homepage/GroupsSection.vue'

// 设置页面标题
useHead({
  title: '首页'
})

// 新闻数据（保留以备将来使用）
const newsItems = [
    {
        title: "去义乌淘库存尾货,跑这5个市场就够了",
        description: "义乌作为世界小商品之都，库存尾货价格低廉、品种丰富、更新快速..."
    },
    {
        title: "去广州找服装库存尾货,跑这5个市场就够了",
        description: "义乌作为世界小商品之都，库存尾货价格低廉、品种丰富、更新快速..."
    },
    {
        title: "广州便宜又好逛的批发市场,批发服装必去!",
        description: "义乌作为世界小商品之都，库存尾货价格低廉、品种丰富、更新快速..."
    }
]
</script>

<style lang="scss" scoped>
// 导入变量和mixins
@use "@/assets/scss/_variables" as *;
@use "@/assets/scss/_mixins" as *;

// 首页整体样式
.homepage {
    width: 100%;
    background: #F9F9F9;
}

.container-content {
    max-width: 1200px;
    min-width: 1200px; /* 确保最小宽度 */
    margin: 50px auto 0;
    background: $bg-primary;
    border-radius: $rounded-lg;
}

.section-title {
    font-size: $text-3xl;
    font-weight: bold;
    text-align: center;
    margin-bottom: $spacing-12;
    color: $text-primary;
}

// 找货方式部分
.sourcing-methods {
    padding: $spacing-16 0;
    background-color: $bg-secondary;
}

.methods-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $spacing-8;
    min-width: 0; /* 防止网格收缩 */
}

.left-column,
.right-column {
    display: flex;
    flex-direction: column;
    gap: $spacing-8;
}

.method-card {
    @include card;
    padding: $spacing-8;
}

.card-title {
    font-size: $text-xl;
    font-weight: bold;
    margin-bottom: $spacing-4;
    color: $text-primary;
}

.card-desc {
    color: $text-secondary;
    margin-bottom: $spacing-2;
}

.card-btn {
    @include button-secondary;
    margin-top: $spacing-4;
}

.container-inner {
    padding: $spacing-6;
}

// 新闻部分样式
.news-section {
    padding: $spacing-16 0;
}

.news-grid {
    @include grid-responsive(300px);
}

.news-item {
    @include card;
    overflow: hidden;
}

.news-image {
    height: 12rem; // 192px
    background-color: $bg-light;
}

.placeholder-image {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, $bg-light 0%, $border-color 100%);
}

.news-content {
    padding: $spacing-6;
}

.news-title {
    font-size: $text-lg;
    font-weight: bold;
    margin-bottom: $spacing-2;
    color: $text-primary;
}

.news-desc {
    color: $text-secondary;
    font-size: $text-sm;
    margin-bottom: $spacing-4;
}

.news-link {
    color: $primary-color;
    cursor: pointer;
    transition: color $transition-normal;

    &:hover {
        color: $primary-hover;
    }
}
</style>
