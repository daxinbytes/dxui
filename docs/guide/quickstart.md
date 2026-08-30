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

配合 [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components) 自动导入组件与样式：

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite'
import { DxuiResolver } from 'dxui/resolvers'

export default {
  plugins: [Components({ resolvers: [DxuiResolver()] })],
}
```

模板中直接使用 `<dx-button />`、`<dx-cell />` 等组件即可，组件与样式自动按需引入，未使用的组件样式会被 tree-shaking 移除。

也可以手动按需引入：

```ts
import { Button } from 'dxui/es/components/button'
import 'dxui/es/components/button/style' // 含公共变量与组件样式（及其依赖组件样式）
```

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
