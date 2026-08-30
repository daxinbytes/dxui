/** 组件目录清单（kebab-case），供按需引入 Resolver 与样式构建脚本共享 */
export const componentDirs = [
  'button',
  'cell',
  'cell-group',
  'icon',
  'overlay',
  'popup',
] as const

export type ComponentDir = (typeof componentDirs)[number]
