import { withInstall } from '../../utils/install'
import _Overlay from './Overlay.vue'
import './index.scss'

export const Overlay = withInstall(_Overlay)

export default Overlay

export type { OverlayEmits, OverlayProps } from './overlay'
