<script setup>
import { ref } from 'vue'

const showCenter = ref(false)
const showBottom = ref(false)
const showRight = ref(false)
const showConfirm = ref(false)
const showCloseable = ref(false)

// 模拟提交：1 秒后允许关闭
const beforeClose = () => new Promise((resolve) => setTimeout(() => resolve(true), 1000))
</script>

# Popup 弹出层

弹出层容器，用于展示弹窗、信息提示等内容，支持多个弹出位置与遮罩，内置过渡动画、锁滚动与全局层叠管理。

## 基础用法

通过 `v-model:show` 控制显示隐藏，默认居中展示并带遮罩。

<dx-button type="primary" @click="showCenter = true">居中弹层</dx-button>

<dx-popup v-model:show="showCenter">
  <div style="padding: 32px">这里是弹层内容</div>
</dx-popup>

```vue
<template>
  <dx-button type="primary" @click="show = true">居中弹层</dx-button>
  <dx-popup v-model:show="show">
    <div style="padding: 32px">这里是弹层内容</div>
  </dx-popup>
</template>

<script setup>
import { ref } from 'vue'

const show = ref(false)
</script>
```

## 弹出位置

通过 `position` 属性设置弹出位置，默认居中，可选 `top`、`bottom`、`left`、`right`。

<div style="display: flex; flex-wrap: wrap; gap: 12px">
  <dx-button type="primary" @click="showBottom = true">底部弹出</dx-button>
  <dx-button type="primary" @click="showRight = true">右侧弹出</dx-button>
</div>

<dx-popup v-model:show="showBottom" position="bottom" round safe-area-inset-bottom>
  <div style="padding: 32px">底部弹层，round 显示圆角</div>
</dx-popup>

<dx-popup v-model:show="showRight" position="right">
  <div style="padding: 32px; width: 60vw">右侧弹层</div>
</dx-popup>

```vue
<template>
  <dx-button type="primary" @click="showBottom = true">底部弹出</dx-button>
  <dx-popup v-model:show="showBottom" position="bottom" round safe-area-inset-bottom>
    内容
  </dx-popup>
</template>
```

## 关闭按钮与关闭拦截

- 设置 `closeable` 显示右上角关闭按钮，`close-icon` 可自定义图标；
- `before-close` 在关闭前回调，返回 `false` 或 reject 的 Promise 可阻止关闭，常用于异步确认。

<div style="display: flex; flex-wrap: wrap; gap: 12px">
  <dx-button type="primary" @click="showCloseable = true">带关闭按钮</dx-button>
  <dx-button type="primary" @click="showConfirm = true">异步 before-close</dx-button>
</div>

<dx-popup v-model:show="showCloseable" closeable position="bottom" round>
  <div style="padding: 32px">点击右上角关闭</div>
</dx-popup>

<dx-popup v-model:show="showConfirm" :before-close="beforeClose" position="bottom" round>
  <div style="padding: 32px">关闭前异步校验 1 秒后放行</div>
</dx-popup>

```vue
<template>
  <dx-popup v-model:show="show" closeable position="bottom" round>内容</dx-popup>
  <dx-popup v-model:show="show2" :before-close="beforeClose">内容</dx-popup>
</template>

<script setup>
// 返回 false 或 reject 可阻止关闭
const beforeClose = (action) => new Promise((resolve) => setTimeout(() => resolve(true), 1000))
</script>
```

## 不带遮罩与关闭行为

- 设置 `overlay` 为 `false` 不渲染遮罩；
- 设置 `close-on-click-overlay` 为 `false` 后，点击遮罩不会关闭弹层；
- 设置 `lock-scroll` 为 `false` 后，弹层打开时页面仍可滚动（默认锁定）。

## 指定挂载位置

默认弹层渲染在组件当前位置，传入 `teleport` 后挂载到指定节点：

```vue
<dx-popup v-model:show="show" teleport="body">内容</dx-popup>
```

::: warning
仅在客户端环境使用 `teleport`（如弹窗出现在长列表内的场景），SSR 渲染时请保持默认行为。
:::

## 层叠管理

多个弹层同时打开时，后打开的弹层自动置于上层（全局 z-index 递增），遮罩自动比所属弹层低一级；也可通过 `z-index` 显式指定。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `v-model:show` | 是否显示弹出层 | `boolean` | `false` |
| `position` | 弹出位置，可选 `center` `top` `bottom` `left` `right` | `PopupPosition` | `center` |
| `overlay` | 是否显示遮罩 | `boolean` | `true` |
| `close-on-click-overlay` | 点击遮罩后是否关闭 | `boolean` | `true` |
| `lazy-render` | 是否在首次展示前不渲染内容 DOM | `boolean` | `true` |
| `closeable` | 是否显示关闭按钮 | `boolean` | `false` |
| `close-icon` | 关闭按钮图标名 | `string` | `cross` |
| `lock-scroll` | 是否锁定页面滚动 | `boolean` | `true` |
| `teleport` | 指定挂载节点（选择器或元素） | `string \| HTMLElement` | - |
| `round` | 是否显示圆角 | `boolean` | `false` |
| `z-index` | 弹出层 z-index，遮罩自动减 1；不传时全局递增 | `number \| string` | - |
| `duration` | 动画时长（秒） | `number \| string` | - |
| `safe-area-inset-bottom` | 是否适配 iPhone 底部安全区（position 为 bottom 时生效） | `boolean` | `false` |
| `overlay-style` | 遮罩自定义样式 | `CSSProperties` | - |
| `overlay-class` | 遮罩自定义类名 | `string` | - |
| `before-close` | 关闭前回调，返回 false 或 reject 阻止关闭 | `(action: 'overlay' \| 'close-button') => boolean \| Promise<boolean>` | - |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| `update:show` | 显示状态变化时触发 | `value: boolean` |
| `open` | 打开弹层时触发 | - |
| `opened` | 打开弹层且动画结束后触发 | - |
| `close` | 关闭弹层时触发 | - |
| `closed` | 关闭弹层且动画结束后触发 | - |
| `click-overlay` | 点击遮罩时触发 | - |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 弹层内容 |
