<template>
  <div class="wholesale-page">
    <div class="container">
      <img src="@/assets/images/pfsc.png" class="wholesale-image">

      
      <n-popover trigger="hover" placement="top">
            <template #trigger>
              <div class="position-image"/>
            </template>
            <img
              src="@/assets/images/customer.png"
              alt="精选货源不够看?→全部货源"
              style="width: 180px;"
            />
          </n-popover>
      
    </div>
  </div>
</template>

<script setup>
// 批发市场页面逻辑
// 设置页面标题
useHead({
  title: '批发市场'
})
</script>

<style scoped>
.wholesale-page {
  box-sizing: border-box; 
}

.container {
  /* padding:0 50px; */
  max-width: 1200px;
  margin: 0 auto;
  margin-top: -10px;
  position: relative;
}

.wholesale-image{
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.position-image{
  position: absolute;
  bottom: 143px;
  left:50%;
  transform: translate(-50%, 0);
  width:225px ;
  height:52px ;
  border-radius: 52px;
  background: rgb(255, 255, 255,0.1);
  cursor: pointer;
}
</style>
