<script setup>
import { ref } from 'vue'

const showCenter = ref(false)
const showBottom = ref(false)
const showRight = ref(false)
</script>

# Popup 弹出层

弹出层容器，用于展示弹窗、信息提示等内容，支持多个弹出位置与遮罩，内置过渡动画。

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

<dx-popup v-model:show="showBottom" position="bottom" round>
  <div style="padding: 32px">底部弹层，round 显示圆角</div>
</dx-popup>

<dx-popup v-model:show="showRight" position="right">
  <div style="padding: 32px; width: 60vw">右侧弹层</div>
</dx-popup>

```vue
<template>
  <dx-button type="primary" @click="showBottom = true">底部弹出</dx-button>
  <dx-popup v-model:show="showBottom" position="bottom" round>
    内容
  </dx-popup>
</template>
```

## 不带遮罩与关闭行为

- 设置 `overlay` 为 `false` 不渲染遮罩；
- 设置 `close-on-click-overlay` 为 `false` 后，点击遮罩不会关闭弹层。

## 指定挂载位置

默认弹层渲染在组件当前位置，传入 `teleport` 后挂载到指定节点：

```vue
<dx-popup v-model:show="show" teleport="body">内容</dx-popup>
```

::: warning
仅在客户端环境使用 `teleport`（如弹窗出现在长列表内的场景），SSR 渲染时请保持默认行为。
:::

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `v-model:show` | 是否显示弹出层 | `boolean` | `false` |
| `position` | 弹出位置，可选 `center` `top` `bottom` `left` `right` | `PopupPosition` | `center` |
| `overlay` | 是否显示遮罩 | `boolean` | `true` |
| `close-on-click-overlay` | 点击遮罩后是否关闭 | `boolean` | `true` |
| `teleport` | 指定挂载节点（选择器或元素） | `string \| HTMLElement` | - |
| `round` | 是否显示圆角 | `boolean` | `false` |
| `z-index` | 弹出层 z-index，遮罩自动减 1 | `number \| string` | - |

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
