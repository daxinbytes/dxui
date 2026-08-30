// 全量注册后模板中 dx-* 组件的类型提示。
// 使用方式：tsconfig.json 的 compilerOptions.types 中加入 "dxui/typings/global"。
import type {
  Button,
  Cell,
  CellGroup,
  Icon,
  Overlay,
  Popup,
} from 'dxui/es'

declare module 'vue' {
  export interface GlobalComponents {
    DxButton: typeof Button
    DxCell: typeof Cell
    DxCellGroup: typeof CellGroup
    DxIcon: typeof Icon
    DxOverlay: typeof Overlay
    DxPopup: typeof Popup
  }
}

export {}
