import type { App, Plugin } from 'vue'

export type SFCWithInstall<T> = T & Plugin

/**
 * 给组件附加 install 方法，使其支持 `app.use(Component)` 单组件注册。
 * 组件名取自 SFC 的 defineOptions（或 install 时显式传入）。
 */
export function withInstall<T>(component: T): SFCWithInstall<T> {
  const comp = component as T & Plugin & { name?: string }

  comp.install = (app: App, name?: string) => {
    const componentName = name ?? comp.name
    if (componentName) {
      app.component(componentName, comp)
    }
  }

  return comp
}
