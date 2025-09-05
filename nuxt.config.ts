// https://nuxt.com/docs/api/configuration/nuxt-config

import Components from 'unplugin-vue-components/vite';
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers';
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
    },
  },
  css: [
    "@/assets/main.css",
  ],
  modules: [
    "@nuxtjs/tailwindcss",
  ],
  build: {
  },
  vite: {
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
      include: ['@vicons/ionicons5']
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