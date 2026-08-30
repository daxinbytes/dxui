import { withInstall } from '../../utils/install'
import _CellGroup from './CellGroup.vue'
import './index.scss'

export const CellGroup = withInstall(_CellGroup)

export default CellGroup

export type { CellGroupProps } from './cell-group'
