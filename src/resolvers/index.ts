import { componentDirs } from '../components'

export interface DxuiResolverOptions {
  /**
   * 是否自动引入组件样式
   * - `false`：不引入样式
   * - `'css'`（默认）：引入编译后的 css（含公共变量与组件样式）
   */
  importStyle?: boolean | 'css'
}

const dirSet = new Set<string>(componentDirs)

function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

/**
 * unplugin-vue-components 的按需引入 Resolver。
 *
 * @example
 * // vite.config.ts
 * import Components from 'unplugin-vue-components/vite'
 * import { DxuiResolver } from 'dxui/resolvers'
 *
 * export default {
 *   plugins: [
 *     Components({ resolvers: [DxuiResolver()] }),
 *   ],
 * }
 */
export function DxuiResolver(options: DxuiResolverOptions = {}) {
  const importStyle = options.importStyle ?? 'css'

  return {
    type: 'component' as const,
    resolve(name: string) {
      if (!name.startsWith('Dx')) {
        return
      }
      const partialName = name.slice(2)
      if (!partialName) {
        return
      }
      const dir = toKebabCase(partialName)
      if (!dirSet.has(dir)) {
        return
      }
      return {
        name: partialName,
        from: 'dxui',
        sideEffects:
          importStyle === false ? undefined : `dxui/es/components/${dir}/style/index.mjs`,
      }
    },
  }
}
