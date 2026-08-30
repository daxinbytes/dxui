# 问题与决策记录

> daxin 不在现场期间，执行 [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) 过程中遇到的问题与当时的决策。按时间顺序记录，每条包含：问题 → 备选方案 → 决策与理由。

## 一、总体选型决策

### 1. 单包仓库 vs pnpm monorepo

- **背景**：调研显示 Vant（10 包）、Varlet（12 包）、NutUI、Element Plus 全部是 pnpm monorepo。
- **决策**：dxui 初期用**单包仓库**，不搭 monorepo。
- **理由**：四家拆包是因为有 UI 主包之外的 CLI、icons、resolver、hooks 等生态包；dxui 起步阶段只有一个包，monorepo 只会增加工程复杂度。单包结构（`src/components`、`src/resolvers`）已按组件目录内聚原则组织，未来拆包时可直接映射到 workspace 包。

### 2. VitePress vs 自研移动端文档站

- **背景**：移动端三家（Vant/Varlet/NutUI）全部自研文档站（左文档 + 右手机 iframe 预览），只有桌面端 Element Plus 用 VitePress。
- **决策**：用 **VitePress** 起步。
- **理由**：自研站的收益是移动端预览体验，成本是一套站点工程（Vant 的站点配置文件有 26KB）。VitePress 一天内可落地且 md 即文档；demo 组件直接全局注册后写在 md 里，已验证 SSG 渲染正常。后续需要手机预览布局时，再按 Vant 模式增强（文档 md 与 demo 的组织方式已与之对齐，迁移成本低）。

### 3. SFC vs TSX

- **背景**：Vant 全量 TSX（因此类型生成用 tsc 即可），其余三家 SFC。
- **决策**：**SFC `<script setup>`**。
- **理由**：新库学 Vant 用 TSX 无必要；SFC 生态（文档工具、IDE、unplugin 系列）支持更好，且调研报告明确建议新库用 SFC。类型生成相应选择 vite-plugin-dts 而非纯 tsc。

### 4. 打包产物不做 CJS

- **背景**：老牌产物形态是 es/ + lib/(cjs) + umd 三套。
- **决策**：只出 **ESM（保留目录结构）+ UMD**，不出 CJS。
- **理由**：Vite/Webpack 5+/Rspack 等现代工具链全部原生支持 ESM；`exports` 的 `require` 条目临时指向 UMD 文件兜底。等出现真实 CJS 消费场景再补（构建配置已分离，加一个 pass 即可）。

### 5. 不引入 changesets / husky（第一批）

- **背景**：直觉上"组件库标配 changesets + husky + commitlint"。
- **决策**：**都不引入**，CHANGELOG 手动维护。
- **理由**：调研实证四家开源库**均不用 changesets**（版本与 changelog 走自研 release 脚本）；单人项目里 changesets 的 PR-based 流程收益为零。husky/lint-staged 等有真实协作时再加。发布动作保留给 daxin 手动执行（遵守全局指令：不擅自 publish）。

### 6. 测试环境用 jsdom 而非 happy-dom

- **背景**：NutUI/EP 用 happy-dom，jsdom 也很主流（Vant 体系）。
- **决策**：**jsdom**。
- **理由**：兼容性最稳（Popup 的 teleport、Transition 行为覆盖更完整）。happy-dom 更快，是后续优化项。

## 二、执行中遇到的问题与处理

### 7. jsdom 30 在 Node 20 下直接崩溃

- **现象**：`pnpm test:run` 报 `TypeError: webidl.util.markAsUncloneable is not a function`，0 个测试可运行。jsdom 30 依赖 undici 8，其需要 Node 23+/24 系列的 `worker_threads.markAsUncloneable` API。
- **备选**：a) 升级本机 Node 到 22/24；b) 降级 jsdom 到支持 Node 20 的版本；c) 换 happy-dom。
- **决策**：**降级 jsdom 到 ^26**。
- **理由**：升级 Node 影响全机环境且不可控（daxin 的其他项目可能依赖 Node 20）；happy-dom 需要重新验证测试行为；jsdom 26 功能完全满足首批组件测试。同时在 package.json 声明 engines 前先确认了整个工具链对 Node >= 20 的兼容性。**注**：后续接入 CI 时建议将 Node 升至 22 LTS 并可回升 jsdom。

### 8. emits 校验函数的未使用参数报 TS6133

