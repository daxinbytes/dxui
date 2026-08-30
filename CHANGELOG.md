# Changelog

本项目的所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [0.0.1] - 2026-08-30

### Added

- 工程化骨架：Vite 7 库模式构建（ESM 保留目录结构 + UMD）、vite-plugin-dts 类型生成、Vitest + @vue/test-utils 单元测试、ESLint（flat config）+ Prettier、VitePress 文档站。
- 首批组件：
  - `Button` 按钮（type/size/plain/round/block/disabled/loading）
  - `Cell` 单元格与 `CellGroup` 单元格组（props、多插槽、is-link）
  - `Overlay` 遮罩层（fade 过渡、z-index、自定义样式）
  - `Popup` 弹出层（v-model:show、五向弹出、遮罩联动、teleport、round）
- 按需引入体系：组件级 CSS 与 style 入口构建脚本、`dxui/resolvers` 导出的 `DxuiResolver`（unplugin-vue-components 适配，自动引入组件与样式）、exports 路由。
- 文档：快速上手、主题定制指南与 Button/Cell/Popup 组件文档（含可交互 demo）。
- 34 个单元测试覆盖组件渲染、props、事件、插槽与按需引入。
