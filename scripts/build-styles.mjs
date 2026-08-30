// 编译组件级样式与公共样式：
// - dist/es/base.css：CSS 变量 + reset（按需引入时的公共依赖）
// - dist/es/components/<name>/index.css：单个组件样式
// - dist/es/components/<name>/style/index.mjs：样式引入入口（配合 DxuiResolver sideEffects）
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'sass-embedded'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const componentsDir = path.join(root, 'src/components')
const outEsDir = path.join(root, 'dist/es')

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
  await writeFile(
    path.join(outDir, 'style', 'index.mjs'),
    "import '../../../base.css';\nimport '../index.css';\n",
  )
}

console.log(`[dxui] built base.css + ${componentDirs.length} component styles`)
