import type { ExtractPropTypes, PropType } from 'vue'

export type ButtonType = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type ButtonSize = 'large' | 'normal' | 'small' | 'mini'
export type ButtonNativeType = 'button' | 'submit' | 'reset'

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
  /** 原生 button 的 type 属性 */
  nativeType: {
    type: String as PropType<ButtonNativeType>,
    default: 'button',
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
}

export type ButtonProps = ExtractPropTypes<typeof buttonProps>

export const buttonEmits = {
  click: (_event: MouseEvent) => true,
}

export type ButtonEmits = typeof buttonEmits
