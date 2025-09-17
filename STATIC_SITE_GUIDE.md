# Nuxt 静态站点生成配置指南

## 概述

本指南说明如何在 Nuxt 项目中配置静态站点生成（SSG），包括静态路由和动态路由的预渲染配置。

## 配置说明

### 1. 静态路由配置

在 `nuxt.config.ts` 中，我们通过 `nitro.prerender.routes` 配置需要预渲染的路由：

```typescript
nitro: {
  prerender: {
    routes: [
      // 静态路由
      '/',
      '/about',
      '/clearance',
      '/featured',
      '/guide',
      '/wholesale',
    ]
  }
}
```

### 2. 动态路由配置

#### 方法一：直接配置路由列表（推荐）

在 `nuxt.config.ts` 中直接列出所有需要预渲染的动态路由：

```typescript
nitro: {
  prerender: {
    routes: [
      // 文章路由
      '/article/my-post?path=/blog/my-post&collection=blog',
      '/article/商城购物网站项目介绍?path=/blog/商城购物网站项目介绍&collection=blog',
      // 商品路由
      '/product/12345',
      '/product/67890',
    ]
  }
}
```

#### 方法二：使用 Nuxt Hooks 动态生成路由（推荐）

使用 Nuxt 3 官方的 `nitro:config` hook 来动态生成路由：

```typescript
hooks: {
  'nitro:config': async (nitroConfig) => {
    const routes = []
    
    // 静态路由
    routes.push('/', '/about', '/guide')
    
    // 商品路由 - 从文件读取
    const { readFileSync } = await import('fs')
    const productsData = JSON.parse(readFileSync('./data/products.json', 'utf8'))
    const productIds = productsData.map(product => product.id)
    const productRoutes = productIds.map(id => `/product/${id}`)
    routes.push(...productRoutes)
    
    // 将路由添加到 nitro 配置
    nitroConfig.prerender = nitroConfig.prerender || {}
    nitroConfig.prerender.routes = routes
  }
}
```

**优势：**
- ✅ 自动从数据源获取路由
- ✅ 支持多种数据源（文件、API、数据库）
- ✅ 构建时显示详细的日志信息
- ✅ 错误处理和备用方案

### 3. 路由类型说明

#### 静态路由
- 不需要参数的固定路由
- 例如：`/`, `/about`, `/guide`

#### 文章路由
- 基于 `content/` 目录中的 markdown 文件
- 格式：`/article/[slug]?path=[path]&collection=[collection]`
- 例如：`/article/my-post?path=/blog/my-post&collection=blog`

#### 商品路由
- 基于商品 ID 的动态路由
- 格式：`/product/[id]`
- 例如：`/product/12345`

## 构建命令

### 开发环境
```bash
npm run dev
```

### 生成静态站点
```bash
# 使用默认配置生成
npm run generate

# 使用动态路由生成（推荐）
npm run generate:static
```

### 预览静态站点
```bash
npm run preview
```

## 自定义商品路由

### 方法一：修改商品数据文件（推荐）

编辑 `data/products.json` 文件，添加你的真实商品数据：

```json
[
  {
    "id": "your-product-id-1",
    "name": "商品名称1",
    "price": 99.9,
    "category": "分类"
  },
  {
    "id": "your-product-id-2", 
    "name": "商品名称2",
    "price": 199.0,
    "category": "分类"
  }
]
```

### 方法二：从 API 获取商品数据

在 `nuxt.config.ts` 中取消注释并修改以下代码：

```typescript
try {
  const productResponse = await $fetch('YOUR_PRODUCT_API_URL')
  productIds = productResponse.map(product => product.id)
  console.log(`🌐 从API获取了 ${productIds.length} 个商品`)
} catch (apiError) {
  console.warn('⚠️ API调用失败，使用本地数据')
}
```

### 方法三：从数据库获取

如果你有数据库连接，可以在 hook 中查询商品表：

```typescript
// 示例：从数据库获取商品 ID
const products = await db.query('SELECT id FROM products WHERE status = "active"')
const productIds = products.map(product => product.id)
```

## 注意事项

1. **路由数量限制**：预渲染大量路由会增加构建时间，建议合理控制路由数量
2. **动态内容**：如果商品数据经常变化，考虑使用 ISR（增量静态再生）
3. **错误处理**：确保 API 端点有适当的错误处理，避免构建失败
4. **SEO 优化**：为每个动态路由设置合适的 meta 信息

## 部署

生成的静态文件位于 `.output/public/` 目录，可以直接部署到任何静态托管服务：

- Vercel
- Netlify
- GitHub Pages
- 阿里云 OSS
- 腾讯云 COS

## 故障排除

### 构建失败
1. 检查路由格式是否正确
2. 确保 API 端点返回有效数据
3. 查看构建日志中的错误信息

### 路由未生成
1. 确认路由在 `nitro.prerender.routes` 中
2. 检查动态路由的参数是否正确
3. 验证 API 端点是否可访问

### 性能问题
1. 减少预渲染路由数量
2. 使用 CDN 加速静态资源
3. 优化图片和资源大小
