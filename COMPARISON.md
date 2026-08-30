# 组件库横向对比与 dxui 选型说明

> 供复查参考。对比对象：**Vant 4、Varlet、NutUI 4、Element Plus**（桌面端对照）。
> 配套阅读：[IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)（调研与总体方案）、[DECISIONS.md](./DECISIONS.md)（执行问题与决策）、[REVIEW.md](./REVIEW.md)（对照 Vant 的复盘清单）。
>
> 标注说明：✅ 已实证（读取过仓库源码/官方文档）；⚠️ 基于公开资料的常识判断，建议用到时再核对。

## 一、总览对比

| 维度 | Vant 4 | Varlet | NutUI 4 | Element Plus | **dxui** |
| --- | --- | --- | --- | --- | --- |
| 定位 | 移动端 | 移动端 | 移动端（H5+Taro 双端） | 桌面端 | 移动端 |
| 仓库组织 | pnpm monorepo（约 10 包） | pnpm monorepo（约 12 包） | pnpm monorepo | pnpm monorepo（internal 分层） | **单包**（预留拆分） |
| 组件写法 | TSX | SFC | SFC（H5/Taro 双份） | SFC + composable 拆分 | **SFC `<script setup>`** |
| 构建 | Rsbuild（@vant/cli 封装） | Vite（@varlet/cli，迁 vite-plus 中） | 裸 Vite（8 份配置编排） | internal/build 内部包 | **裸 Vite 7 双 pass** |
| d.ts 生成 | tsc（TSX 源码） | CLI 内封装 | vue-tsc --declaration | vue-tsc 精确锁版 | **vite-plugin-dts** |
| 测试 | rstest + jsdom | vitest（CLI 封装） | vitest 2 + happy-dom | vitest 4 + jsdom/happy-dom | **vitest 3 + jsdom（真实 Transition）** |
| 文档站 | 自研（CLI 内置） | 自研（手机 iframe 预览） | 自研 | **VitePress 1.6** | **VitePress** |
| 按需引入 | @vant/auto-import-resolver | varlet-import-resolver | 自研 resolver | ElementPlusResolver | **DxuiResolver**（包内） |
| 版本管理 | 自研 release 脚本 | rattail | 自建脚本 | CI publish | **手动 + CHANGELOG** |
| changesets | 无 | 无 | 无 | 无 | 无 |
| CI | 7 workflows（Node 24） | 较全 | 一般 | 26 workflows（业界最全） | **暂缺（遗留项）** |
| Node 要求 | CI 用 Node 24 | — | — | engines >= 22.13 | **engines >= 20（本机 20.19）** |

## 二、CSS 方案专项对比 ⭐

这是你点名关注的维度，单独展开。四家的共同点：**全部采用「预处理器 + BEM 变体命名 + CSS 变量主题」**，差异在预处理器选择与变量命名策略。

| 维度 | Vant 4 | Varlet | NutUI 4 | Element Plus | **dxui** |
| --- | --- | --- | --- | --- | --- |
| 预处理器 | Less | Less | **SCSS** | **SCSS**（theme-chalk 独立包） | **SCSS** |
| 类名前缀 | `van-` | `var-` | `nut-` | `el-` | `dx-` |
| 命名规范 | BEM（createNamespace 工具生成） | BEM | BEM | BEM（useNamespace） | **BEM（createNamespace 工具）** |
| CSS 变量前缀 | `--van-`（如 `--van-primary-color`） | 组件级 `--button-*`、全局 `--color-*`（✅ 实证） | `--nut-`（✅ 实证，如 `--nut-primary-color`） | `--el-` | **`--dx-`** |
| 变量组织 | 全局 base + 组件级变量 | 组件级变量为主 | 全局 `variables.scss`（62KB，含多主题变体） | theme-chalk 统一管理 | **全局 `styles/var.scss` + 组件级变量** |
| 组件样式位置 | 独立文件（`button/index.less`） | 独立文件（`button/button.less`） | 独立文件（`index.scss`） | 独立包（theme-chalk） | **独立文件（`index.scss`，SFC 无 style 块）** |
| 按需样式机制 | `es/<comp>/style/index.js` 引入组件 css + 依赖 | resolver 引入组件样式 | resolver + 独立编译 | EPResolver + theme-chalk 按需 | **`style/index.mjs` + 依赖表（popup→overlay/icon 等）** |
| 多主题支持 | 覆盖变量即可 | 覆盖变量即可 | 官方多主题变量文件（jda/jdb/jddkh/jdt 京东系主题）✅ 实证 | 官方主题定制工具 | **覆盖变量即可**（多主题未做） |
| 暗黑模式 | 内置（ConfigProvider theme="dark"） | 内置（站点明暗切换） | —（未核实） | 内置（dark CSS vars） | **未做**（CSS 变量架构已就绪，属预留） |
| 移动端适配 | 组件内固定 px，适配由业务侧 postcss-pxtorem/viewport 接入（官方提供指南） ⚠️ | 同为 px 方案 ⚠️ | px（Taro 端另有适配） ⚠️ | 不适用（桌面） | **固定 px + 建议业务侧 postcss-pxtorem（未内置）** |
| 安全区适配 | 组件内 safe-area prop（如 Popup `safe-area-inset-bottom`） | 有 | 有 | — | **Popup `safe-area-inset-bottom`**（env(safe-area-inset-bottom)） |

