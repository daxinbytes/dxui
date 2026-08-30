import type { ExtractPropTypes, PropType } from 'vue'

export type CellSize = 'normal' | 'large'
export type CellArrowDirection = 'up' | 'down' | 'left' | 'right'

export const cellProps = {
  /** 左侧标题 */
  title: String,
  /** 右侧内容 */
  value: String,
  /** 标题下方的描述信息 */
  label: String,
  /** 单元格尺寸 */
  size: {
    type: String as PropType<CellSize>,
    default: 'normal',
  },
  /** 右侧显示箭头，并可点击 */
  isLink: Boolean,
  /** 箭头方向 */
  arrowDirection: {
    type: String as PropType<CellArrowDirection>,
    default: 'right',
  },
  /** 是否使内容垂直居中 */
  center: Boolean,
  /** 是否显示分隔线；未设置时跟随 CellGroup 的 border */
  border: {
    type: Boolean,
    default: undefined,
  },
  /** 是否显示必填红星 */
  required: Boolean,
}

export type CellProps = ExtractPropTypes<typeof cellProps>

export const cellEmits = {
  click: (_event: MouseEvent) => true,
}

export type CellEmits = typeof cellEmits
