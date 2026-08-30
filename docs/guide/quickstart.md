# 快速上手

## 安装

::: warning
dxui 尚未发布到 npm。当前可通过本地构建后 `npm pack` 安装，或直接以源码方式引用。
:::

```bash
# 发布后
pnpm add dxui
```

## 引入

### 全量引入

```ts
import { createApp } from 'vue'
import DxUI from 'dxui'
// 全量样式
import 'dxui/dist/es/index.css'

const app = createApp(App)
app.use(DxUI)
```

全量引入后可在模板中直接使用所有 `dx-` 前缀组件。

### 按需引入

dxui 的 ESM 产物保留目录结构，原生支持 tree-shaking。组件级样式与按需引入 Resolver 在规划中（见 `IMPLEMENTATION_PLAN.md` Phase 5），当前推荐全量引入。

## 使用

```vue
<template>
  <dx-button type="primary" @click="show = true">打开弹层</dx-button>
  <dx-popup v-model:show="show">Hello dxui</dx-popup>
</template>

<script setup>
import { ref } from 'vue'

const show = ref(false)
</script>
```

## 本地开发

```bash
pnpm install      # 安装依赖
pnpm dev          # 启动文档站（即组件开发环境，组件热更新）
pnpm test:run     # 运行单元测试
pnpm build        # 构建产物
pnpm docs:build   # 构建文档站
```