- **现象**：`buttonEmits = { click: (event) => true }` 在 `noUnusedParameters` 下报错。
- **决策**：参数改为 `_event` 前缀（TS 惯例），并在 ESLint 配置中加 `argsIgnorePattern: '^_'`。
- **理由**：emits 校验函数的参数名不影响对外类型，`_` 前缀是 TS/ESLint 通用豁免约定，比关掉 noUnusedParameters 更精确。

### 9. ESLint 对 TS 项目报 `no-undef`（MouseEvent 未定义）

- **现象**：`js.configs.recommended` 的 `no-undef` 规则在 TS 文件里对 DOM 全局类型误报。
- **决策**：在 eslint.config.js 中对全项目**关闭 `no-undef`**。
- **理由**：typescript-eslint 官方文档明确建议 TS 项目禁用该规则（类型检查已覆盖其职责），这是标准做法而非投机取巧。

### 10. vite.config.ts 缺 Node 类型（`node:path`、`import.meta.dirname`）

- **现象**：vue-tsc 报 `Cannot find module 'node:path'`。
- **决策**：安装 `@types/node@^20`（与本机 Node 20 对齐），tsconfig 的 `types` 加入 `"node"`。
- **理由**：构建配置文件运行在 Node 环境；规范做法是拆 tsconfig.app/node 双配置，但当前规模单配置混合 DOM+Node 类型成本更低，记录为未来重构点。

### 11. pnpm 10 阻止 esbuild 的 postinstall 脚本

- **现象**：安装后 pnpm 警告 `Ignored build scripts: esbuild`。
- **决策**：package.json 加 `pnpm.onlyBuiltDependencies: ["esbuild"]` 显式批准。
- **理由**：esbuild 的 postinstall 是官方安装校验脚本，白名单批准是 pnpm 10 的标准姿势。

### 12. VitePress 构建时 sass legacy-js-api 弃用警告刷屏

- **现象**：`docs:build` 每个文件输出一次 legacy JS API 弃用警告。
- **决策**：VitePress config 中加 `vite.css.preprocessorOptions.scss.api: 'modern-compiler'`。
- **理由**：sass 官方指路的迁移方式，警告彻底消除；sass-embedded 性能也更好。

### 13. 产物中出现 `Button2.vue.js` 这类双文件

- **现象**：ESM 产物中每个 SFC 有 `Button.vue.js` 和 `Button2.vue.js` 两个文件，后者只是 re-export default。
- **决策**：**接受该产物形态**。
- **理由**：核对 Vant 的 npm 产物发现同样存在（`Button2.mjs`），这是 @vitejs/plugin-vue 在 preserveModules 模式下的标准行为（SFC 主模块 + default 重导出模块），功能与类型都正确，强行消除需要自定义插件，性价比低。

### 14. 组件样式放 SFC 内还是独立 SCSS 文件

- **背景**：两种主流写法（Varlet/EP 样式在 SFC 内；Vant 独立 less 文件）。
- **决策**：**独立 `index.scss`**（SFC 无 style 块），由组件 `index.ts` 引入。
- **理由**：独立文件让「按需 CSS」可以直接用 sass 编译单个组件样式（`scripts/build-styles.mjs`），无需从 SFC 中抽取；与 Vant 的按需样式机制一致。代价是改样式要跨文件，接受。

### 15. 按需样式的公共变量依赖：base.css 独立 + style 入口双引入

- **背景**：组件 SCSS 里只用 `var(--dx-*)`（运行时解析），:root 变量定义在公共样式中。若组件 CSS 不含变量，按需引入时变量缺失，颜色全部失效。
- **备选**：a) 每个组件 SCSS 内嵌 :root 变量（产物重复但自包含）；b) 组件 CSS 不含变量，style 入口同时引 `base.css`。
- **决策**：**方案 b**。`style/index.mjs` 内容为 `import '../../../base.css'; import '../index.css'`。
- **理由**：与 Vant 的 `style/index.js` 机制一致（base + 组件样式）；bundler 会去重多次 import 的 base.css；避免 :root 在产物里重复 N 份。缺点是用户手动按需引入时必须走 style 入口（文档已写明）。

### 16. exports 通配条目顺序导致 style 入口被截获

- **现象**：验证 `import 'dxui/es/components/button/style/index.mjs'` 时被解析成 `.../style/index.mjs/index.js`——`"./es/components/*"` 通配先于 `./es/*` 匹配，把整个深路径当作 `*` 捕获。
- **决策**：`exports` 中**把更具体的模式放在前面**：`./es/components/*/style` → `./es/components/*/style/index.mjs` → `./es/components/*` → `./es/*`。
- **理由**：Node exports 的匹配是按声明顺序首个命中，不是最长匹配；这是易踩的规范细节，特意记录。

