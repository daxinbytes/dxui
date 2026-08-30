import { withInstall } from '../../utils/install'
import _Button from './Button.vue'
import './index.scss'

export const Button = withInstall(_Button)

export default Button

export type {
  ButtonEmits,
  ButtonNativeType,
  ButtonProps,
  ButtonSize,
  ButtonType,
} from './button'
