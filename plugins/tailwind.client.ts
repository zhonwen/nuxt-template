export default defineNuxtPlugin(() => {
  // 确保 Tailwind CSS 在客户端正确加载
  if (process.client) {
    // 添加一个类来标识样式已加载
    document.documentElement.classList.add('tailwind-loaded')
    
    // 防止样式闪烁
    const style = document.createElement('style')
    style.textContent = `
      .tailwind-loading * {
        visibility: hidden;
      }
      .tailwind-loaded * {
        visibility: visible;
      }
    `
    document.head.appendChild(style)
  }
})
