import { withInstall } from '../../utils/install'
import _Popup from './Popup.vue'
import './index.scss'

export const Popup = withInstall(_Popup)

export default Popup

export type { PopupCloseAction, PopupEmits, PopupPosition, PopupProps } from './popup'
