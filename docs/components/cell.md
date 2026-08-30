# Cell 单元格

单元格为列表中的单个展示项，常用于设置页、表单信息展示等场景。可与 [CellGroup](#) 搭配使用。

## 基础用法

<dx-cell-group>
  <dx-cell title="单元格" value="内容" />
  <dx-cell title="单元格" value="内容" label="描述信息" />
</dx-cell-group>

```vue
<dx-cell-group>
  <dx-cell title="单元格" value="内容" />
  <dx-cell title="单元格" value="内容" label="描述信息" />
</dx-cell-group>
```

## 展示箭头与点击

设置 `is-link` 后右侧显示箭头，整个单元格可点击。

<dx-cell-group>
  <dx-cell title="个人资料" is-link />
  <dx-cell title="退出登录" is-link style="color: var(--dx-color-danger)" />
</dx-cell-group>

```vue
<dx-cell-group>
  <dx-cell title="个人资料" is-link />
  <dx-cell title="退出登录" is-link />
</dx-cell-group>
```

## 大尺寸与必填

`size="large"` 放大单元格，`required` 显示必填红星。

<dx-cell-group>
  <dx-cell title="姓名" size="large" value="大号单元格" required />
  <dx-cell title="手机号" value="138****8888" />
</dx-cell-group>

```vue
<dx-cell-group>
  <dx-cell title="姓名" size="large" value="大号单元格" required />
  <dx-cell title="手机号" value="138****8888" />
</dx-cell-group>
```

## 箭头方向

`arrow-direction` 控制箭头方向，默认向右。

<dx-cell-group inset>
  <dx-cell title="向上" is-link arrow-direction="up" />
  <dx-cell title="向下" is-link arrow-direction="down" />
  <dx-cell title="向左" is-link arrow-direction="left" />
  <dx-cell title="向右" is-link />
</dx-cell-group>

```vue
<dx-cell-group inset>
  <dx-cell title="向上" is-link arrow-direction="up" />
  <dx-cell title="向下" is-link arrow-direction="down" />
  <dx-cell title="向左" is-link arrow-direction="left" />
  <dx-cell title="向右" is-link />
</dx-cell-group>
```

## 隐藏分隔线

CellGroup 的 `border` 为 false 时隐藏全部子 Cell 分隔线；也可在单个 Cell 上设置 `border` 覆盖。

<dx-cell-group :border="false">
  <dx-cell title="单元格" value="内容" />
  <dx-cell title="单元格" value="内容" />
</dx-cell-group>

```vue
<dx-cell-group :border="false">
  <dx-cell title="单元格" value="内容" />
  <dx-cell title="单元格" value="内容" />
</dx-cell-group>
```

## 自定义内容

通过默认插槽与具名插槽可完全自定义单元格内容。

<dx-cell-group inset>
  <dx-cell title="开关">
    <dx-button size="mini">自定义值</dx-button>
  </dx-cell>
  <dx-cell>
    <template #title>
      <strong>标题插槽</strong>
    </template>
    <template #label>
      <span style="color: var(--dx-color-primary)">label 插槽</span>
    </template>
  </dx-cell>
</dx-cell-group>

```vue
<dx-cell-group inset>
  <dx-cell title="开关">
    <dx-button size="mini">自定义值</dx-button>
  </dx-cell>
  <dx-cell>
    <template #title>标题插槽</template>
    <template #label>label 插槽</template>
  </dx-cell>
</dx-cell-group>
```

## API

### Cell Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `title` | 左侧标题 | `string` | - |
| `value` | 右侧内容 | `string` | - |
| `label` | 标题下方的描述信息 | `string` | - |
| `size` | 尺寸，可选 `normal` `large` | `CellSize` | `normal` |
| `is-link` | 右侧显示箭头，并可点击 | `boolean` | `false` |
| `arrow-direction` | 箭头方向，可选 `up` `down` `left` `right` | `CellArrowDirection` | `right` |
| `center` | 是否使内容垂直居中 | `boolean` | `false` |
| `border` | 是否显示分隔线，未设置时跟随 CellGroup | `boolean` | - |
| `required` | 是否显示必填红星 | `boolean` | `false` |

### Cell Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| `click` | 点击单元格时触发 | `event: MouseEvent` |

### Cell Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 右侧内容，覆盖 `value` |
| `title` | 左侧标题，覆盖 `title` |
| `label` | 描述信息，覆盖 `label` |
| `icon` | 左侧图标区 |
| `right-icon` | 右侧图标区，覆盖默认箭头 |

### CellGroup Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `title` | 分组标题 | `string` | - |
| `inset` | 是否展示为圆角卡片（两侧留边） | `boolean` | `false` |
| `border` | 是否显示子 Cell 的分隔线 | `boolean` | `true` |

### CellGroup Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 默认插槽，放置 Cell |
| `title` | 自定义分组标题 |
