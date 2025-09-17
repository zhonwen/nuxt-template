<template>
  <div>
    <bannerSection
      :title-texts="guideTitleTexts"
      :stat-items="guideStatItems"
    />
    <div class="clearance-page">
      <div class="container">
        <div class="guide-content">
          <div class="guide-title">/* 多种清货方式，助力高效清货 */</div>
          <div class="methods-list">
            <div class="methods-item">
              <div class="method-image">
                <img src="@/assets/images/qh-fbhy.png" class="method-img" />
              </div>
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">发布货源，有机会被20万+买家看到</div>
                  <p class="method-desc">简单认证即可免费发布</p>
                  <p class="method-desc">
                    发布的货源至少被1000+买家看到
                  </p>
                  <p class="method-desc">优质货源更有机会获得平台推荐</p>
                </div>
              </div>
            </div>
            <!--  微信群 -->
            <div class="methods-item">
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">
                    高质量微信群，直接对接买家                  </div>
                  <p class="method-desc">按货源品类、地区入群，也可以选择综合群
</p>
                  <p class="method-desc">高质量群，无垃圾广告，只讨论货源</p>
                  <p class="method-desc">您可以在群里对接买家</p>
                </div>
              </div>
              <div class="method-image">
                <img src="@/assets/images/qh-wxq.png" class="method-img" />
              </div>
            </div>
            <!-- 采购单 -->
            <div class="methods-item">
              <div class="method-image">
                <img
                  src="@/assets/images/qh-cgd.png"
                  alt=""
                  class="method-img"
                />
              </div>
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">1万+采购单，主动聊商机</div>
                  <p class="method-desc">
                    地摊、直播、电商、实体、外贸等买家找货中

                  </p>
                  <p class="method-desc">每日更新采购单</p>
                  <p class="method-desc">可以获取联系方式、线报价</p>
                </div>
              </div>
            </div>
            <!-- 试试匹配 -->
            <div class="methods-item">
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">买家线索实时匹配</div>
                  <p class="method-desc">
                    将卖家货源和买家需求进行分析匹配


                  </p>
                  <p class="method-desc">
                    发布货源立即匹配买家线索
                  </p>
                  <p class="method-desc">货源越丰富，线索数量越多</p>
                </div>
              </div>
              <div class="method-image">
                <img
                  src="@/assets/images/qh-sspp.png"
                  alt=""
                  class="method-img"
                  style="object-fit: contain"
                />
              </div>
            </div>
            <!-- 极速推服务 -->
            <div class="methods-item">
              <div class="method-image">
                <img
                  src="@/assets/images/qh-jst.png"
                  alt=""
                  class="method-img"
                  style="object-fit: contain"
                />
              </div>
              <div class="method-row">
                
                <div class="method-content">
                  <div class="method-title">极速推服务</div>
                  <p class="method-desc">
                    立刻带来流量，快速清库存
                  </p>
                  <p class="method-desc">
                    平台置顶 1 天 + 朋友圈推广 + 1000+ 群推广
                  </p>
                  <p class="method-desc">适合需要短时间快速清货的卖家</p>
                </div>
              </div>
             
            </div>
             <!-- 推广套餐 -->
             <div class="methods-item">
              <div class="method-row">
                <div class="method-content">
                  <div class="method-title">推广套餐</div>
                  <p class="method-desc">
                    立刻带来流量，快速清库存



                  </p>
                  <p class="method-desc">
                    平台置顶 1 天 + 朋友圈推广 + 1000+ 群推广
                  </p>
                  <p class="method-desc">适合需要短时间快速清货的卖家</p>
                </div>
              </div>
              <div class="method-image">
                <img
                  src="@/assets/images/qh-tgtc.png"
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
// 清货指南页面逻辑
// 设置页面标题
useHead({
  title: "清货指南",
});
// 切换标签页数据
const tabs = [
  { id: "qhfzjs", label: "清货方式介绍" },
  { id: "qhmjwz", label: "清货秘籍文章" },
];
// 传递给 bannerSection 组件的标题文本
const guideTitleTexts = ref(["解决库存商清货/获客的问题"]);

// 传递给 bannerSection 组件的统计项
const guideStatItems = ref([
  "加入天天货清清，连接20W+精准买家",
  "涵盖地摊、直播、电商、实体、外贸等终端客户",
]);

// 默认选中的标签页
const activeTab = ref("qhfzjs");
</script>

<style scoped lang="scss">
@use "@/assets/scss/mixins" as *;
.clearance-page {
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
  .methods-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 1150px;
  margin: 0 auto;
}
  .guide-title {
    font-size: 24px;
    font-weight: 500;
    text-align: center;
    color: #1f2937;
    margin-bottom: 40px;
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
}
</style>
