export default {
  scrollBehavior(to, from, savedPosition) {
    // 在按下 后退/前进 按钮时。就会像浏览器的原生表现那样
    if (savedPosition) {
      return savedPosition;
    }

    // 如果存在 hash，按锚点滚动，并考虑固定导航栏高度偏移
    if (to.hash) {
      return {
        el: to.hash,
        top: 80,
        behavior: 'smooth'
      };
    }

    return { top: 0 };
  },
};
