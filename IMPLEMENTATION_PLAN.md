# dxui 实现方案与实施步骤

> 目标：从零搭建一个移动端 Vue3 组件库（dxui），跑通「开发 → 测试 → 打包 → 文档输出 → 发布」完整工程化流程。
> 本文是总体方案；执行过程中遇到的具体问题与决策记录见 [DECISIONS.md](./DECISIONS.md)。

## 1. 项目定位

- 面向移动端 H5 场景的 Vue 3 组件库，API 风格参考 Vant。
- TypeScript 编写，提供完整类型提示（.d.ts）。
- 样式基于 SCSS + BEM 命名 + CSS 变量，支持主题定制。
- 支持全量引入与按需引入（tree-shaking 友好的 ESM 输出）。

## 2. 调研结论概要

对 Vant 4（4.10.x）、Varlet（3.20.x）、NutUI 4、Element Plus 的工程化方案调研结论如下（2026-08 时点，基于各仓库真实配置文件）：

| 维度 | 业界做法 | dxui 选择 |
| --- | --- | --- |
| 仓库组织 | 四家均为 pnpm monorepo（因有 UI 包、图标包、CLI、resolver 等多个包） | 初期**单包仓库**，结构预留多包迁移空间 |
| 组件源码 | Vant 全量 TSX；Varlet/NutUI/EP 用 SFC；样式 Less/SCSS + CSS 变量 | SFC `<script setup>`（新库 SFC 生态支持更好）+ 独立 props/types 定义文件 + SCSS |
| 本地开发 | 移动端三家用自研文档站 + vite dev；EP 用 playground + VitePress | VitePress dev server 直接渲染真实组件（起步成本最低，需要手机预览布局时再增强） |
| 类型生成 | TSX 源码用 tsc；SFC 源码用 vue-tsc / vite-plugin-dts；新趋势 tsdown + rolldown-plugin-dts | vite-plugin-dts（成熟稳定，后续可平滑迁移 tsdown） |
| 打包 | 产物形态一致：ESM+CJS/UMD 双格式、全量 CSS + 按组件 CSS、peerDeps 声明 vue、sideEffects 标注样式 | Vite library mode 双 pass（ESM preserveModules + UMD）；CJS 暂不产出（见决策记录） |
| 按需引入 | unplugin-vue-components + 官方 Resolver（Vant/Varlet 均独立发包） | 提供 `DxuiResolver`，先放主包内（`dxui/resolvers`），成熟后可拆独立包 |
| 测试 | Vitest 是事实标准（Vant 已迁 rstest）；@vue/test-utils 全员标配；jsdom/happy-dom 均有使用 | Vitest + @vue/test-utils + jsdom |
| 文档 | 移动端三家自研站（手机 iframe 预览布局）；EP 用 VitePress | VitePress（md 内嵌可交互 demo，SSG 已验证组件可 SSR 渲染） |
| 代码规范 | ESLint flat config + Prettier + husky + lint-staged + commitlint | ESLint + Prettier（husky/lint-staged 后续接入） |
| 版本管理 | **四家均不用 changesets**，版本与 changelog 由自研 release 脚本管理 | 初期手动维护 CHANGELOG.md + 手动发布（与业界一致） |
| CI | 基线三 job 并行：lint / test+coverage / build；Node 门槛已抬升至 22/24 | GitHub Actions 三 job（Phase 6 草稿）；当前环境 Node 20 优先适配 |

### 调研来源

