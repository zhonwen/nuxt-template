<template>
  <div class="about-page">
    <bannerSection
      :title-texts="guideTitleTexts"
      :banner-image="guideBannerImage"
    />
    <div class="container">
      <!-- 上半部分：左右分栏 -->
      <div class="top-section">
        <div class="main-layout">
          <!-- 左侧主要内容区域 -->
          <div class="main-content">
            <!-- 平台简介 -->
            <section class="content-section">
              <div class="page-title">平台简介</div>
              <p class="section-text">
                天天货清清库存尾货信息平台创立于 2016
                年，由上海至存网络科技有限公司运营。平台通过互联网和大数据技术，帮助买卖双方精准匹配供需，让买家能轻松找到所需的低价好货，也让卖家货源得以快速流转，减轻库存压力。
              </p>
            </section>

            <!-- 平台买家服务 -->
            <section class="content-section">
              <div class="subsection-title">平台买家服务</div>
              <ul class="service-list">
                <li class="service-item">订阅查看最新货源、精选好货</li>
                <li class="service-item">根据货源偏好提供定向推荐</li>
                <li class="service-item">
                  提供国内产地批发市场（包括档口）、尾货仓名录，可见详尽的介绍及货源展厅
                </li>
                <li class="service-item">
                  总结电商、地摊、直播、外贸、实体店拿货攻略
                </li>
              </ul>
            </section>

            <!-- 平台卖家服务 -->
            <section class="content-section">
              <div class="subsection-title">平台卖家服务:</div>
              <ul class="service-list">
                <li class="service-item">提供高曝光、采购单、买家线索</li>
                <li class="service-item">
                  提升清货效率，解决资源与流量不足的问题。
                </li>
              </ul>
            </section>
          </div>

          <!-- 右侧图片区域 -->
          <div class="image-placeholder">
            <img
              src="@/assets/images/ptjj.png"
              alt="平台介绍"
              class="placeholder-image"
            />
          </div>
        </div>
      </div>

      <!-- 下半部分：左右分栏 -->
      <div class="bottom-section">
        <div class="team-layout">
          <!-- 图片占位符 -->
          <div class="image-placeholder">
            <img
              src="@/assets/images/ptjj.png"
              alt="平台介绍"
              class="placeholder-image"
            />
          </div>
          <!-- 团队介绍文字 -->
          <section class="content-section-team">
            <div class="page-title">团队介绍</div>
            <p class="section-text">
              上海至存网络科技有限公司是一家专注互联网信息服务与拍卖技术的技术型公司。核心成员来自知名电商与批发平台，深耕尾货行业多年。
            </p>
            <p class="section-text" style="margin-top: 30px;">
              目前已服务全国 30W+ 行业用户+，每周访问量40万+，每日贡献采购商机100+，每日撮合成交50万+。
            </p>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import aboutBannerImage from "@/assets/images/guanyu.png";
// 关于我们页面逻辑
// 设置页面标题
useHead({
  title: "关于我们",
});
const guideTitleTexts = ref(["专业库存尾货信息平台", "让清货、找货更简单"]);
const guideBannerImage = ref(aboutBannerImage);
</script>

<style scoped lang="scss">
.about-page {
  box-sizing: border-box;
  background-color: #ffffff;
  min-height: 100vh;
}

.container {
  padding: 50px 0;
  max-width: 1200px;
  margin: 0 auto;
  background-color: #ffffff;
}

.top-section {
  padding-bottom: 1rem;
}

.bottom-section {
  display: flex;
  .team-layout {
    display: flex;
  }
  .content-section-team {
    flex: 1;
    background-color: white;
    padding: 0;
    width: 690px;
    margin-left: 35px;
    margin-top: 60px;
  }
}

.main-layout {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.main-content {
  background-color: white;
  padding: 0;
  width: 690px;
}

.sidebar {
  width: 300px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}

.content-section {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}
.page-title {
  font-size: 24px;
  font-weight: 500;
  line-height: 26px;
  margin-bottom: 20px;
}
.section-title {
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
}

.subsection-title {
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  margin-block: 5px;
}

.section-text {
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  &:last-child {
    margin-bottom: 0;
  }
}

.service-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.service-item {
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: #000000;
  padding-left: 10px;
  position: relative;

  &:before {
    content: "•";
    color: #000000;
    font-weight: bold;
    position: absolute;
    left: 0;
  }

  &:last-child {
    margin-bottom: 0;
  }
}

.image-placeholder {
  /* 平台图片 */
  width: 460px;
  height: 310px;
  margin-top: 25px;
}

.placeholder-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
