<template>
    <div class="groups-section">
        <div class="container-inner">
            <div class="groups-grid">
                <!-- 库存尾货群 -->
                <div class="groups-column">
                    <SectionTitle title="1000+ 库存尾货群" description="全品类、各地区，群员活跃，专注库存尾货对接" button-text="加群 >" />
                    <div class="groups-image-container">
                        <img src="~/assets/images/kcwh.png" alt="库存尾货群" class="groups-image" />
                    </div>
                </div>

                <!-- 行业名录 -->
                <div class="groups-column">
                    <SectionTitle title="10W+ 行业名录" description="汇聚全国尾货商，货源上新实时掌握，一键对接" button-text="更多行业名录信息>" />
                    <div class="groups-image-container">
                        <img src="~/assets/images/hyml.png" alt="行业名录" class="groups-image" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
// 组件逻辑已简化，不再需要模拟数据
</script>

<style lang="scss" scoped>
// 导入变量和mixins
@use "@/assets/scss/_variables" as *;
@use "@/assets/scss/_mixins" as *;
.groups-section{
    margin-bottom: $spacing-12;
    box-sizing: border-box;
}
.groups-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $spacing-12;

    @include mobile {
        grid-template-columns: 1fr;
        gap: $spacing-8;
    }
}

.groups-column {
    display: flex;
    flex-direction: column;
    gap: $spacing-6;
}

.groups-header {
    @include flex-between;
    align-items: flex-start;
}

.groups-title {
    font-size: $text-2xl;
    font-weight: bold;
    color: $text-primary;
}

.groups-subtitle {
    color: $text-secondary;
    font-size: $text-sm;
    margin-top: $spacing-2;
}

.more-btn {
    color: $primary-color;
    cursor: pointer;
    transition: color $transition-normal;
    font-size: $text-sm;
    background: none;
    border: none;

    &:hover {
        color: $primary-hover;
    }
}

.groups-image-container {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: $spacing-4;
}

.groups-image {
    width: 554px;
    height: 308px;
    object-fit: cover;
    border-radius: $rounded-lg;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    transition: transform $transition-normal;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }

    @include mobile {
        width: 100%;
        height: auto;
        max-width: 554px;
    }
}
</style>
