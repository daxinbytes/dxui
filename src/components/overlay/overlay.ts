import type { CSSProperties, ExtractPropTypes, PropType } from 'vue'

export const overlayProps = {
  /** 是否显示遮罩 */
  show: Boolean,
  /** z-index 层级 */
  zIndex: {
    type: [Number, String] as PropType<number | string>,
    default: undefined,
  },
  /** 自定义样式 */
  customStyle: {
    type: Object as PropType<CSSProperties>,
    default: undefined,
  },
}

export type OverlayProps = ExtractPropTypes<typeof overlayProps>

export const overlayEmits = {
  click: (_event: MouseEvent) => true,
}

export type OverlayEmits = typeof overlayEmits