- Vant：https://github.com/vant-ui/vant （`packages/vant/package.json`、`packages/vant-cli`、`packages/vant/src/button`、`.github/workflows/test.yml`、`packages/vant-auto-import-resolver`）
- Varlet：https://github.com/varletjs/varlet （`packages/varlet-ui/src/button`、`packages/varlet-cli`）
- NutUI：https://github.com/jdf2e/nutui （v4 分支 `package.json`、`src/packages/__VUE/button`）
- Element Plus：https://github.com/element-plus/element-plus （`dev` 分支、`docs/package.json`、`packages/components/button`、workflows）
- 工具链趋势：VoidZero 2025-11 月报（Vite 8 beta / Rolldown / oxfmt）、[tsdown Vue recipe](https://tsdown.dev/recipes/vue-support)、[Vitest 4 Browser Mode](https://www.infoq.com/news/2025/12/vitest-4-browser-mode/)、[VitePress](https://vitepress.dev/guide/what-is-vitepress)

> 完整调研报告（含四库逐项对比与 2026 年推荐工具链）见本文件末尾附录。

## 3. 技术选型明细

- **基础**：Vue ^3.5、TypeScript ^5.x、Node >= 20
- **构建**：Vite ^7（library mode）+ `vite-plugin-dts`（生成 .d.ts）
- **包管理**：pnpm ^10
- **测试**：Vitest ^3 + @vue/test-utils ^2 + jsdom
- **文档**：VitePress ^1（或最新稳定版）
- **样式**：SCSS（sass）+ CSS 变量
- **规范**：ESLint（flat config）+ Prettier

> 版本号以初始化时 pnpm 解析的最新稳定版为准，不硬锁小版本。

## 4. 目录结构设计

```
dxui/
├── docs/                          # VitePress 文档站（也是开发调试环境）
│   ├── .vitepress/
│   │   ├── config.mts             # 站点配置（含 sass modern-compiler 配置）
│   │   └── theme/
│   │       └── index.ts           # 注册全部组件供 md demo 使用
│   ├── guide/                     # 指南：快速上手、主题定制
│   └── components/                # 组件文档：button.md 等（含可交互 demo）
├── src/
│   ├── components/
│   │   ├── components.ts          # 组件目录清单（供 resolver/样式脚本共享）
│   │   └── button/                # 每个组件一个目录（kebab-case）
│   │       ├── Button.vue         # 组件实现（SFC，无 style 块）
│   │       ├── button.ts          # props / emits / 类型定义
│   │       ├── index.scss         # 组件样式（独立文件，支持按需编译）
│   │       ├── index.ts           # withInstall 导出 + 引入样式
│   │       └── __tests__/
│   │           └── button.spec.ts # 单元测试（与组件同目录）
│   ├── resolvers/                 # unplugin-vue-components 的 DxuiResolver
│   ├── styles/
│   │   ├── var.scss               # CSS 变量（主题定制入口）
│   │   ├── base.scss              # 基础样式 / reset
│   │   └── index.scss             # 公共样式入口（编译为按需场景的 base.css）
│   ├── utils/
│   │   ├── create.ts              # BEM 命名工具
│   │   └── install.ts             # withInstall
│   └── index.ts                   # 全量导出 + install（Vue.use 可用）+ 引入公共样式
├── scripts/
│   └── build-styles.mjs           # 组件级 CSS / base.css / style 入口编译
├── package.json
├── vite.config.ts                 # ESM 库模式构建（preserveModules + dts）
├── vite.config.umd.ts             # UMD 全量构建
├── vitest.config.ts
├── tsconfig.json / tsconfig.build.json
├── eslint.config.js
├── .prettierrc.json
├── .gitignore
├── IMPLEMENTATION_PLAN.md         # 本文档
├── DECISIONS.md                   # 问题与决策记录
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## 5. 工程化流程设计

### 5.1 开发

- `pnpm dev`：启动 VitePress 开发服务器，文档站中的 demo 直接引用 `src/` 下的组件源码，改组件即时热更新。
- 组件开发约定：
  - 一个组件一个目录，目录名 kebab-case（如 `button/`）；
  - 组件名 PascalCase（如 `Button.vue`），DOM 上使用 `dx-` 前缀（如 `<dx-button>`）；
  - props/emits/类型集中定义在 `<组件名>.ts`，SFC 只负责视图与逻辑；
  - 类名一律通过 BEM 工具生成（`dx-button__icon--disabled`）。

### 5.2 测试

- `pnpm test`：Vitest watch 模式；`pnpm test:run`：CI 单次执行；`pnpm test:coverage`：覆盖率。
- 测试文件与组件同目录（`__tests__/*.spec.ts`）。
- 每个组件至少覆盖：渲染、props 行为、事件触发、插槽。

### 5.3 打包

- `pnpm build`：Vite library mode。
  - ESM 输出：保留源码目录结构（`dist/es/`），保证 tree-shaking 与按需引入；
  - UMD 输出：全量单文件（`dist/umd/dxui.min.js`），外部化 `vue`；
  - `vite-plugin-dts` 生成完整 `.d.ts` 到 `dist/es/`；
  - 样式：全量 `dist/index.css` + 每组件独立 css（`dist/es/components/*/style/index.css`... 按需引入配套）。
- `package.json` 配置 `exports` / `main` / `module` / `types` / `files` / `sideEffects` / `peerDependencies`（vue ^3.x）。

### 5.4 文档输出

- VitePress 站点：
  - `guide/`：快速上手、按需引入、主题定制、常见问题；
  - `components/`：每个组件一个 md，包含用法示例（demo 直接写 Vue 代码块，由 theme 注册后可运行）与 API 表格。
- `pnpm docs:dev` 本地预览；`pnpm docs:build` 产出静态站点（可部署到 GitHub Pages / Vercel）。

### 5.5 代码规范与提交

- ESLint（flat config，含 vue/ts 推荐规则）+ Prettier。
- 初期先保证 `pnpm lint` 可用；husky + lint-staged 在 Phase 6 接入。

### 5.6 发布

- `npm publish` 手动发布（`publishConfig` 已配置），CHANGELOG 手动维护——与 Vant/Varlet/NutUI/EP 的实际做法一致（均未使用 changesets，自研 release 脚本对单人项目投入产出比低）；
- 待多包化或协作者增多后，再评估引入 changesets。

## 6. 首批组件清单

选择能覆盖「props / 自定义事件 / 插槽 / teleport」四类基础能力的最小集合：

| 组件 | 覆盖能力 |
| --- | --- |
| Button | props（type/size/disabled/loading）、事件、插槽、loading 图标 |
| Cell / CellGroup | 布局组合、插槽（title/value/label/icon/箭头）、点击事件 |
| Popup | teleport、v-model 显示隐藏、position、过渡动画、遮罩 |

后续按移动端常用优先级扩展：Icon、Field、Toast、Dialog、Swipe、Tabbar 等（本文档只承诺首批）。

## 7. 实施步骤与验收标准

| 阶段 | 内容 | 验收标准 |
| --- | --- | --- |
| Phase 1 ✅ | 工程骨架：package.json、tsconfig、vite.config（lib mode）、vitest、eslint、.gitignore | `pnpm lint` / `pnpm test:run` / `pnpm build` 全部通过，dist 产出 es/umd/类型 |
| Phase 2 ✅ | 基础设施：withInstall、BEM 工具、样式变量与基础样式、库入口 | 入口可 install，测试通过 |
| Phase 3 ✅ | 首批组件（Button / Cell / CellGroup / Overlay / Popup）+ 单测 | 34 个测试覆盖渲染/props/事件/插槽/teleport |
| Phase 4 ✅ | VitePress 文档站 + 组件文档 | `pnpm docs:dev` 可见可交互 demo；`docs:build` 成功且 SSG 渲染验证通过 |
| Phase 5 ✅ | 按需引入验证：exports 字段、组件级样式、DxuiResolver | `npm pack` 后在临时项目实测：Vite 7/8 + unplugin-vue-components 按需引入组件与样式，tree-shaking 正确摇掉未用组件样式 |
| Phase 6 ◐ | README ✅、CHANGELOG ✅、LICENSE ✅；CI 草稿、husky 未做（见 DECISIONS 遗留事项） | — |

## 8. 风险与预案

- **Vite 大版本 API 变动**：初始化时以当期稳定版为准，配置从官方模板抄底。
- **vite-plugin-dts 与 `<script setup>` 泛型组件**：首批组件不使用泛型 props，避免踩坑。
- **SSR/teleport**：Popup 使用 teleport，文档标注仅在客户端渲染场景使用。
- **样式按需引入的路径约定**：在 exports 中显式暴露，避免用户拼路径。

## 附录：完整调研报告（2026-08）

### 四库速览对比

| 维度 | Vant 4 | Varlet | NutUI 4 | Element Plus |
|---|---|---|---|---|
| 包管理 | pnpm@10.33 monorepo | pnpm@9.15 monorepo + catalog | pnpm monorepo（only-allow pnpm） | pnpm@11.24 monorepo + catalog |
| 组件写法 | TSX | SFC | SFC（H5 + Taro 双份 .vue） | SFC + composable 拆分 |
| 样式 | Less + CSS 变量 | Less + CSS 变量 | SCSS + CSS 变量 | SCSS（theme-chalk 独立包）+ BEM |
| 构建 | Rsbuild（封装进 @vant/cli） | Vite（封装进 @varlet/cli），正迁移 vite-plus | 裸 Vite（根目录 8 份 vite.config.build.*.ts 编排） | internal/build 内部包（vite 体系） |
| 测试 | rstest + @vue/test-utils | vitest（经 CLI） | vitest 2 + happy-dom | vitest 4 + jsdom/happy-dom 双环境 |
| d.ts 生成 | tsc（TSX 源码无需 vue-tsc） | CLI 内封装 | vue-tsc --declaration + 脚本后处理 | vue-tsc 3.1.5（精确锁定） |
| 文档站 | 自研（CLI 内置 vite5+vue-router+markdown-it） | 自研（CLI 内置） | 自研（src/sites） | VitePress 1.6 |
| 发布 | 本地 vant-cli release + tag 触发 GitHub Release | scripts/release.mjs + rattail | 自建 publish 脚本 | CI publish-npm.yml + nightly |
| changesets | 无 | 无 | 无 | 无 |

### 关键事实（按主题）

**A. 仓库组织**：四家全部是 pnpm workspace monorepo，普遍拆分「UI 主包 + CLI + resolver + hooks 工具包」。Vant 10 个包、Varlet 12 个包（含 tailwind/unocss preset、vscode 插件）、NutUI 根目录 src/packages + sites + packages、EP 分 packages/docs/internal/play/ssr-testing。越成熟的库生态包越多，但起步阶段单包足够，目录预留拆分空间即可。

**B. 组件源码**：SFC 与 TSX 并存——Vant 全量 TSX（因此不需要 vue-tsc），其余三家 SFC；共同范式是组件目录内聚（源码/样式/类型/入口/demo/测试/文档同目录）。NutUI 为双端维护双份 SFC（button.vue / button.taro.vue）与双 tsconfig。

**C. 本地开发**：移动端库全部「自研文档站 + vite dev server」，组件在移动端视口内预览（Vant 站点由 26KB vant.config.mjs 驱动、Varlet 支持 PC+手机 iframe 双布局）。EP 用极简 vite playground（play/）调源码 + VitePress 写文档。

**D. 类型系统**：TSX 源码（Vant）纯 tsc 生成 d.ts；SFC 源码（NutUI 显式可见）用 `vue-tsc --declaration --emitDeclarationOnly` + 后处理；EP 精确锁定 vue-tsc 3.1.5。新趋势：rolldown-plugin-dts + tsdown 组合（官方 Vue recipe）正在替代 vite-plugin-dts。

**E. 打包构建**：产物形态高度一致——es/、lib/ 双目录，UMD/CDN 单文件（.min.js），全量 CSS + 按组件 CSS，peerDependencies 声明 vue，sideEffects 精确标注样式路径；按需引入统一 unplugin-vue-components + 官方 Resolver（Vant/Varlet 独立发包）。分叉点仅在打包器：裸 Vite（NutUI）、Rsbuild（Vant）、CLI 封装（Varlet）、内部包（EP）。

**F. 测试**：Vitest 是事实标准（Vant 迁移同源 rstest）；@vue/test-utils 全员标配；DOM 环境 jsdom/happy-dom 均有；coverage 上传 Codecov；测试文件放组件目录内（__tests__/ 或 test/）。

**G. 文档输出**：移动端三库全部自研站（md 与 demo 放组件目录内，CLI 的 markdown-it 插件把 demo 解析成可运行预览块），部署 gh-pages/自有域名；EP 用 VitePress 1.6 + Algolia + Crowdin，并有 PR 文档预览 workflow 和 gen-llms 脚本（2025 年新趋势）。结论：非移动端预览刚需时 VitePress 起步成本最低。

**H. 代码规范**：ESLint flat + Prettier + husky + lint-staged + commitlint 是基线；Varlet 正用 vite-plus（vp lint/fmt）替代；四家均不用 changesets。Varlet/NutUI 用 `npx only-allow pnpm` 锁包管理器。

**I. CI/CD**：基线 = lint + test(+codecov) + build 三并行 job（Node 24、corepack pnpm、action 锁 commit SHA）；成熟库叠加文档部署、tag 触发 GitHub Release（npm 发版普遍走本地 release 脚本而非 CI 全自动）、bundle size 报告、PR 预览包（EP 有 26 个 workflow）。

**J. 2025-2026 趋势**：
1. VoidZero 统一工具链（Vite 7→8 + Rolldown + Vitest 4 + Oxc + Vite+）是最大变量——Varlet 迁移 vite-plus、Vant 迁移 Rstack，两大头部库已验证 Rust 统一工具链可行性；
2. tsdown + rolldown-plugin-dts 正替代「vite library mode + vite-plugin-dts」；
3. VitePress 仍是文档站事实标准，Rspress 是挑战者；
4. resolver 独立发包是标准做法；
5. Node 门槛抬升（Vant CI 用 Node 24，EP engines >= 22.13）。

### 给 dxui 的落地建议

推荐组合「pnpm + Vue 3.5 SFC + Vite 7 + vite-plugin-dts + Vitest + unplugin-vue-components resolver + VitePress + GitHub Actions」——即本文档第 5-7 章的方案；前沿工具（vite-plus、tsdown、Rspress）持续观察，待稳定后以小成本切换（各层均已被标准方案预留替换点）。
