import type { App } from 'vue'
import { Button } from './components/button'
import { Cell } from './components/cell'
import { CellGroup } from './components/cell-group'
import { Overlay } from './components/overlay'
import { Popup } from './components/popup'
import './styles/index.scss'

export const version = '0.0.1'

const components = [Button, Cell, CellGroup, Overlay, Popup]

export function install(app: App) {
  components.forEach((component) => app.use(component))
}

const dxui = {
  install,
  version,
}

export default dxui

export { Button, Cell, CellGroup, Overlay, Popup }

export type {
  ButtonEmits,
  ButtonNativeType,
  ButtonProps,
  ButtonSize,
  ButtonType,
} from './components/button'
export type { CellEmits, CellProps } from './components/cell'
export type { CellGroupProps } from './components/cell-group'
export type { OverlayEmits, OverlayProps } from './components/overlay'
export type { PopupEmits, PopupPosition, PopupProps } from './components/popup'
