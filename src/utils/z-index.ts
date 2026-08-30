let zIndex = 2000

/**
 * 全局递增的 z-index 计数器，保证多个弹层叠加时后打开的在上层。
 * 初始值为 2000。
 */
export function useGlobalZIndex(): number {
  zIndex += 1
  return zIndex
}
