// 常用缓存时间常量（毫秒）
export const CACHE_TIMES = {
  SHORT: 30 * 1000,        // 30秒 - 实时数据
  MEDIUM: 2 * 60 * 1000,   // 2分钟 - 商品搜索等
  LONG: 10 * 60 * 1000,    // 10分钟 - 用户信息等
  VERY_LONG: 60 * 60 * 1000, // 1小时 - 静态配置等
};


//商品搜索API - 使用 $fetch (适用于组件已挂载的情况,不支持缓存)
export function useGoodsSearchApiWithFetch(body) {
  return useHttpPostWithFetch("/pub/huoqq/v3/search/goods/get", {
    body,
  });
}

// 获取商品详情
// https://huoqingqing.com/pub/view/goods/8a7580f19932d2f9019937aa4b7f565e/get/
export function useGoodsDetailApi(goodId) {
  return useHttpPostWithFetch(`/pub/view/goods/${goodId}/get`, {
    body: {},
  }); 
}

// // 获取商品详情（
// export function useGoodsDetailApi(query = {}) {
//   let q = useQueryToString(query);
//   return useHttpGet("goodsDetail", `/pub/huoqq/v3/goods/detail${q}`, {
//     lazy: true,
//   });
// }
