// SSR 修复插件 - 仅在客户端运行
export default defineNuxtPlugin(() => {
  // 确保 window 对象存在
  if (typeof window !== 'undefined') {
    // 客户端特定逻辑
    console.log('SSR Fix Plugin: 客户端环境已初始化')
  }
})
