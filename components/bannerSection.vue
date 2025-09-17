<template>
  <section class="hero-section" :style="{ backgroundImage: `url(${bannerImage})` }">
    <div class="hero-content">
      <div class="hero-title">
        <p v-for="(title, index) in titleTexts" :key="index">{{ title }}</p>
      </div>
      <div class="hero-stats">
        <div v-for="(stat, index) in statItems" :key="index" class="stat-item">
          <!-- <n-icon
            :component="CheckmarkCircleOutline"
            size="20"
            color="#ffffff"
          /> -->
          <span>{{ stat }}</span>
        </div>
      </div>
      <!-- <div v-if="buttonText" class="hero-button">{{ buttonText }}</div> -->
      <div v-if="buttonText">
        <n-popover trigger="hover" placement="bottom">
          <template #trigger>
            <div class="hero-button">{{ buttonText }}</div>
          </template>
          <img src="@/assets/images/smkh-code.png" style="width: 180px" />
        </n-popover>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import { CheckmarkCircleOutline } from "@vicons/ionicons5";
import defaultBannerImage from "@/assets/images/default-banner.png";

// 定义 props
const props = defineProps({
  titleTexts: {
    type: Array,
    default: () => [],
  },
  statItems: {
    type: Array,
    default: () => [],
  },
  buttonText: {
    type: String,
    default: "",
  },
  bannerImage: {
    type: String,
    default: defaultBannerImage,
  },
});

// 使用 props 或默认值
const titleTexts = computed(() => props.titleTexts);
const statItems = computed(() => props.statItems);
const bannerImage = computed(() => props.bannerImage);
</script>

<style lang="scss" scoped>
// 导入变量和mixins
@use "@/assets/scss/_variables" as *;
@use "@/assets/scss/_mixins" as *;

// Hero Section
.hero-section {
  color: white;
  @include flex-center;
  flex-direction: column;
  height: 300px;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    // background-image: url('@/assets/images/home-banner.png');
    // background-color: #f6535d;
    // z-index: 0;
    // background-size: cover;
    // background-position: center;
  }
}

.hero-button {
  /* 下载按钮 */
  min-width: 183px;
  height: 36px;
  /* 自动布局 */
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 5;
  //   padding: 10px 20px 10px 20px;
  box-sizing: border-box;
  border: 1px solid rgba(255, 255, 255, 1);
  border-radius: 50px;
  background: rgba(255, 255, 255, 0.1);
  font-size: 13px;
  font-weight: 400;
  line-height: 16px;
  cursor: pointer;
}
.hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  @include flex-center;
  flex-direction: column;
}

.hero-title p {
  font-size: 42px;
  font-weight: 700;
  line-height: 60px;
  //   margin-bottom: 15px;
  text-align: center;
}

.hero-stats {
  font-size: 18px;
  font-weight: 400;
  line-height: 35px;
  margin-bottom: 15px;

  .stat-item {
    display: flex;
    align-items: center;
    gap: 10px;
  }
}
</style>
