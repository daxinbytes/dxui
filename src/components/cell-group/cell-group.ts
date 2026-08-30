import type { ExtractPropTypes } from 'vue'

export const cellGroupProps = {
  /** 分组标题 */
  title: String,
  /** 是否展示为圆角卡片（两侧留边） */
  inset: Boolean,
  /** 是否显示子 Cell 的分隔线 */
  border: {
    type: Boolean,
    default: true,
  },
}

export type CellGroupProps = ExtractPropTypes<typeof cellGroupProps>
