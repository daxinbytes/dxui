import type { ExtractPropTypes, PropType } from 'vue'

export type PopupPosition = 'top' | 'bottom' | 'left' | 'right' | 'center'

export const popupProps = {
  /** 是否显示弹出层，支持 v-model:show */
  show: Boolean,
  /** 弹出位置 */
  position: {
    type: String as PropType<PopupPosition>,
    default: 'center',
  },
  /** 是否显示遮罩 */
  overlay: {
    type: Boolean,
    default: true,
  },
  /** 点击遮罩后是否关闭 */
  closeOnClickOverlay: {
    type: Boolean,
    default: true,
  },
  /** 指定挂载的节点，默认渲染在组件位置；传入选择器或元素后 teleport 到该节点 */
  teleport: {
    type: [String, Object] as PropType<string | HTMLElement>,
    default: undefined,
  },
  /** 是否显示圆角 */
  round: Boolean,
  /** 弹出层的 z-index，遮罩会自动减 1；不传时使用默认层级 */
  zIndex: {
    type: [Number, String] as PropType<number | string>,
    default: undefined,
  },
}

export type PopupProps = ExtractPropTypes<typeof popupProps>

export const popupEmits = {
  'update:show': (_value: boolean) => true,
  open: () => true,
  opened: () => true,
  close: () => true,
  closed: () => true,
  'click-overlay': () => true,
}

export type PopupEmits = typeof popupEmits
