<template>
  <div>
    <div class="knowledge-page">
      <div class="container">
        <!-- 切换组件 -->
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
            <!-- 找货攻略文章 -->
            <div v-if="activeTab === 'zhgl'" class="tab-panel">
              <div class="article-container">
                <div class="article-item">
                  <p class="article-title">
                    /* 找货系列文章，入门、进阶都适用 */
                  </p>
                  <ArticleList type="找货" />
                </div>
              </div>
            </div>

            <!-- 清货秘籍文章 -->
            <div v-if="activeTab === 'qhmj'" class="tab-panel">
              <div class="article-container">
                <div class="article-item">
                  <p class="article-title">
                    /* 清货系列文章，更详尽的清货、获客秘籍 */
                  </p>
                  <ArticleList type="清货" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 知识库页面逻辑
// 设置页面标题
useHead({
  title: "知识库",
});

// 切换标签页数据
const tabs = [
  { id: "zhgl", label: "找货攻略" },
  { id: "qhmj", label: "清货秘籍" },
];

// 默认选中的标签页
const activeTab = ref("zhgl");

// 传递给 bannerSection 组件的标题文本
const knowledgeTitleTexts = ref([
  '知识库 - 专业找货清货指南',
  '汇聚找货攻略与清货秘籍'
]);

// 传递给 bannerSection 组件的统计项
const knowledgeStatItems = ref([
  '100+ 专业文章，持续更新',
  '涵盖找货、清货全流程',
  '实战经验分享，助您成功'
]);
</script>

<style scoped lang="scss">
.knowledge-page {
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