### 17. style 入口的相对路径少写一级（真实 bug，被 Node 暴露）

- **现象**：`style/index.mjs` 写了 `import '../../base.css'`，Node 下报 `Cannot find module .../components/base.css`。正确应为 `../../../base.css`（style 目录在三层深处）。
- **决策**：修正构建脚本；**验证方式保留 Node 直跑**。
- **理由**：bundler 对路径宽容可能掩盖这类错误，Node 严格 ESM 解析是最好的校验器。教训：产物验证不能只依赖「构建成功」。

### 18. sideEffects 缺失导致按需样式被 tree-shaking 整体摇掉（本次最关键的 bug）

- **现象**：`DxuiResolver` 注入的 `import 'dxui/es/components/button/style/index.mjs'` 在产物中完全消失，按需 CSS 文件不生成；组件 JS 正常。resolver 调用日志正常，一度误判为 unplugin 未生效。
- **排查**：给 resolver 包了 console.log 确认注入正常 → 唯一嫌疑落在产物包的 sideEffects 声明：`style/index.mjs` 是 .mjs 文件，不在 `["**/*.css", "**/*.scss"]` 列表中 → bundler 认为「引入它无副作用」→ 连同其引的 CSS 一起摇掉。
- **决策**：sideEffects 增加 `"**/style/index.mjs"`。
- **理由**：这正是 Vant 在 package.json 中标注 `es/**/style/*` 的原因；修正后 Vite 7 与 Vite 8 双版本验证通过，按需 CSS 只包含用到的组件。

### 19. 验证方法学的教训：minify 产物上 grep 类名误判

- **现象**：多轮验证中用 `grep dx-button dist/assets/*.js` 得到 0，误以为组件代码丢失。
- **原因**：dxui 的类名是 BEM 工具运行时拼接的（`` `dx-${name}` ``），产物里只有前缀模板字符串，没有完整类名字面量；且生产构建 minify 后运行时函数名全部改名。
- **决策**：验证断言改用「确定不变的字符串/结构」（如 `'dx-${'` 模板、CSS 文件中的规则、resolver 调用日志、产物文件大小对比）。
- **理由**：这次是 dxui 自己的实现（运行时 BEM）+ minify 共同导致验证手段失效；记录下来防止后续复犯。

### 20. 验证环境意外踩到 Vite 8（Rolldown）

- **现象**：临时验证项目 `pnpm add -D vite` 装到了 vite 8.2.2（rolldown 内核），首次构建报 `Unexpected JSX expression`（.vue 未被编译，因没装 @vitejs/plugin-vue），补装后按需链路同 Vite 7。
- **决策**：dxui 主项目**锁定 Vite 7**；验证确认产物在 Vite 7 / Vite 8 下均工作正常。
- **理由**：与调研结论一致——Vite 8 + Rolldown 是未来方向但生态（unplugin 系插件、dts 插件）仍在磨合；dxui 的 vite-plugin-dts 组合在 Vite 7 上经过完整验证，升级 Vite 8 留作后续独立事项（届时可同步评估 tsdown / rolldown-plugin-dts 方案）。

### 21. z-index 管理采用简单方案

- **背景**：Vant 有全局 z-index 递增管理器（多个弹层叠加时自动错层）。
- **决策**：首批 Popup/Overlay 用 **CSS 默认值（2000/2001）+ `zIndex` prop 手动覆盖（遮罩自动 -1）**。
- **理由**：嵌套弹层场景首批组件暂未涉及；引入全局递增管理器涉及 Provide/Inject 与副作用初始化，留到有真实嵌套需求时再做（避免过早设计）。

### 22. Popup 的 SSR 与 teleport

- **背景**：VitePress 文档站是 SSG（SSR 渲染 md 页面），Popup 若默认 teleport 到 body 会在服务端渲染时出问题。
- **决策**：`teleport` prop **默认 undefined（不传送，原地渲染）**，传入后才 teleport；文档标注 SSR 场景保持默认。
- **理由**：SSG 构建验证通过（Popup demo 在构建产物 HTML 中正常渲染）；与 Vant 行为一致（不传不传送）。

## 三、第二轮复查（对照 Vant 迭代）新增决策

### 23. Icon 采用内置内联 SVG 而非 iconfont 字体

