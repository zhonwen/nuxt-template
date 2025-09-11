// https://nuxt.com/docs/api/configuration/nuxt-config

import Components from 'unplugin-vue-components/vite';
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers';
import { resolve } from 'path';
export default defineNuxtConfig({
  app: {
    head: {
      titleTemplate: "%s - 货源平台",
      title: "货清清",
      charset: "utf-8",
      htmlAttrs: {
        lang: "zh-cn",
      },
      meta: [
        { name: "description", content: "帮助地摊、电商、直播、外贸的买家进货，200W+货源，10W+供应商" },
        { name: "keywords", content: "货源,批发,进货,电商,直播,外贸,库存尾货" },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.cn/css2?family=Noto+Serif+SC:wght@200..900&display=swap'
        }
      ],
    },
  },
  modules: [
    "@nuxt/content",
    "@nuxtjs/tailwindcss",
  ],
  content: {
    dir: 'content',  // 模块会扫描项目根目录下的 content 文件夹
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
    "@/assets/scss/pages/index.scss",
  ],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  devServer: {
    open: true, // 启动时自动打开浏览器
    port: 3000,
    host: 'localhost'
  },
  build: {
    // optimizeCss: true,
    // transpile: [], // 只 transpile 必要的依赖
    // cache: true // 启用构建缓存
  },
  vite: {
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

    ssr: {
      noExternal: [
        'moment',
        'naive-ui',
        '@juggle/resize-observer',
        '@css-render/vue3-ssr'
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
  },
});