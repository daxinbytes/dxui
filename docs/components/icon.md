# Icon 图标

基于内置 SVG 的图标组件，使用 `currentColor` 继承文字颜色，无外部字体或网络请求。

## 基础用法

通过 `name` 属性指定图标名。

<div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center; font-size: 13px">
  <div v-for="name in iconNames" :key="name" style="text-align: center; width: 64px">
    <dx-icon :name="name" :size="24" />
    <div style="margin-top: 4px; color: var(--dx-color-text-secondary)">{{ name }}</div>
  </div>
</div>

```vue
<dx-icon name="arrow" />
<dx-icon name="close" />
<dx-icon name="success" />
```

## 设置大小与颜色

`size` 支持数字（px）或字符串（任意 CSS 尺寸），`color` 不设置时继承文字色。

<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center">
  <dx-icon name="success" :size="32" />
  <dx-icon name="success" :size="32" color="#ee0a24" />
  <dx-icon name="warning" :size="32" color="#ff976a" />
  <span style="color: var(--dx-color-primary); display: inline-flex; align-items: center; gap: 4px">
    <dx-icon name="arrow" />继承文字色
  </span>
</div>

```vue
<dx-icon name="success" :size="32" />
<dx-icon name="success" :size="32" color="#ee0a24" />
<dx-icon name="warning" :size="32" color="#ff976a" />
```

## 可用图标

{{ iconNames.join(' / ') }}

<script setup>
import { iconNames } from '../../src/index'
</script>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 图标名 | `string` | - |
| `size` | 大小，数字按 px，或任意 CSS 尺寸 | `number \| string` | 继承字号（1em） |
| `color` | 颜色 | `string` | 继承文字色（currentColor） |

::: tip
图标以 24x24 viewBox 的 stroke 风格绘制，跟随 `font-size` 缩放，可在 Button / Cell 等组件中通过对应 `icon` prop 直接引用图标名。
:::
