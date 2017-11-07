# 前端开发指南

## 主要技术栈

前段框架：Vue 2.0 + Vuex
移动 UI 框架: [MintUI](https://github.com/ElemeFE/mint-ui/) + fork [Vux](https://github.com/airyland/vux)
构建打包工具：Webpack 2.0，Gulp, IconFontGenerator

## 特点

浏览器单页应用 SPA (用户体验友好) + 服务器端渲染 SSR （搜索引擎友好）

## 项目目录

```
├── README.md
├── mock // HTTP API 数据模拟
│   ├── data
│   │   └── users.js // 数据
│   ├── package.json
│   ├── portal.js // 数据入口1
│   ├── admin.js // 数据入口2
│   ├── util.js
│   └── server.js // WEB 服务
└── portal
    ├── build
    │   ├── setup-dev-server.js
    │   ├── utils.js
    │   ├── webpack.base.config.js // 打包的基础配置
    │   ├── webpack.client.config.js // 打包客户端的配置
    │   └── webpack.server.config.js // 打包服务器端的配置
    ├── config // 各环境的配置（test, dev, prod）
    │   ├── dev.env.js
    │   ├── index.js
    │   ├── prod.env.js
    │   └── test.env.js
    ├── dist
    │   └── ... // 打包输出结果
    ├── gulpfile.js // svg => fonticon 工具
    ├── index.html
    ├── logger.js // 服务器端日志工具
    ├── package.json
    ├── server.js // 服务器端程序入口
    └── src
        ├── app // 应用 UI 逻辑部分
        │   ├── user // 子模块 (页面)
        │   │   └── ...
        │   ├── home
        │   │   └── ...
        │   ├── app.html // 模板
        │   ├── app.less // 样式
        │   ├── app.js // UI 逻辑
        │   └── index.js // 模块定义
        ├── assets // 静态资源
        │   ├── favicon.ico
        │   ├── fonts
        │   ├── images
        │   └── svg // 重要：应用内所有图标都应该导出为 svg 放在该目录下
        ├── components
        │   └── ... // 通用组件
        ├── models // 数据模型
        │   ├── index.js
        │   └── user.js
        ├── services // 应用服务（封装 HTTP API 调用，UI 调用，本地浏览器 API 调用 等）
        │   ├── api.js
        │   ├── captcha.js
        │   ├── mock.js
        │   ├── ui.js
        │   └── user.js
        ├── store // 状态管理
        │   ├── home // 子模块状态
        │   │   └── ...
        │   ├── user
        │   │   └── ...
        │   ├── actions.js
        │   ├── getters.js
        │   ├── mutations.js
        │   └── index.js
        ├── styles // 全局通用的样式
        │   └── ...
        ├── client-entry.js // 客户端应用入口
        ├── server-entry.js // 服务端应用入口
        ├── event-bus.js // 事件总线，用于应用组件之间互相发布和订阅事件
        ├── router.js // 路由解析器（各模块的路由层级关系在内部独立维护，通过解析器注册）
        ├── logger.js
        └── index.js
```

## Open box

> PREREQUEST: NodeJS TLS 版本: 6.10 

```
# 查看 node 版本
node -v
```

```
# 初始化 mock 项目
cd mock && npm run [init/init_taobao] # init_taobao 是通过 taobao 的 npm 镜像下载

# 初始化 portal 项目
cd portal && npm run [init/init_taobao]
```

```
# 启动 mock 项目
cd mock && npm run dev

# 启动 portal 项目 (开发模式)
cd portal && npm run dev

# 打包发布 portal 项目
cd portal && npm run build # dist 目录为打包结果
```

## Step by Step

### 添加一个页面 和 两个子页面

```
hello zhengzhe branch nunu
```
