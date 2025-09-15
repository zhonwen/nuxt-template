<template>
  <div class="clearance-page">
    <div class="container">
      <div class="tab-container">
        <div class="tab-buttons">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            :class="['tab-button', { active: activeTab === tab.id }]"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="tab-content">
          <div v-if="activeTab === 'qhfzjs'" class="tab-panel">
            <div class="image-container">
              <img
                src="@/assets/images/qhfs.png"
                alt="找活方式介绍"
                class="guide-image"
              />
            </div>
          </div>

          <div v-if="activeTab === 'qhmjwz'" class="tab-panel">
            <div class="article-container">
              <div class="article-item">
                <p class="article-title">
                  /* 清货系列文章，更详尽的清货、获客秘籍 */
                </p>
                <ArticleList collection="clearance" />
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
  title: '清货指南'
})
// 切换标签页数据
const tabs = [
  { id: "qhfzjs", label: "清货方式介绍" },
  { id: "qhmjwz", label: "清货秘籍文章" },
];

// 默认选中的标签页
const activeTab = ref("qhfzjs");
</script>

<style scoped lang="scss">
.clearance-page {
  box-sizing: border-box;
  margin: 15px 0;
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
  border-radius: 8px;
}

.page-title {
  font-size: 1.875rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2rem;
  color: #1f2937;
}

/* 切换组件样式 */
.tab-container {
  /* 切换容器样式 */
}

.tab-buttons {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
  border: none;
}

.tab-button {
  padding: 0.75rem 2rem;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #000000;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 8px;
  margin: 0;
  position: relative;
}

.tab-button:first-child {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-right: none;
}

.tab-button:last-child {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

.tab-button:hover {
  background-color: #f9fafb;
}

.tab-button.active {
  background: rgba(246, 83, 93, 1);
  color: #ffffff;
  border-color: #dc2626;
  z-index: 1;
}

.tab-button.active:first-child {
  border-right: none;
}

.tab-button.active:last-child {
  border-left: none;
}

.tab-content {
  min-height: 400px;
}

.tab-panel h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1.5rem;
  text-align: center;
}

.image-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 2rem;
}

.guide-image {
  max-width: 100%;
  height: auto;
}

.tab-panel p {
  text-align: center;
  color: #6b7280;
  font-size: 1.1rem;
  line-height: 1.6;
}
</style>
