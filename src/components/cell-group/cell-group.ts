import type { ExtractPropTypes } from 'vue'

export const cellGroupProps = {
  /** 分组标题 */
  title: String,
  /** 是否展示为圆角卡片（两侧留边） */
  inset: Boolean,
}

export type CellGroupProps = ExtractPropTypes<typeof cellGroupProps>
