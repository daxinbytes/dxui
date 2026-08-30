# Button 按钮

按钮用于触发一个即时操作。

## 基础用法

支持 `default`、`primary`、`success`、`warning`、`danger` 五种类型。

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
  <dx-button>默认按钮</dx-button>
  <dx-button type="primary">主要按钮</dx-button>
  <dx-button type="success">成功按钮</dx-button>
  <dx-button type="warning">警告按钮</dx-button>
  <dx-button type="danger">危险按钮</dx-button>
</div>

```vue
<dx-button>默认按钮</dx-button>
<dx-button type="primary">主要按钮</dx-button>
<dx-button type="success">成功按钮</dx-button>
<dx-button type="warning">警告按钮</dx-button>
<dx-button type="danger">危险按钮</dx-button>
```

## 朴素按钮

设置 `plain` 后按钮变为白底 + 类型色描边。

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
  <dx-button plain type="primary">朴素按钮</dx-button>
  <dx-button plain type="danger">朴素按钮</dx-button>
</div>

```vue
<dx-button plain type="primary">朴素按钮</dx-button>
<dx-button plain type="danger">朴素按钮</dx-button>
```

## 尺寸

支持 `large`、`normal`、`small`、`mini` 四种尺寸。

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
  <dx-button size="large" style="width: 100%">大号按钮</dx-button>
  <dx-button>普通按钮</dx-button>
  <dx-button size="small">小号按钮</dx-button>
  <dx-button size="mini">迷你按钮</dx-button>
</div>

```vue
<dx-button size="large">大号按钮</dx-button>
<dx-button>普通按钮</dx-button>
<dx-button size="small">小号按钮</dx-button>
<dx-button size="mini">迷你按钮</dx-button>
```

## 圆角与块级

<div style="display: flex; flex-direction: column; gap: 12px;">
  <dx-button round type="primary">圆角按钮</dx-button>
  <dx-button block type="primary">块级按钮</dx-button>
</div>

```vue
<dx-button round type="primary">圆角按钮</dx-button>
<dx-button block type="primary">块级按钮</dx-button>
```

## 自定义颜色

通过 `color` 设置自定义颜色，支持单色与渐变；配合 `plain` 变为类型色文字描边样式。

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
  <dx-button color="#7232dd">单色按钮</dx-button>
  <dx-button color="linear-gradient(to right, #ff6034, #ee0a24)">渐变按钮</dx-button>
  <dx-button color="#7232dd" plain>朴素按钮</dx-button>
</div>

```vue
<dx-button color="#7232dd">单色按钮</dx-button>
<dx-button color="linear-gradient(to right, #ff6034, #ee0a24)">渐变按钮</dx-button>
<dx-button color="#7232dd" plain>朴素按钮</dx-button>
```

## 图标

通过 `icon` 设置图标（内置图标名），`icon-position` 控制位置。

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
  <dx-button icon="plus" type="primary">新增</dx-button>
  <dx-button icon="search" icon-position="right" plain type="primary">搜索</dx-button>
</div>

```vue
<dx-button icon="plus" type="primary">新增</dx-button>
<dx-button icon="search" icon-position="right" plain type="primary">搜索</dx-button>
```

## 加载与禁用

`loading` 和 `disabled` 状态下点击不会触发 `click` 事件；`loading-text` 在加载时替换文字。

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
  <dx-button loading type="primary">加载中</dx-button>
  <dx-button loading loading-text="提交中..." type="primary">提交</dx-button>
  <dx-button disabled type="primary">禁用状态</dx-button>
</div>

```vue
<dx-button loading type="primary">加载中</dx-button>
<dx-button loading loading-text="提交中..." type="primary">提交</dx-button>
<dx-button disabled type="primary">禁用状态</dx-button>
```

## 渲染为链接

设置 `tag="a"` 后渲染为 a 元素，配合 `url` 提供跳转地址。

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
  <dx-button tag="a" url="https://github.com/daxinbytes/dxui" plain type="primary">访问 GitHub</dx-button>
</div>

```vue
<dx-button tag="a" url="https://github.com/daxinbytes/dxui" plain type="primary">
  访问 GitHub
</dx-button>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `type` | 类型，可选 `default` `primary` `success` `warning` `danger` | `ButtonType` | `default` |
| `size` | 尺寸，可选 `large` `normal` `small` `mini` | `ButtonSize` | `normal` |
| `native-type` | 原生 type 属性（tag 为 button 时生效），可选 `button` `submit` `reset` | `ButtonNativeType` | `button` |
| `tag` | 渲染的元素标签，可选 `button` `a` `div` | `ButtonTag` | `button` |
| `url` | `tag` 为 a 时的跳转地址 | `string` | - |
| `color` | 自定义颜色，支持单色或渐变字符串 | `string` | - |
| `icon` | 图标名（内置图标） | `string` | - |
| `icon-position` | 图标位置，可选 `left` `right` | `ButtonIconPosition` | `left` |
| `plain` | 朴素按钮 | `boolean` | `false` |
| `round` | 圆角按钮 | `boolean` | `false` |
| `block` | 块级按钮 | `boolean` | `false` |
| `disabled` | 禁用状态 | `boolean` | `false` |
| `loading` | 加载状态 | `boolean` | `false` |
| `loading-text` | 加载状态下展示的文案 | `string` | - |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| `click` | 点击按钮时触发（禁用或加载状态下不触发） | `event: MouseEvent` |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 按钮文字内容 |
