import type { ExtractPropTypes, PropType } from 'vue'

export type ButtonType = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type ButtonSize = 'large' | 'normal' | 'small' | 'mini'
export type ButtonNativeType = 'button' | 'submit' | 'reset'
export type ButtonTag = 'button' | 'a' | 'div'
export type ButtonIconPosition = 'left' | 'right'

export const buttonProps = {
  /** 按钮类型，控制颜色 */
  type: {
    type: String as PropType<ButtonType>,
    default: 'default',
  },
  /** 按钮尺寸 */
  size: {
    type: String as PropType<ButtonSize>,
    default: 'normal',
  },
  /** 原生 button 的 type 属性（tag 为 button 时生效） */
  nativeType: {
    type: String as PropType<ButtonNativeType>,
    default: 'button',
  },
  /** 渲染的元素标签；为 a 时配合 url 提供 href */
  tag: {
    type: String as PropType<ButtonTag>,
    default: 'button',
  },
  /** tag 为 a 时的跳转地址 */
  url: String,
  /** 自定义颜色，支持单色（#f80）或渐变（linear-gradient(...)） */
  color: String,
  /** 左侧/右侧图标（内置 Icon 名） */
  icon: String,
  /** 图标位置 */
  iconPosition: {
    type: String as PropType<ButtonIconPosition>,
    default: 'left',
  },
  /** 朴素按钮（白底 + 类型色文字描边） */
  plain: Boolean,
  /** 圆角按钮 */
  round: Boolean,
  /** 块级按钮（宽度占满一行） */
  block: Boolean,
  /** 禁用状态 */
  disabled: Boolean,
  /** 加载状态，点击不触发 click 事件 */
  loading: Boolean,
  /** 加载状态下展示的文案 */
  loadingText: String,
}

export type ButtonProps = ExtractPropTypes<typeof buttonProps>

export const buttonEmits = {
  click: (_event: MouseEvent) => true,
}

export type ButtonEmits = typeof buttonEmits
