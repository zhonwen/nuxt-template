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
// @use "@/assets/scss/pages/homepage.scss";
</style>
