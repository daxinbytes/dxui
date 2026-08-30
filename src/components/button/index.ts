import { withInstall } from '../../utils/install'
import _Button from './Button.vue'
import './index.scss'

export const Button = withInstall(_Button)

export default Button

export type {
  ButtonEmits,
  ButtonIconPosition,
  ButtonNativeType,
  ButtonProps,
  ButtonSize,
  ButtonTag,
  ButtonType,
} from './button'
