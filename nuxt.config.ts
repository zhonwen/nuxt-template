// https://nuxt.com/docs/api/configuration/nuxt-config

import Components from 'unplugin-vue-components/vite';
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers';
export default defineNuxtConfig({
  app: {
    head: {
      titleTemplate: "货清清 - %s",
      title: "货清清",
      charset: "utf-8",
      htmlAttrs: {
        lang: "zh-cn",
      },
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" },
        { name: "description", content: "帮助地摊、电商、直播、外贸的买家进货，200W+货源，10W+供应商" },
        { name: "keywords", content: "货源,批发,进货,电商,直播,外贸,库存尾货" },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.cn/css2?family=Noto+Serif+SC:wght@200..900&display=swap'
        },
        {
          rel: 'icon',
          type: 'image/png',
          href: '/images/logo.png'
        }
      ],
    },
  },
  modules: [
    "@nuxt/content",
  ],
  plugins: [
    '~/plugins/ssr-fix.client.ts'
  ],
  content: {
    // 配置markdown解析
    // markdown: {
    //   // 启用代码高亮
    //   highlight: {
    //     theme: 'github-dark'
    //   }
    // }
  },
  css: [
    "@/assets/main.css",
  ],
  postcss: {
    plugins: {
      autoprefixer: {},
    },
  },
  devServer: {
    port: 3000,
    host: 'localhost'
  },
  build: {
    // optimizeCss: true,
    // transpile: [], // 只 transpile 必要的依赖
    // cache: true // 启用构建缓存
  },
  ssr: true, // 确保 SSR 开启
  // 禁用某些组件的 SSR
  components: {
    global: true,
    dirs: ['~/components']
  },
  vite: {
    logLevel: 'error', // 只显示错误，不显示警告
    css: {
      preprocessorOptions: {
        scss: {
          // 不再需要全局导入，使用 @use 替代
        }
      }
    },
    plugins: [
      Components({
        resolvers: [NaiveUiResolver()] // 自动注册 components 目录下的组件
      })
    ],
    define: {
      // 确保在服务端环境中 window 和 document 被正确处理
      global: 'globalThis',
      'process.client': 'typeof window !== "undefined"',
      'process.server': 'typeof window === "undefined"',
    },
    ssr: {
      noExternal: [
        'moment',
        'naive-ui',
        '@juggle/resize-observer',
        '@css-render/vue3-ssr',
        '@vicons/ionicons5',
        '@vicons/fluent',
        'css-render',
        'vueuc'
      ]
    },
    envDir: '~/env', // 指定环境变量目录
    optimizeDeps: {
      include: [
        '@vicons/ionicons5',
        '@vicons/fluent'
      ]
      // include: [], // 只预构建必要的依赖
      // exclude: []
    }
  },
  imports: {
    dirs: ["apis"],
  },
  nitro: {
    // 缩小捆绑包
    minify: true,
    // 关闭源映射生成
    sourceMap: false,
    // SSR 配置
    experimental: {
      wasm: true
    },
    // 静态站点生成配置
    prerender: {
      failOnError: false, // 不因错误停止预渲染
      crawlLinks: false, // 不自动爬取链接
      routes: [
        // 静态路由
        '/',
        '/about',
        '/clearance',
        '/featured',
        '/guide',
        '/wholesale',
        '/knowledge',
        // 文章路由
        '/article/my-post',
        '/article/goodshop-01',
        '/article/goodshop-02',
        '/article/goodshop-03',
        '/article/goodshop-04',
        '/article/clearn-01',
        '/article/clearn-02',
      ]
    }
  },
  // 处理客户端/服务端代码分离
  runtimeConfig: {
    public: {
      // 这些配置可以在客户端和服务端都访问
    }
  },
});