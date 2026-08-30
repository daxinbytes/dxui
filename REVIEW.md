# 第一轮复盘：对照 Vant 的差距分析与调整清单

> 对照对象：Vant 4（API 兼顾 Varlet / NutUI 的同类设计）。逐项审查 dxui 现有实现的差距，按优先级整理，随后逐项编码落地；完成后在第二轮复查中核销。
>
> **状态（第二轮复查后）**：P0 #1-8 全部落地 ✅；P1 #9-18 全部落地 ✅（其中 #12 的 `to` 路由跳转明确不做，见 DECISIONS）；P2 维持不做。第二轮复查额外修复 2 个问题（见文末）。

## P0：组件库「像样」的关键机制缺失

| # | 差距 | Vant 的做法 | dxui 现状 | 调整方案 |
| --- | --- | --- | --- | --- |
| 1 | 弹层 z-index 管理 | 全局递增 counter（`useGlobalZIndex`），多个弹层叠加自动错层 | CSS 固定 2000/2001 + prop 覆盖；两个 Popup 同时打开会相互遮挡错乱 | 新增 `utils/z-index.ts` 全局递增管理，Overlay/Popup 默认从全局取值，prop 仍可显式覆盖 |
| 2 | 锁定页面滚动 | Overlay `lockScroll`（默认开），弹层打开时 body 不可滚动，且引用计数防互相干扰 | 无 | 新增 `utils/scroll-lock.ts`（引用计数 + overflow hidden + 记录滚动位置），Popup/Overlay 接入 `lock-scroll` prop |
| 3 | 关闭前拦截 | Popup/Dialog 的 `before-close(action)`，返回 false 或 Promise 拒绝则不关闭 | 无，任何 overlay 点击直接关 | Popup 增加 `before-close` prop，统一收口 `requestClose(action)`，支持异步 |
| 4 | 首屏渲染开销 | Popup `lazy-render`（默认 true）：首次显示前不渲染内容 DOM | v-show 常驻 DOM | 增加 `lazy-render` prop（默认 true） |
| 5 | 无 Icon 体系 | 完整 Icon 组件（字体方案） | Cell 箭头用 CSS 画，Popup 无 closeable（没有图标可用） | 新增 **Icon 组件**（内置内联 SVG，currentColor，无网络请求）；Cell 箭头、Popup 关闭按钮复用 |
| 6 | Popup 关闭按钮 | `closeable` + `close-icon` | 无 | Popup 增加 `closeable` / `close-icon`（配合 Icon） |
| 7 | 全局类型声明 | 发布 `global.d.ts` 提供 `GlobalComponents` 接口，模板中 `van-button` 有类型 | 无，全量注册后模板无提示 | 新增 `typings/global.d.ts` 并在 types 导出，文档说明 |
| 8 | version 单一来源 | 构建时注入 | `src/index.ts` 硬编码 `'0.0.1'`，与 package.json 双份易漂移 | vite `define` 从 package.json 注入 `__DXUI_VERSION__` |

## P1：高频 API 补齐

| # | 组件 | Vant API | dxui 现状 | 调整方案 |
| --- | --- | --- | --- | --- |
| 9 | Button | `color`：自定义颜色，逗号分隔自动生成渐变背景 | 无（只有 5 种 type） | 增加 `color` prop（单色或 `linear-gradient` 渐变），plain 时反白处理 |
| 10 | Button | `loading-text` | 无 | 增加；loading 时优先展示 |
| 11 | Button | `icon` | 无 | 增加（Icon 组件 name），可选 `icon-position: left/right` |
| 12 | Button | `tag`（渲染为 button/a/div 等）+ `url` 原生跳转 | 固定 button 元素 | 增加 `tag` prop（默认 button，a/div 支持 url/href 跳转）；`to`（router）不做——库内不引入 vue-router 依赖，记录于决策 |
| 13 | Cell | `size: large` | 无 | 增加（大号内边距与字号） |
| 14 | Cell | `arrow-direction` | 无（固定向右） | 增加（up/down/left/right，旋转 Icon） |
| 15 | Cell | `required` | 无 | 增加（左侧红星） |
| 16 | Cell/CellGroup | Group `border` 控制子 Cell 分隔线，靠 provide/inject（`useParent/useChildren`） | Cell 分隔线靠 CSS `:last-child` 猜测 | 新增轻量 `useParent/useChildren`；CellGroup `border` prop（默认 true）下发 |
| 17 | Popup | `duration` 动画时长、`overlay-style`、`overlay-class`、`safe-area-inset-bottom` | 无 | 全部增加 |
| 18 | Popup | `role/aria-modal` 无障碍属性 | 无 | 增加（center 弹层 role=dialog） |

## P2：记录但本轮不做（防止范围膨胀）

| 项 | 理由 |
| --- | --- |
| 完整 Icon 库（Vant 数百个图标 / iconfont 字体） | 首批只需 8 个常用 SVG；扩图标集另起迭代 |
| `useExpose` / `useChildren` 完整版（Vant 带 publicName、动态增删计数） | 本轮实现最小可用版，接口预留扩展 |
| Toast/Dialog/Swipe 等新组件 | 本轮聚焦现有组件「做深」，新组件下一轮 |
| 国际化 / locale 机制 | 无文案型组件（除空状态），暂不需要 |
| 深色模式 | CSS 变量已就绪，等组件面扩大后统一做 |
| a11y 焦点陷阱（focus trap） | Popup 本轮加 role/aria-modal 即可，focus trap 是独立专题 |

## 本轮编码顺序

1. 基础设施：z-index、scroll-lock、useParent/useChildren、version 注入、global.d.ts
2. Icon 组件（含 Cell/Popup 复用）
3. Button 增强 → Cell/CellGroup 增强 → Overlay/Popup 增强
4. 测试补齐（每项新 API 至少一条断言；边界场景：双 Popup 叠层、锁滚动引用计数、before-close 异步拦截）
5. 文档站同步更新 + CHANGELOG
6. 第二轮复查（API 对照再审 + 边界回归），修完再全量验证

## 第二轮复查结果

对照 Vant 再审 API 与边界场景，确认/修复如下：

| 项 | 结果 |
| --- | --- |
| 多弹层 z-index 叠层 | ✅ 已测通过（后开 > 先开，全局递增） |
| 锁滚动引用计数 | ✅ 已测通过（两个 Popup 叠加，关一个仍锁定；卸载时兜底解锁） |
| before-close 异步拦截 | ✅ 已测通过（resolve false 阻止 / resolve true 放行） |
| **修复 1**：按需 style 入口的依赖路径 | 组件间样式依赖（popup→overlay/icon、button/cell→icon）最初生成的相对路径少一级，bundler 下报解析失败；修正为 `../../<dep>/index.css`，并在 `scripts/build-styles.mjs` 中建立显式依赖表 |
| **修复 2**：过渡 stub 导致测试失真 | @vue/test-utils 默认 stub Transition，v-show/v-if 动画语义失真；popup 测试改用真实 Transition（jsdom 中动画不结束，隐藏路径只断言事件） |
| useParent/useChildren 通用件 | 改为 CellGroup 内简单 provide/inject 下发 border（YAGNI：本轮无 children 计数需求），通用件留待 Toast/Dialog 等队列场景 |
| 未使用组件 tree-shaking | ✅ 实测通过（未用的 CellGroup JS 与 CSS 均被摇掉） |
| npm pack 全链路 | ✅ 通过（Icon 可解析、popup 深路径按需、style 入口带依赖、version 注入） |
