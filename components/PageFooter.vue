<template>
  <div class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="copyright">
          <p>Copyright © 2000-2017.All rights reserved. 上海至存网络科技有限公司</p>
        </div>
        <div class="legal-info">
          <span class="icp">沪ICP备16011331号-3</span>
          <span class="security">沪公网安备31010102006000</span>
          <div class="license">
            <span class="shield-icon">🛡️</span>
            <span>工商营业执照</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Footer组件逻辑
</script>

<style scoped>
.footer {
  background-color: #1f2937;
  color: white;
  width: 100%;
  margin-top: auto;
  flex-shrink: 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  @apply py-8 text-center;
}

.copyright {
  @apply mb-4;
}

.copyright p {
  @apply text-sm text-gray-300;
}

.legal-info {
  @apply flex items-center justify-center space-x-6 text-xs text-gray-400;
}

.icp, .security {
  @apply hover:text-white transition-colors duration-200;
}

.license {
  @apply flex items-center space-x-1;
}

.shield-icon {
  @apply text-sm;
}
</style>
