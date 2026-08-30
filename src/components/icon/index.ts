import { withInstall } from '../../utils/install'
import _Icon from './Icon.vue'
import './index.scss'

export const Icon = withInstall(_Icon)

export default Icon

export type { IconName, } from './icons'
export { iconNames, icons } from './icons'
