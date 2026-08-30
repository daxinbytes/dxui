import type { App } from 'vue'
import { Button } from './components/button'
import { Cell } from './components/cell'
import { CellGroup } from './components/cell-group'
import { Icon } from './components/icon'
import { Overlay } from './components/overlay'
import { Popup } from './components/popup'
import './styles/index.scss'

export const version = __DXUI_VERSION__

const components = [Button, Cell, CellGroup, Icon, Overlay, Popup]

export function install(app: App) {
  components.forEach((component) => app.use(component))
}

const dxui = {
  install,
  version,
}

export default dxui

export { Button, Cell, CellGroup, Icon, Overlay, Popup }

export type {
  ButtonEmits,
  ButtonNativeType,
  ButtonProps,
  ButtonSize,
  ButtonTag,
  ButtonType,
} from './components/button'
export type { CellArrowDirection, CellEmits, CellProps, CellSize } from './components/cell'
export type { CellGroupProps } from './components/cell-group'
export type { IconName } from './components/icon'
export { iconNames, icons } from './components/icon'
export type { OverlayEmits, OverlayProps } from './components/overlay'
export type {
  PopupCloseAction,
  PopupEmits,
  PopupPosition,
  PopupProps,
} from './components/popup'
