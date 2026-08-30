// 编译组件级样式与公共样式：
// - dist/es/base.css：CSS 变量 + reset（按需引入时的公共依赖）
// - dist/es/components/<name>/index.css：单个组件样式
// - dist/es/components/<name>/style/index.mjs：样式引入入口（配合 DxuiResolver sideEffects）
//
// 组件可能依赖其他组件的样式（如 Popup 内部渲染 Overlay 与 Icon），
// 依赖组件的 CSS 需要在 style 入口中一并引入，否则按需引入时缺失样式。
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'sass-embedded'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const componentsDir = path.join(root, 'src/components')
const outEsDir = path.join(root, 'dist/es')

/** 组件样式依赖：key 为组件目录名，value 为其 style 入口需额外引入的组件（目录名），如 Popup 依赖 Overlay 与 Icon 的样式 */
const styleDeps = {
  button: ['icon'],
  cell: ['icon'],
  'cell-group': [],
  icon: [],
  overlay: [],
  popup: ['overlay', 'icon'],
}

const componentDirs = (await readdir(componentsDir, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

const base = compile(path.join(root, 'src/styles/index.scss'))
await writeFile(path.join(outEsDir, 'base.css'), base.css)

for (const dir of componentDirs) {
  const { css } = compile(path.join(componentsDir, dir, 'index.scss'))
  const outDir = path.join(outEsDir, 'components', dir)
  await mkdir(path.join(outDir, 'style'), { recursive: true })
  await writeFile(path.join(outDir, 'index.css'), css)

  // style 入口位于 components/<name>/style/ 下：base.css 在 es 根（../../..），
  // 依赖组件 css 在 components/<dep>/（../../），自身 css 在上级（../）
  const depImports = (styleDeps[dir] ?? []).map((dep) => `import '../../${dep}/index.css';\n`).join('')
  await writeFile(
    path.join(outDir, 'style', 'index.mjs'),
    `import '../../../base.css';\n${depImports}import '../index.css';\n`,
  )
}

console.log(`[dxui] built base.css + ${componentDirs.length} component styles`)
