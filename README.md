# dxui

一个轻量的移动端 Vue 3 组件库，TypeScript 编写，样式基于 CSS 变量可定制主题。

> 项目仍处于早期开发阶段（v0.0.1），API 可能变化。

## 特性

- 🧩 **Vue 3 驱动**：基于 Composition API 与 `<script setup>`，完整 TypeScript 类型
- 📦 **按需引入**：ESM 产物保留目录结构，原生 tree-shaking；提供 `DxuiResolver` 配合 unplugin-vue-components 自动按需引入（含样式）
- 🎨 **主题定制**：样式基于 CSS 变量（`--dx-*`），覆盖变量即可定制
- 📱 **移动端优先**：BEM 命名 + 移动端友好的布局，弹层内置全局层叠与锁滚动管理
- 🧪 **质量保障**：Vitest 单元测试 + vue-tsc 类型检查 + ESLint

当前组件：Button、Cell / CellGroup、Icon、Overlay、Popup（持续扩充中）。

## 安装

```bash
pnpm add dxui
```

## 使用

### 全量引入

```ts
import { createApp } from 'vue'
import DxUI from 'dxui'
import 'dxui/dist/es/index.css'

const app = createApp(App)
app.use(DxUI)
```

```vue
<template>
  <dx-button type="primary" @click="show = true">打开</dx-button>
  <dx-popup v-model:show="show">Hello dxui</dx-popup>
</template>
```

### 按需引入（推荐）

配合 [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components) 自动导入组件与样式：

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite'
import { DxuiResolver } from 'dxui/resolvers'

export default {
  plugins: [Components({ resolvers: [DxuiResolver()] })],
}
```

模板中直接使用 `<dx-button />`、`<dx-cell />` 等组件即可，组件与样式自动按需引入。

手动按需引入的方式：

```ts
import { Button } from 'dxui/es/components/button'
import 'dxui/es/components/button/style'
```

详细说明见文档站（`pnpm docs:dev` 本地启动）。

## 本地开发

```bash
pnpm install        # 安装依赖
pnpm dev            # 启动文档站（即组件开发环境，组件热更新）
pnpm test           # 单元测试（watch）
pnpm test:run       # 单元测试（单次）
pnpm typecheck      # vue-tsc 类型检查
pnpm lint           # ESLint
pnpm build          # 构建产物（ESM + UMD + 组件级样式）
pnpm docs:build     # 构建文档站
```

## 目录结构

```
docs/          # VitePress 文档站（也是开发调试环境）
src/
├── components/    # 组件（每个组件一个目录：SFC + props 定义 + 样式 + 测试）
├── resolvers/     # unplugin-vue-components 按需引入 Resolver
├── styles/        # CSS 变量、基础样式
├── utils/         # withInstall、BEM 命名工具
└── index.ts       # 库入口
scripts/           # 构建辅助脚本（组件级样式编译）
```

## 工程方案与决策记录

- [COMPARISON.md](./COMPARISON.md)：参考组件库横向对比与 dxui 技术选型说明
- [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)：技术选型、调研结论与实施步骤
- [DECISIONS.md](./DECISIONS.md)：执行过程中的问题与决策记录
- [REVIEW.md](./REVIEW.md)：对照 Vant 的复盘与迭代记录

## License

[MIT](./LICENSE)