- **背景**：Vant 用 iconfont 字体（数百个图标），Varlet 用 SVG。
- **决策**：内置内联 SVG（stroke 风格，24x24 viewBox，currentColor 继承）。
- **理由**：首批只需 14 个常用图标，内联 SVG 零请求、支持任意颜色与 CSS 字号缩放、不引入字体构建链路；后续扩图标集时再评估 iconfont 或 SVG 雪碧图。

### 24. Button 不引入 vue-router 依赖做 `to` 跳转

- **决策**：只实现 `tag="a"` + `url`（原生 href），不做 `to`（router push）。
- **理由**：UI 库内硬依赖 vue-router 会让不用 router 的项目也背上依赖（Vant 通过可选 peer 处理）；a 标签 + SPA 场景用户可自行拦截 click。保持零运行时依赖。

### 25. 组件间样式依赖在 build-styles 中用显式依赖表管理

- **背景**：按需 style 入口最初只引自身 css，Popup 按需引入时缺失 Overlay/Icon 样式；且依赖路径生成第一次少了一级（`../` 应为 `../../`），bundler 报解析失败——这个 bug 只在真实 bundler 场景暴露，Node 校验发现不了（css import 本身就不能在 Node 执行）。
- **决策**：`scripts/build-styles.mjs` 维护 `styleDeps` 依赖表（popup→overlay+icon、button/cell→icon），生成 style 入口时统一按 components 相对层级展开。
- **理由**：依赖关系集中可见、新增组件时一目了然；教训是**按需引入的验证必须走一次真实 bundler 构建**，纯 Node 的模块解析校验覆盖不了 css 链路。

### 26. 测试禁用 VTU 的 Transition stub

- **现象**：popup 测试中 `@vue/test-utils` 默认把 Transition 替换为 `transition-stub`，lazyRender 的 v-if 与 v-show 的组合在 stub 下行为失真（内容不渲染/时序错乱），一度误判为组件 bug。
- **决策**：popup 测试挂载时显式 `global: { stubs: { transition: false } }` 用真实 Transition；jsdom 不支持 CSS 过渡（transitionend 永不触发），因此**显示路径断言 isVisible，隐藏路径只断言事件**（leave 动画进行中 DOM 仍在）。
- **理由**：真实 Transition 才能覆盖 v-show/v-if/teleport 组合的真实行为；对动画结束时机的断言在 jsdom 下没有意义。

### 27. 模板里加 HTML 注释会把 SFC 变成多根组件

- **现象**：在 Icon.vue 模板顶部加 `<!-- eslint-disable vue/no-v-html -->` 注释后，测试中组件根变成 fragment（注释节点 + svg），`wrapper.classes()` 返回空、`attributes('style')` 为 undefined，6 个测试连锁失败。
- **决策**：把此类豁免注释移到 `eslint.config.js` 的 per-file 规则覆盖（`files: ['src/components/icon/**']` 关闭 `vue/no-v-html`）。
- **理由**：Vue SFC 在 dev/test 编译下保留模板注释，注释节点参与渲染树；单根组件的模板顶部不要写注释，规则豁免放配置层。

### 28. version 用 vite define 从 package.json 注入

- **决策**：`vite.config.ts` / `vite.config.umd.ts` / `vitest.config.ts` / VitePress config 四处 define `__DXUI_VERSION__`，`src/index.ts` 引用之。
- **理由**：消除 version 双份维护；VitePress 也必须注入（文档站直接引 src 源码），否则 `docs:build` 报 `__DXUI_VERSION__ is not defined`——这是本轮踩到的最后一个坑，四份配置的一致性由 REVIEW.md 记录。

## 四、遗留事项（建议下次会话处理）

1. **CI**：GitHub Actions 三 job（lint / test+coverage / build）草稿未写。
2. **husky + lint-staged**：协作出现时再加。
3. **Node 版本策略**：本机 Node 20.19.5 工具链已全兼容；接 CI 时建议直接 Node 22 LTS，并可将 jsdom 回升至 30+。
4. **Vite 8 / tsdown 迁移评估**：等 rolldown 生态的 dts 插件稳定后一次性切换。
5. **下一批组件**：Toast、Dialog、Field、Swipe、Tabbar（Toast/Dialog 依赖 Popup 的 before-close 与全局 z-index 机制，已就绪）。
6. **未发布 npm**：发布需 daxin 确认（遵守全局指令，未做任何 commit/push/publish）。
7. **全局类型声明实测**：`typings/global.d.ts` 已随包发布，需在真实使用项目里配置 `types: ["dxui/typings/global"]` 验证一次 Volar 提示效果。
