import type { CSSProperties, ExtractPropTypes, PropType } from 'vue'

export const overlayProps = {
  /** 是否显示遮罩 */
  show: Boolean,
  /** z-index 层级；不传时显示时从全局计数器自动递增 */
  zIndex: {
    type: [Number, String] as PropType<number | string>,
    default: undefined,
  },
  /** 动画时长（秒） */
  duration: {
    type: [Number, String] as PropType<number | string>,
    default: undefined,
  },
  /** 是否锁定页面滚动 */
  lockScroll: {
    type: Boolean,
    default: true,
  },
  /** 自定义样式 */
  customStyle: {
    type: Object as PropType<CSSProperties>,
    default: undefined,
  },
  /** 自定义类名 */
  customClass: String,
}

export type OverlayProps = ExtractPropTypes<typeof overlayProps>

export const overlayEmits = {
  click: (_event: MouseEvent) => true,
}

export type OverlayEmits = typeof overlayEmits
