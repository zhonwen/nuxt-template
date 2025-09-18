export default defineEventHandler((event) => {
  // 简单的健康检查端点
  // 返回200状态码和基本的健康状态信息
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
  };
});