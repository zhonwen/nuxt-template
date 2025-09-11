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
  min-width: 1200px; /* 确保最小宽度 */
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  padding: 2rem 0;
  text-align: center;
}

.copyright {
  margin-bottom: 1rem;
}

.copyright p {
  font-size: 0.875rem;
  color: #d1d5db;
}

.legal-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  font-size: 0.75rem;
  color: #9ca3af;
}

.icp, .security {
  transition: color 0.2s;
}

.icp:hover, .security:hover {
  color: white;
}

.license {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.shield-icon {
  font-size: 0.875rem;
}
</style>
