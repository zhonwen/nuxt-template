<template>
    <div class="homepage">
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="hero-content">
                <h1 class="hero-title">帮助地摊、电商、直播、外贸的买家进货</h1>
                <div class="hero-stats">
                    <p>200W+货源,每日更新</p>
                    <p>10W+供应商,支持在线对接、线下看货</p>
                </div>
            </div>

        </section>

        <!-- 多种找货方式 -->
        <section class="sourcing-methods">
            <div class="container">
                <h2 class="section-title">多种找货方式 轻松找好货</h2>
                <div class="methods-grid">
                    <!-- 左侧列 -->
                    <div class="left-column">
                        <!-- 行业名录 -->
                        <div class="method-card">
                            <h3 class="card-title">10W+行业名录</h3>
                            <p class="card-desc">卖家的实体仓库&线下档口合集</p>
                            <p class="card-desc">支持在线联系、实地看货,放心拿货</p>
                            <button class="card-btn">查看行业名录</button>
                        </div>

                        <!-- 发布采购单 -->
                        <div class="method-card">
                            <h3 class="card-title">发布采购单,坐等商家来对接</h3>
                            <p class="card-desc">面向10W+供应商发布采购单,省去四处寻找的麻烦</p>
                            <p class="card-desc">供应商会根据你的需求来推荐货品,让找货更精准、高效</p>
                            <button class="card-btn">发布采购单</button>
                        </div>
                    </div>

                    <!-- 右侧列 -->
                    <div class="right-column">
                        <!-- 搜索找货 -->
                        <div class="method-card">
                            <h3 class="card-title">在200W+货源里搜索找货</h3>
                            <p class="card-desc">海量货源,覆盖全品类商品</p>
                            <p class="card-desc">快速找货,可使用地区、价格、数量进行筛选</p>
                            <p class="card-desc">仓库实时上新,可第一时间获取货源信息</p>
                            <button class="card-btn">去搜索找货</button>
                        </div>

                        <!-- 微信群 -->
                        <div class="method-card">
                            <h3 class="card-title">高质量微信群,直接对接卖家</h3>
                            <p class="card-desc">全品类库存尾货群,群里每日更新货源</p>
                            <p class="card-desc">群里内容干净,无垃圾广告,只讨论货源</p>
                            <button class="card-btn">扫码入群</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 找货资讯 -->
        <section class="news-section">
            <div class="container">
                <!-- <h2 class="section-title">更多找货资讯,点击查看</h2> -->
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
        </section>
    </div>
</template>

<script setup>
import {
    NButton
} from "naive-ui"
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

<style scoped>
.homepage {
    @apply w-full;
}

.hero-section {
    @apply bg-red-500 text-white py-20 relative overflow-hidden;
}

.hero-section::before {
    content: '';
    @apply absolute inset-0 opacity-10;
    background-image: radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.3) 0%, transparent 50%);
}

.hero-content {
    @apply container mx-auto px-4 text-center relative z-10;
}

.hero-title {
    @apply text-4xl font-bold mb-6;
}

.hero-stats p {
    @apply text-lg mb-2;
}

.sourcing-methods {
    @apply py-16 bg-gray-50;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.section-title {
    @apply text-3xl font-bold text-center mb-12 text-gray-800;
}

.methods-grid {
    @apply grid grid-cols-2 gap-8;
}

.left-column,
.right-column {
    @apply space-y-8;
}

.method-card {
    @apply bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200;
}

.card-title {
    @apply text-xl font-bold mb-4 text-gray-800;
}

.card-desc {
    @apply text-gray-600 mb-2;
}

.card-btn {
    @apply border-2 border-red-500 text-red-500 px-6 py-2 rounded-lg hover:bg-red-500 hover:text-white transition-colors duration-200 mt-4;
}

.news-section {
    @apply py-16;
}

.news-grid {
    @apply grid grid-cols-3 gap-8;
}

.news-item {
    @apply bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200;
}

.news-image {
    @apply h-48 bg-gray-200;
}

.placeholder-image {
    @apply w-full h-full bg-gradient-to-br from-gray-200 to-gray-300;
}

.news-content {
    @apply p-6;
}

.news-title {
    @apply text-lg font-bold mb-2 text-gray-800;
}

.news-desc {
    @apply text-gray-600 text-sm mb-4;
}

.news-link {
    @apply text-red-500 hover:text-red-600 transition-colors duration-200;
}
</style>
