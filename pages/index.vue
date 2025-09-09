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
        <div class="container-content">
            <!-- 货源信息部分 -->
            <section class="supply-section">
                <div class="container-inner">
                    <div class="supply-header">
                        <div class="supply-title-section">
                            <div class="supply-wrapper-item">
                                <div class="supply-title-icon"></div>
                                <div class="supply-title">200W+货源信息</div>
                            </div>
                            <p class="supply-desc">货源每日更新,第一时间掌握市场动态;专供电商、地摊、直播、外贸;货源便宜、质量好</p>
                        </div>
                        <div class="find-goods-btn">
                            <!-- <n-icon :component="markRaw(SearchOutline)" size="18" /> -->
                            <span>马上找货</span>
                        </div>
                    </div>

                    <div class="supply-nav">
                        <div class="category-tabs">
                            <button v-for="(category, index) in categories" :key="category.id"
                                :class="['category-tab', { active: activeCategory === category.id }, getTabClass(index)]"
                                @click="switchCategory(category.id)">
                                <n-icon :component="category.icon" size="18" />
                                <span>{{ category.name }}</span>
                            </button>
                        </div>
                    </div>

                    <div class="supply-content">
                        <div class="supply-scroll-container">
                            <div class="supply-scroll-list">
                                <div class="supply-item" v-for="item in currentSupplyItems" :key="item.id">
                                    <div class="supply-image">
                                        <div class="placeholder-image"></div>
                                    </div>
                                    <div class="supply-info">
                                        <h3 class="supply-item-title">{{ item.title }}</h3>
                                        <div class="supply-price">
                                            <span class="price">{{ item.price }}</span>
                                            <span class="quantity">{{ item.quantity }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 热门采购部分 -->
            <section class="procurement-section">
                <div class="container">
                    <div class="procurement-header">
                        <h2 class="procurement-title">热门采购</h2>
                        <p class="procurement-subtitle">1w+买家求购中...</p>
                        <button class="quote-btn">我要报价></button>
                    </div>

                    <div class="procurement-container" @mouseenter="pauseScroll" @mouseleave="resumeScroll">
                        <div class="procurement-list" :style="{ transform: `translateY(${scrollOffset}px)` }">
                            <div class="procurement-item" v-for="item in procurementItems" :key="item.id">
                                <div class="user-avatar">{{ item.user.charAt(0) }}</div>
                                <div class="procurement-content">
                                    <p class="procurement-text">{{ item.content }}</p>
                                    <div class="procurement-details">
                                        <span class="detail-item">采购数量 {{ item.quantity }}</span>
                                        <span class="detail-item">期望价格 {{ item.price }}</span>
                                    </div>
                                </div>
                            </div>
                            <!-- 复制一份用于无缝滚动 -->
                            <div class="procurement-item" v-for="item in procurementItems" :key="`copy-${item.id}`">
                                <div class="user-avatar">{{ item.user.charAt(0) }}</div>
                                <div class="procurement-content">
                                    <p class="procurement-text">{{ item.content }}</p>
                                    <div class="procurement-details">
                                        <span class="detail-item">采购数量 {{ item.quantity }}</span>
                                        <span class="detail-item">期望价格 {{ item.price }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 库存尾货群和行业名录 -->
            <section class="groups-section">
                <div class="container">
                    <div class="groups-grid">
                        <!-- 库存尾货群 -->
                        <div class="groups-column">
                            <div class="groups-header">
                                <h3 class="groups-title">1000+库存尾货群</h3>
                                <p class="groups-subtitle">全品类、各地区,群员活跃,专注库存尾货对接</p>
                                <button class="more-btn">更多></button>
                            </div>
                            <div class="groups-list">
                                <div class="group-item" v-for="group in groupItems" :key="group.id">
                                    <div class="group-icon">📦</div>
                                    <span class="group-name">{{ group.name }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- 行业名录 -->
                        <div class="groups-column">
                            <div class="groups-header">
                                <h3 class="groups-title">10W+行业名录</h3>
                                <p class="groups-subtitle">汇聚全国尾货商,货源上新实时掌握,一键对接</p>
                                <button class="more-btn">更多></button>
                            </div>
                            <div class="groups-list">
                                <div class="group-item" v-for="company in companyItems" :key="company.id">
                                    <div class="group-icon">🏢</div>
                                    <span class="group-name">{{ company.name }}</span>
                                    <span class="group-badge" v-if="company.badge">{{ company.badge }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 找货资讯 -->
            <section class="news-section">
                <div class="container">
                    <div style="display: flex;justify-content: center;">
                        <h2 class="section-title">更多找货资讯,点击查看</h2>
                        <!-- <n-button type="success" style="margin-left: 20px;width: 100px;">
                            Success
                        </n-button>
                        <n-button type="warning" style="margin-left: 20px;width: 100px;">
                            Warning
                        </n-button> -->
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
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, markRaw } from 'vue'
import {
    ShirtOutline,
    StorefrontOutline,
    FootstepsOutline,
    ColorPaletteOutline,
    BagOutline,
    DiamondOutline,
    AppsOutline,
    SearchOutline
} from '@vicons/ionicons5'

// 新闻数据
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

// 当前选中的分类
const activeCategory = ref('clothing')

// 货源数据
const supplyData = ref({
    clothing: [
        { id: 1, title: '杂款毛衣开衫,工厂尾货库存,4元便宜清', price: '¥4', quantity: '300件全消' },
        { id: 2, title: '皮草外套,300件左右,清货25', price: '¥25', quantity: '300件全消' },
        { id: 3, title: '品牌杂款外套,300件左右,全清4.99元', price: '¥4.99', quantity: '300件全清' },
        { id: 4, title: '品牌羽绒服,1200件,S-2XL 三色,便宜清', price: '价格私聊', quantity: '1200件' },
        { id: 5, title: '90绒品牌羽绒服,27.8元清,10000件', price: '¥27.8', quantity: '10000件全消' },
        { id: 6, title: '人棉童装体恤,全清:元,5000件,工厂新发', price: '¥3.2', quantity: '5000件全清' }
    ],
    general: [
        { id: 1, title: '日用百货清仓,2元起', price: '¥2', quantity: '1000件' },
        { id: 2, title: '厨房用品尾货,5元清', price: '¥5', quantity: '500件' },
        { id: 3, title: '清洁用品库存,3元起', price: '¥3', quantity: '800件' },
        { id: 4, title: '文具用品尾货,1元起', price: '¥1', quantity: '2000件' },
        { id: 5, title: '家居用品清仓,8元起', price: '¥8', quantity: '600件' },
        { id: 6, title: '五金工具尾货,10元起', price: '¥10', quantity: '400件' }
    ],
    shoes: [
        { id: 1, title: '运动鞋尾货,15元起', price: '¥15', quantity: '1000双' },
        { id: 2, title: '皮鞋库存,20元起', price: '¥20', quantity: '800双' },
        { id: 3, title: '休闲鞋尾货,12元起', price: '¥12', quantity: '1200双' },
        { id: 4, title: '凉鞋清仓,8元起', price: '¥8', quantity: '1500双' },
        { id: 5, title: '靴子尾货,25元起', price: '¥25', quantity: '600双' },
        { id: 6, title: '帆布鞋库存,10元起', price: '¥10', quantity: '2000双' }
    ],
    beauty: [
        { id: 1, title: '化妆品尾货,5元起', price: '¥5', quantity: '500件' },
        { id: 2, title: '护肤品库存,8元起', price: '¥8', quantity: '800件' },
        { id: 3, title: '彩妆清仓,3元起', price: '¥3', quantity: '1000件' },
        { id: 4, title: '香水尾货,15元起', price: '¥15', quantity: '300件' },
        { id: 5, title: '面膜库存,2元起', price: '¥2', quantity: '2000件' },
        { id: 6, title: '洗护用品尾货,6元起', price: '¥6', quantity: '1200件' }
    ],
    bags: [
        { id: 1, title: '手提包尾货,10元起', price: '¥10', quantity: '800个' },
        { id: 2, title: '背包库存,15元起', price: '¥15', quantity: '600个' },
        { id: 3, title: '钱包清仓,5元起', price: '¥5', quantity: '1000个' },
        { id: 4, title: '旅行包尾货,20元起', price: '¥20', quantity: '400个' },
        { id: 5, title: '单肩包库存,12元起', price: '¥12', quantity: '700个' },
        { id: 6, title: '腰包尾货,8元起', price: '¥8', quantity: '900个' }
    ],
    accessories: [
        { id: 1, title: '首饰尾货,3元起', price: '¥3', quantity: '1500件' },
        { id: 2, title: '手表库存,20元起', price: '¥20', quantity: '500件' },
        { id: 3, title: '眼镜清仓,8元起', price: '¥8', quantity: '800件' },
        { id: 4, title: '帽子尾货,6元起', price: '¥6', quantity: '1000件' },
        { id: 5, title: '围巾库存,5元起', price: '¥5', quantity: '1200件' },
        { id: 6, title: '皮带尾货,4元起', price: '¥4', quantity: '900件' }
    ],
    other: [
        { id: 1, title: '电子产品尾货,50元起', price: '¥50', quantity: '200件' },
        { id: 2, title: '玩具库存,8元起', price: '¥8', quantity: '1000件' },
        { id: 3, title: '体育用品清仓,15元起', price: '¥15', quantity: '600件' },
        { id: 4, title: '汽车用品尾货,25元起', price: '¥25', quantity: '400件' },
        { id: 5, title: '宠物用品库存,12元起', price: '¥12', quantity: '800件' },
        { id: 6, title: '户外用品尾货,30元起', price: '¥30', quantity: '300件' }
    ]
})

// 当前显示的货源项目
const currentSupplyItems = computed(() => {
    return supplyData.value[activeCategory.value] || []
})

// 切换分类
const switchCategory = (categoryId) => {
    activeCategory.value = categoryId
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
    if (scrollTimer) {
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
    if (scrollTimer) {
        clearInterval(scrollTimer)
    }

    scrollTimer = setInterval(() => {
        if (isScrolling.value) {
            scrollOffset.value -= 1
            // 当滚动到一半时重置位置，实现无缝滚动
            if (Math.abs(scrollOffset.value) >= 200) {
                scrollOffset.value = 0
            }
        }
    }, 50)
}

// 群组数据
const groupItems = ref([
    { id: 1, name: '广东锦东服装尾货批发' },
    { id: 2, name: '广州庆丰服装批发群' },
    { id: 3, name: '常熟服装批发群' },
    { id: 4, name: '义乌百货批发群' },
    { id: 5, name: '江苏鞋靴批发交流' },
    { id: 6, name: '女装库存尾货批发交流群' },
    { id: 7, name: '童装货源批发交流群' },
    { id: 8, name: '服装百货库存厂家群' },
    { id: 9, name: '日化尾货群' },
    { id: 10, name: '彩妆批发货源交流群' }
])

// 公司数据
const companyItems = ref([
    { id: 1, name: '司魁库存服装批发', badge: '低价服装批发' },
    { id: 2, name: '小八个服装尾货批发' },
    { id: 3, name: '薛总库存服装批发' },
    { id: 4, name: '苏州苏之伟服饰有限公司' },
    { id: 5, name: '服装批发Apple(服装全品类)', badge: 'Apple 服装' },
    { id: 6, name: '三哥全品类库存购销' },
    { id: 7, name: '百业库存贸易 全品类' },
    { id: 8, name: '名粤服装尾货' },
    { id: 9, name: '江苏尾货刘哥' },
    { id: 10, name: '悦尚鞋贸诚信一手' }
])

// 生命周期
onMounted(() => {
    startScroll()
})

onUnmounted(() => {
    if (scrollTimer) {
        clearInterval(scrollTimer)
    }
})
</script>

<style lang="scss" scoped>
@use "@/assets/scss/pages/index.scss";
</style>
