import type { CSSProperties, ExtractPropTypes, PropType } from 'vue'

export type PopupPosition = 'top' | 'bottom' | 'left' | 'right' | 'center'

/** 关闭来源：遮罩点击 / 关闭按钮 */
export type PopupCloseAction = 'overlay' | 'close-button'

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
  /** 是否在首次展示前不渲染内容 DOM（懒渲染） */
  lazyRender: {
    type: Boolean,
    default: true,
  },
  /** 是否显示关闭按钮 */
  closeable: Boolean,
  /** 关闭按钮的图标名 */
  closeIcon: {
    type: String,
    default: 'cross',
  },
  /** 是否锁定页面滚动 */
  lockScroll: {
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
  /** 弹出层的 z-index；不传时显示时从全局计数器自动递增，遮罩自动减 1 */
  zIndex: {
    type: [Number, String] as PropType<number | string>,
    default: undefined,
  },
  /** 动画时长（秒） */
  duration: {
    type: [Number, String] as PropType<number | string>,
    default: undefined,
  },
  /** 是否适配 iPhone 底部安全区（position 为 bottom 时生效） */
  safeAreaInsetBottom: Boolean,
  /** 遮罩自定义样式 */
  overlayStyle: {
    type: Object as PropType<CSSProperties>,
    default: undefined,
  },
  /** 遮罩自定义类名 */
  overlayClass: String,
  /** 关闭前回调，返回 false 或 reject 的 Promise 时阻止关闭；
   * action 为关闭来源：'overlay' | 'close-button' */
  beforeClose: {
    type: Function as PropType<(action: PopupCloseAction) => boolean | Promise<boolean>>,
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
