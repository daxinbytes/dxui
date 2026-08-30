import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vitepress'

const root = resolve(import.meta.dirname, '..', '..')
const { version } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8')) as {
  version: string
}

// https://vitepress.dev/zh/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: 'dxui',
  description: '一个轻量的移动端 Vue 3 组件库',
  vite: {
    define: {
      // 文档站直接引用 src 源码，需与库构建一致地注入版本号
      __DXUI_VERSION__: JSON.stringify(version),
    },
    css: {
      preprocessorOptions: {
        scss: {
          // 使用现代编译器 API，避免 legacy-js-api 弃用警告
          api: 'modern-compiler',
        },
      },
    },
  },
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/quickstart' },
      { text: '组件', link: '/components/button' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速上手', link: '/guide/quickstart' },
            { text: '主题定制', link: '/guide/theming' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Cell 单元格', link: '/components/cell' },
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'Popup 弹出层', link: '/components/popup' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/daxinbytes/dxui' }],
    outline: 'deep',
  },
})
