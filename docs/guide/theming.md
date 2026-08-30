# 主题定制

dxui 样式基于 CSS 变量实现，所有变量定义在 `:root` 下，前缀为 `--dx-`。覆盖变量即可定制主题，无需修改样式源码。

## 变量列表

### 基础色

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--dx-color-primary` | `#1989fa` | 品牌色 |
| `--dx-color-success` | `#07c160` | 成功色 |
| `--dx-color-warning` | `#ff976a` | 警告色 |
| `--dx-color-danger` | `#ee0a24` | 危险色 |
| `--dx-color-text` | `#323233` | 主文字色 |
| `--dx-color-text-secondary` | `#969799` | 次要文字色 |
| `--dx-color-border` | `#ebedf0` | 边框色 |
| `--dx-bg-color` | `#ffffff` | 背景色 |
| `--dx-bg-color-secondary` | `#f7f8fa` | 次要背景色 |

### 组件级变量

每个组件的样式均支持 `--dx-组件名-*` 形式的变量，例如：

| 变量 | 说明 |
| --- | --- |
| `--dx-button-color` | 按钮文字色 |
| `--dx-button-background` | 按钮背景色 |
| `--dx-popup-background` | 弹出层背景色 |
| `--dx-popup-border-radius` | 弹出层圆角 |
| `--dx-cell-padding` | 单元格内边距 |
| `--dx-overlay-background` | 遮罩背景色 |
| `--dx-animation-duration` | 过渡动画时长 |

## 定制方式

### 页面级覆盖

```css
:root {
  --dx-color-primary: #7c3aed;
}
```

### 作用域内覆盖

CSS 变量天然支持局部作用域，可以只在某个容器内生效：

```html
<div style="--dx-color-primary: #7c3aed">
  <dx-button type="primary">紫色按钮</dx-button>
</div>
```

## 在线试试

<div style="--dx-color-primary: #7c3aed">
  <dx-button type="primary">紫色 primary 按钮</dx-button>
</div>
