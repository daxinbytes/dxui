/**
 * 内置图标集：key 为图标名，value 为 SVG 内部标记（24x24 viewBox，stroke 风格）。
 * 使用 currentColor 继承文字色，通过 Icon 组件的 size/color prop 控制外观。
 */
export const icons = {
  arrow: '<path d="M9 5l7 7-7 7"/>',
  'arrow-down': '<path d="M5 9l7 7 7-7"/>',
  'arrow-left': '<path d="M15 5l-7 7 7 7"/>',
  'arrow-up': '<path d="M5 15l7-7 7 7"/>',
  'caret-down': '<path d="M6 9l6 6 6-6"/>',
  'caret-up': '<path d="M6 15l6-6 6 6"/>',
  clear: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  close: '<path d="M6 6l12 12M18 6l-12 12"/>',
  cross: '<path d="M6 6l12 12M18 6l-12 12"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
  success: '<path d="M4 12.5l5 5L20 6.5"/>',
  warning: '<path d="M12 3L2 21h20L12 3z"/><path d="M12 10v5"/><path d="M12 18h.01"/>',
} as const

export type IconName = keyof typeof icons

export const iconNames = Object.keys(icons) as IconName[]
