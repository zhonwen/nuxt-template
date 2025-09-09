# Sass 样式管理

本项目使用 Sass 来管理样式，提供更好的代码组织和维护性。

## 文件结构

```
assets/scss/
├── _variables.scss  # 全局变量定义
├── _mixins.scss     # 可复用的 mixins
├── pages/
│   └── index.scss   # 首页样式
└── README.md        # 说明文档
```

## 导入方式

使用现代的 `@use` 语法替代已弃用的 `@import`：

```scss
// 在页面样式文件中
@use "../_variables" as *;
@use "../_mixins" as *;
```

## 变量使用

### 颜色变量
```scss
$primary-color: #ef4444;     // 主色调
$primary-hover: #dc2626;     // 主色调悬停
$text-primary: #111827;      // 主要文字颜色
$text-secondary: #6b7280;    // 次要文字颜色
$bg-primary: #ffffff;        // 主背景色
$bg-secondary: #f9fafb;      // 次背景色
```

### 字体大小
```scss
$text-xs: 0.75rem;    // 12px
$text-sm: 0.875rem;   // 14px
$text-base: 1rem;     // 16px
$text-lg: 1.125rem;   // 18px
$text-xl: 1.25rem;    // 20px
$text-2xl: 1.5rem;    // 24px
$text-3xl: 1.875rem;  // 30px
$text-4xl: 2.25rem;   // 36px
```

### 间距
```scss
$spacing-1: 0.25rem;   // 4px
$spacing-2: 0.5rem;    // 8px
$spacing-4: 1rem;      // 16px
$spacing-6: 1.5rem;    // 24px
$spacing-8: 2rem;      // 32px
$spacing-12: 3rem;     // 48px
$spacing-16: 4rem;     // 64px
```

## Mixins 使用

### 响应式断点
```scss
@include mobile {
  // 移动端样式
}

@include tablet {
  // 平板样式
}

@include desktop {
  // 桌面端样式
}
```

### 按钮样式
```scss
.button-primary {
  @include button-primary;
}

.button-secondary {
  @include button-secondary;
}
```

### 卡片样式
```scss
.card {
  @include card;
}
```

### 文本截断
```scss
.title {
  @include text-clamp(2); // 最多显示2行
}

.single-line {
  @include text-truncate; // 单行截断
}
```

### Flexbox 布局
```scss
.center {
  @include flex-center; // 居中对齐
}

.between {
  @include flex-between; // 两端对齐
}

.column {
  @include flex-column; // 垂直布局
}
```

### 网格布局
```scss
.grid {
  @include grid-responsive(250px); // 响应式网格，最小宽度250px
}
```

### 阴影层次
```scss
.shadow-1 {
  @include shadow-level(1); // 轻微阴影
}

.shadow-2 {
  @include shadow-level(2); // 普通阴影
}

.shadow-3 {
  @include shadow-level(3); // 中等阴影
}

.shadow-4 {
  @include shadow-level(4); // 重阴影
}
```

### 渐变背景
```scss
.gradient {
  @include gradient-bg($primary-color, $primary-hover);
}
```

## 在 Vue 组件中使用

```vue
<style lang="scss" scoped>
@import "@/assets/scss/pages/index.scss";

// 或者直接使用变量和 mixins
.custom-button {
  @include button-primary;
  margin-top: $spacing-4;
}
</style>
```

## 优势

1. **变量管理**: 统一的颜色、字体、间距管理
2. **代码复用**: 通过 mixins 减少重复代码
3. **响应式设计**: 内置断点 mixins
4. **维护性**: 集中管理样式，易于修改
5. **可读性**: 语义化的变量名和 mixins
6. **性能**: 编译时优化，运行时性能更好

## 注意事项

1. 所有全局变量都在 `variables.scss` 中定义
2. 新增 mixins 请添加到 `mixins.scss`
3. 页面样式文件放在 `pages/` 目录下
4. 使用 `@import` 导入样式文件
5. 保持变量命名的一致性
