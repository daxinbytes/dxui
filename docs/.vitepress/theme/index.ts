import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import DxUI from '../../../src/index'

// 注册全部组件，使文档中的 markdown 直接可以编写可交互 demo
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(DxUI)
  },
} satisfies Theme
