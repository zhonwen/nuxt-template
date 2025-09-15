<template>
    <div class="groups-section">
        <div class="container-groups" style="background-color: #f9f9f9;">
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
    gap: $spacing-6;
    min-width: 0; /* 防止网格收缩 */
}

.groups-column {
    display: flex;
    flex-direction: column;
    gap: $spacing-6;
    background-color: $bg-primary;
    border-radius: $rounded-lg;
    padding: $spacing-6;
    @include shadow-level(1);
    // &:hover {
    //     transform: translateY(-2px);
    //     box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    // }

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
   
    
}

// 从 index.scss 移过来的样式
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

.groups-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $spacing-4;
}

.group-item {
    @include flex-center;
    gap: $spacing-3;
    padding: $spacing-3;
    background-color: $bg-light;
    border-radius: $rounded-lg;
    transition: background-color $transition-normal;

    &:hover {
        background-color: $border-color;
    }
}

.group-icon {
    font-size: $text-lg;
}

.group-name {
    font-size: $text-sm;
    color: $text-secondary;
    flex: 1;
}

.group-badge {
    background-color: #fef2f2; // red-50
    color: $primary-color;
    font-size: $text-xs;
    padding: $spacing-1 $spacing-2;
    border-radius: $rounded;
}
</style>
