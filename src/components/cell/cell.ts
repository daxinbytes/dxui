import type { ExtractPropTypes } from 'vue'

export const cellProps = {
  /** 左侧标题 */
  title: String,
  /** 右侧内容 */
  value: String,
  /** 标题下方的描述信息 */
  label: String,
  /** 右侧显示箭头，并可点击 */
  isLink: Boolean,
  /** 是否使内容垂直居中 */
  center: Boolean,
}

export type CellProps = ExtractPropTypes<typeof cellProps>

export const cellEmits = {
  click: (_event: MouseEvent) => true,
}

export type CellEmits = typeof cellEmits
