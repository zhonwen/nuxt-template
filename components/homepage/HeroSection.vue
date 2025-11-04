<template>
    <section class="hero-section">
        <div class="hero-content">
            <div class="hero-title">
                <p>专业的库存尾货信息平台</p>
                <p>让找货、清货更高效</p>
            </div>
            <div class="hero-stats">
                <div class="stat-item">
                    <n-icon :component="CheckmarkCircleOutline" size="20" color="#ffffff" />
                    <span>为30万+行业用户提供海量、精准的全品类库存尾货供求信息</span>
                </div>
                <div class="stat-item">
                    <n-icon :component="CheckmarkCircleOutline" size="20" color="#ffffff" />
                    <span>1万+行业群聊、10万+行业名录、2000+批发市场档口</span>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { CheckmarkCircleOutline } from '@vicons/ionicons5'
</script>

<style lang="scss" scoped>
// 导入变量和mixins
@use "@/assets/scss/_variables" as *;
@use "@/assets/scss/_mixins" as *;

// Hero Section
.hero-section {
    color: white;
    padding: $spacing-20 0;
    height: 450px;
    @include flex-center;
    position: relative;
    overflow: hidden;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image: url('@/assets/images/home-banner.png');
        z-index: 0;
        background-size: cover;
        background-position: center;
    }
}

.hero-content {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1128px;
    display: flex;
    flex-direction: column;
}

.hero-title p {
    font-size: $text-4xl;
    line-height: $spacing-4;
    font-weight: bold;
    font-family: 'Noto Serif SC', serif;
    margin-bottom: $spacing-8;
}

.hero-stats {
    font-size: $text-lg;
    margin-bottom: $spacing-2;

    .stat-item {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: $spacing-2;
        font-size: $text-lg;

        span {
            flex: 1; // 让文字占据剩余空间
        }
    }
}
</style>