**关键结论**：CSS 方案上 dxui 与 NutUI/EP 同为 SCSS 阵营；变量命名沿用「库前缀」策略（`--dx-*`），与 Vant/EP/NutUI 一致，比 Varlet 的「组件名前缀 + 全局分离」策略更简单直接，代价是变量名可能与业务变量冲突——`dx-` 前缀已足够避让。**BEM + CSS 变量是四家共识，dxui 与业界完全同构。**

## 三、dxui 技术选型逐项说明

每一项按「候选方案 → 最终选择 → 选择理由」记录，理由均对照上表的业界实践。

### 3.1 仓库组织

- 候选：pnpm monorepo（四家全部如此） / 单包仓库
- **选择：单包仓库**
- 理由：四家拆包是因为有 CLI、icons、resolver、hooks 等生态包；dxui 初期只有一个包。目录已按组件目录内聚原则组织（`src/components/*`、`src/resolvers`），未来拆包可直接映射 workspace。

### 3.2 组件写法

- 候选：TSX（Vant 路线，类型生成可绕开 vue-tsc） / SFC
- **选择：SFC `<script setup>` + 独立 props/types 文件（`button.ts` 等）**
- 理由：SFC 生态支持更好（unplugin 系列、文档工具、IDE），调研结论明确建议新库用 SFC；props/emits 抽离成独立 ts 文件与 EP 的做法一致，让 d.ts 里类型干净可导出。

### 3.3 CSS 方案（重点）

- 候选：Less（Vant/Varlet） / SCSS（NutUI/EP）
- **选择：SCSS**
- 理由：与 NutUI/EP 同阵营，也是 daxin 日常技术栈；SCSS 的 `@use` 模块体系与 mixin 生态（后续暗黑、RTL 等可基于此扩展）更现代。

- **类名与命名：`dx-` 前缀 + BEM，通过 `createNamespace` 工具生成**（`dx-popup__close`），与 Vant 的 `van-` 机制同构；测试里断言类名即断言 API。

- **主题机制：CSS 变量**（`--dx-*` 前缀，全局 `styles/var.scss` 定义 + 组件内 `var(--dx-cell-padding, fallback)` 消费）——四家共识方案，运行时覆盖即可定制，无编译成本。

- **组件样式位置：独立 `index.scss`**（SFC 无 style 块）——这是与 Varlet/EP「样式写进 SFC」不同的关键决策，对齐 Vant。理由：独立文件让按需 CSS 可以直接用 sass 编译单组件（`scripts/build-styles.mjs`），无需从 SFC 抽取；代价是改样式要跨文件。

- **按需样式：`style/index.mjs` 入口 + 依赖表**。每个组件目录生成 `index.css` + `style/index.mjs`（引入 `base.css` + 依赖组件 css + 自身 css）。依赖表解决「Popup 内部渲染 Overlay/Icon，按需引 Popup 时不能缺它们的样式」——这是第二轮复查修掉的 bug，业界（Vant `es/<comp>/style/index.js`）同构。

- **公共样式：`base.css`**（`:root` 变量 + reset），style 入口自动引入，组件 CSS 只消费 `var()` 不内嵌变量定义，避免产物重复。

- **暗黑模式：未做**，但 CSS 变量架构已就绪——后续只需提供 dark 变量集 + ConfigProvider 类组件。

- **移动端适配：组件内固定 px**（与四家一致），适配方案（rem/vw）留给业务侧 postcss 插件，库不越俎代庖。

### 3.4 构建与产物

- 候选：Vite library mode / tsdown + rolldown-plugin-dts（2025 新范式）/ Rsbuild（Vant 路线）
- **选择：Vite 7 library mode，双 pass**——`vite.config.ts`（ESM，preserveModules 保留目录结构 + sourcemap）+ `vite.config.umd.ts`（UMD 单文件，external vue），另加 `build:styles` 脚本编译组件级样式。
- 理由：产物形态与 Vant/EP 一致（es 目录 + UMD 单文件）；不做 CJS（现代 bundler 均原生 ESM，exports 的 require 条目暂由 UMD 兜底）；preserveModules 是 tree-shaking 与按需引入的基础。tsdown 是未来切换方向（已在 DECISIONS 记录评估点）。

