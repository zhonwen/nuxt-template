<template>
  <div>
    <bannerSection
      :title-texts="guideTitleTexts"
      :stat-items="guideStatItems"
    />
    <div class="guide-page">
      <div class="container">
        <!-- 找货方式介绍 -->
        <div class="guide-content">
          <div class="guide-title">/* 多种找货方式，让找货更轻松 */</div>

          <!-- 找货方式列表 -->
          <div class="methods-list">
            <div class="methods-item">
              <div class="method-image">
                <img src="@/assets/images/zh-su.png" class="method-img" />
              </div>
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">在200W+货源里搜索找货</div>
                  <p class="method-desc">货源多、更新频率快、全品类都有</p>
                  <p class="method-desc">
                    可使用地区、价格、数量筛选功能快速找货
                  </p>
                  <p class="method-desc">订阅仓库上新，第一时间获取新到好货</p>
                </div>
              </div>
            </div>
            <!--  合作伙伴 -->
            <div class="methods-item">
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">
                    在10W+行业名录里找供应商、合作伙伴
                  </div>
                  <p class="method-desc">卖家的实体仓库&线下档口合集</p>
                  <p class="method-desc">支持在线联系、实地看货，放心拿货</p>
                </div>
              </div>
              <div class="method-image">
                <img src="@/assets/images/zh-hyml.png" class="method-img" />
              </div>
            </div>
            <!-- 微信群 -->
            <div class="methods-item">
              <div class="method-image">
                <img
                  src="@/assets/images/zh-wxq.png"
                  alt="采购单"
                  class="method-img"
                />
              </div>
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">1000+行业微信群任选加入</div>
                  <p class="method-desc">
                    按货源品类、地区入群，也可以选择综合群
                  </p>
                  <p class="method-desc">高质量群，无垃圾广告，只讨论货源</p>
                  <p class="method-desc">群小助手每日编辑货源推荐</p>
                </div>
              </div>
            </div>
            <!-- 发布采购单 -->
            <div class="methods-item">
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">发布采购单，坐等商家来对接</div>
                  <p class="method-desc">
                    面向10W+供应商发布采购单，省去四处寻找的麻烦
                  </p>
                  <p class="method-desc">
                    供应商会根据你的需求来推荐货品，让找货更精准、高效
                  </p>
                </div>
              </div>
              <div class="method-image">
                <img
                  src="@/assets/images/zh-fb.png"
                  alt=""
                  class="method-img"
                  style="object-fit: contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 找货指南页面逻辑
// 设置页面标题
useHead({
  title: "找货指南",
});

// 切换标签页数据
const tabs = [
  { id: "zhfs", label: "找货方式介绍" },
  { id: "other1", label: "找货攻略文章" },
];

// 默认选中的标签页
const activeTab = ref("zhfs");

// 传递给 bannerSection 组件的标题文本
const guideTitleTexts = ref(["帮助地摊、电商、直播、外贸的买家找货"]);

// 传递给 bannerSection 组件的统计项
const guideStatItems = ref([
  "200W+ 货源，每日更新",
  "10W+供应商，支持在线对接、线下看货",
]);
</script>

<style scoped lang="scss">
@use "@/assets/scss/mixins" as *;
.guide-page {
  box-sizing: border-box;
  // margin: 15px 0;
}

.article-container {
  min-height: 800px;
  .article-title {
    color: rgba(34, 34, 34, 1);
    font-size: 22px;
    font-weight: 500;
    line-height: 50px;
  }
}

.container {
  padding: 50px;
  max-width: 1200px;
  min-width: 1200px; /* 确保最小宽度 */
  margin: 0 auto;
  background-color: #ffffff;
  // border-radius: 8px;
}

.page-title {
  font-size: 1.875rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2rem;
  color: #1f2937;
}

.methods-item {
  display: flex;
  .method-image {
    width: 640px;
    // height: 355px;
    @include flex-center;
    background-color: #fff;
    .method-img {
      width: 100%;
      height: 100%;
      flex-shrink: 0;
      object-fit: cover;
    }
  }
  .method-row {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 560px;
    padding: 0 20px;
    box-sizing: border-box;
    .method-content {
      width: 100%;
      @include flex-column;
      align-items: center;
      .method-title {
        color: rgba(34, 34, 34, 1);

        font-size: 20px;
        font-weight: 500;
        line-height: 26px;
        margin-bottom: 15px;
      }

      .method-desc {
        color: rgba(90, 90, 90, 1);
        font-size: 16px;
        font-weight: 400;
        line-height: 26px;
      }
    }
  }
}

.guide-content {
}

.guide-title {
  font-size: 24px;
  font-weight: 500;
  text-align: center;
  color: #1f2937;
  margin-bottom: 40px;
}

.methods-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 1150px;
  margin: 0 auto;
}
</style>
