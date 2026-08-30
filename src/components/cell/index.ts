import { withInstall } from '../../utils/install'
import _Cell from './Cell.vue'
import './index.scss'

export const Cell = withInstall(_Cell)

export default Cell

export type { CellArrowDirection, CellEmits, CellProps, CellSize } from './cell'
