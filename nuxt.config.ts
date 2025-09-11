// https://nuxt.com/docs/api/configuration/nuxt-config

import Components from 'unplugin-vue-components/vite';
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers';
import { resolve } from 'path';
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