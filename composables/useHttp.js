import { createDiscreteApi } from "naive-ui";

export const fetchConfig = {
  baseURL: "https://huoqingqing.com",
  headers: {
    "Content-Type": "application/json",
  },
};

function useGetFetchOptions(options = {}) {
  options.baseURL = options.baseURL ?? fetchConfig.baseURL;
  options.headers = options.headers ?? {
    "Content-Type": "application/json",
  };
  options.initialCache = options.initialCache ?? false;
  options.lazy = options.lazy ?? false;
  
  // 设置默认缓存过期时间（毫秒）
  // 默认30s缓存，可以根据需要手动设置不同的时间
  options.cacheTTL = options.cacheTTL ?? 30 * 1000;

  // 用户登录，默认传token
  const token = useCookie("token");
  if (token.value) {
    options.headers.token = token.value;
  }

  // 禁止响应式
  if (options.body) {
    const rawBody = toRaw(options.body);
    options.body = typeof rawBody === "object" ? { ...rawBody } : rawBody;
  }

  return options;
}

export async function useHttp(key, url, options = {}) {
  options = useGetFetchOptions(options);
  options.key = key;

  if (options.$) {
    return await $fetch(url, options).then((res) => {
      return res || {};
    }).catch((err) => {
      const msg = err?.data?.data || err?.message;
      if (process.client) {
        const { message } = createDiscreteApi(["message"]);
        message.error(msg || "服务端错误");
      }
      error.value = msg;
      return {
        data,
        error,
      };
    });
  }

  let res = await useFetch(url, {
    ...options,
    // 相当于响应拦截器
    transform: (rawApiResponse) => {
      return rawApiResponse;
    },
    // 使用 Nuxt 原生的缓存机制，设置 defaultTTL
    defaultTTL: options.cacheTTL || 30 * 1000, // 默认30秒
  });

  // 客户端错误处理
  if (process.client && res.error.value) {
    const msg = res.error.value?.data?.data || res.error.value?.message;
    if (!options.lazy) {
      const { message } = createDiscreteApi(["message"]);
      message.error(msg || "服务端错误");
    }
  }
  return res && res.data && res.data.value || {};
}

// GET请求
export function useHttpGet(key, url, options = {}) {
  options.method = "GET";
  return useHttp(key, url, options);
}

// POST请求 - 存在缓存  - 一般用初始化缓存相关的请求操作
export function useHttpPost(key, url, options = {}) {
  options.method = "POST";
  return useHttp(key, url, options);
}

// POST请求 - 实时请求 -  使用 $fetch (适用于组件已挂载的情况)
export function useHttpPostWithFetch(url, options = {}) {
  options.method = "POST";
  options.$ = true; // 标记使用 $fetch
  return useHttp(null, url, options);
}