### 3.5 类型生成

- 候选：tsc（需 TSX 源码） / vue-tsc --declaration / vite-plugin-dts / rolldown-plugin-dts
- **选择：vite-plugin-dts**（挂在 ESM 构建上，`cleanVueFileName` 输出干净命名）
- 理由：SFC 源码下与 Vite 构建同管线、零额外脚本；EP 锁定 vue-tsc 的做法说明该生态成熟。等 Vite 8/Rolldown 稳定后评估切换 tsdown。

### 3.6 测试

- 候选：Vitest + jsdom / Vitest + happy-dom（NutUI、EP 均用）
- **选择：Vitest 3 + @vue/test-utils + jsdom**
- 理由：Vitest 是事实标准（Vant 迁 rstest 属 Rspack 生态同构）；jsdom 兼容性最稳（Popup 的 teleport/Transition 行为覆盖更完整），happy-dom 更快是后续优化项。
- 关键实践：**测试中禁用 VTU 的 Transition stub**（`stubs: { transition: false }`）——默认 stub 会让 v-show/v-if/teleport 组合的行为失真；jsdom 动画不结束，因此显示路径断言 isVisible、隐藏路径只断言事件。

### 3.7 文档站

- 候选：VitePress（EP 路线）/ 自研站（移动端三家路线）
- **选择：VitePress**
- 理由：起步成本最低，md 即文档；demo 组件通过 theme 的 `enhanceApp` 全量注册后直接写在 md 里，SSG 渲染已验证。移动端三家自研的核心动机是「左文档 + 右手机 iframe 预览」布局，待组件面扩大后再评估增强。

### 3.8 按需引入

- 候选：只做 ESM tree-shaking / unplugin-vue-components Resolver
- **选择：两者都做**——ESM 产物保留目录结构（原生摇树）+ `dxui/resolvers` 导出 `DxuiResolver`（unplugin-vue-components 标准协议，自动注入组件 import 与 style sideEffects）。
- 理由：Vant/Varlet 的 Resolver 都是独立 npm 包，dxui 先放主包（`exports: "./resolvers"`），成熟后可拆独立包；`sideEffects: ["**/*.css", "**/scss", "**/style/index.mjs"]` 是让按需样式不被摇掉的关键（对齐 Vant 的 `es/**/style/*` 标注）。

### 3.9 弹层机制

- 候选：CSS 固定 z-index / 全局递增管理（Vant `useGlobalZIndex`）
- **选择：全局递增 + prop 覆盖**——每层显示时取号，遮罩自动 -1；`lockScroll` 用引用计数（多弹层叠加安全，最后一个关闭才解锁）；`before-close` 统一收口关闭动作（支持 Promise 异步拦截）；`lazyRender` 首次显示前不渲染内容。
- 理由：第一轮复盘时 CSS 固定值方案在「两个 Popup 叠加」场景直接错乱，属于 P0 缺陷；引用计数和 before-close 是 Vant 的成熟设计，测试覆盖了全部边界。

### 3.10 代码规范与版本管理

- **选择：ESLint（flat config）+ Prettier，不用 husky/commitlint/changesets**
- 理由：调研实证四家均不用 changesets（自研 release 脚本），单人项目手动 CHANGELOG 即可；husky/lint-staged 等有协作再加。ESLint 关闭 `no-undef`（TS 项目标准做法）、emits 校验参数用 `_` 前缀豁免 unused。

### 3.11 CI/CD

- **现状：暂缺**（遗留项）。
- 计划：对齐业界基线三 job（lint / test+coverage / build），接 CI 时建议 Node 22 LTS（可将 jsdom 回升至 30+，详见 DECISIONS #7）。

## 四、对照结论（一句话版）

- **与业界完全同构**：BEM + CSS 变量主题、SFC + 独立类型文件、es 目录 + UMD、unplugin Resolver、Vitest、VitePress、无 changesets。
- **有意偏离并留有理由**：单包仓库（不 monorepo）、独立 scss 而非 SFC 样式（为按需样式）、jsdom 而非 happy-dom（兼容优先）、不做 CJS 产物。
- **明确落后、待补**：暗黑模式、多主题、Icon 扩容、CI、focus trap 等无障碍细节——均已在 REVIEW.md P2 与 DECISIONS 遗留清单挂账。
