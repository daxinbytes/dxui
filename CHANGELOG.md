# Changelog

本项目的所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [0.0.1] - 2026-08-30

### Added

- 工程化骨架：Vite 7 库模式构建（ESM 保留目录结构 + UMD）、vite-plugin-dts 类型生成、Vitest + @vue/test-utils 单元测试、ESLint（flat config）+ Prettier、VitePress 文档站。
- 首批组件：
  - `Button` 按钮（type/size/plain/round/block/disabled/loading/loading-text/color 自定义颜色与渐变/icon/icon-position/tag/url）
  - `Cell` 单元格与 `CellGroup` 单元格组（props、多插槽、is-link、size/arrow-direction/required、分组 border 下发）
  - `Icon` 图标（内置 14 个 stroke 风格 SVG，currentColor，size/color）
  - `Overlay` 遮罩层（fade 过渡、全局 z-index 递增、lock-scroll、duration、自定义样式类名）
  - `Popup` 弹出层（v-model:show、五向弹出、遮罩联动、teleport、round、lazy-render、closeable/close-icon、before-close 拦截、lock-scroll、safe-area-inset-bottom、duration、overlay-style/class、role=dialog）
- 弹层基础设施：全局 z-index 递增管理（多弹层自动错层）、页面滚动锁定（引用计数，多弹层叠加安全）。
- 按需引入体系：组件级 CSS 与 style 入口构建脚本（含组件间样式依赖）、`dxui/resolvers` 导出的 `DxuiResolver`（unplugin-vue-components 适配，自动引入组件与样式）、exports 路由、全局组件类型声明 `dxui/typings/global`。
- 文档：快速上手、主题定制、Icon/Button/Cell/Popup 组件文档（含可交互 demo），SSG 渲染验证通过。
- 66 个单元测试覆盖组件渲染、props、事件、插槽、teleport、多弹层叠层、锁滚动引用计数、before-close 异步拦截与按需引入。
- 工程文档：`IMPLEMENTATION_PLAN.md`（调研与方案）、`DECISIONS.md`（问题与决策记录）、`REVIEW.md`（对照 Vant 的复盘与迭代记录）。

### Verified

- `npm pack` 后在临时项目以 Vite 7 / Vite 8 + unplugin-vue-components 实测按需引入：组件与样式自动注入，未使用组件的 JS 与 CSS 均被 tree-shaking 移除。
