import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const root = import.meta.dirname
const { version } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8')) as {
  version: string
}

// ESM 构建保留目录结构，保证 tree-shaking 与按需引入
export default defineConfig({
  define: {
    __DXUI_VERSION__: JSON.stringify(version),
  },
  plugins: [
    vue(),
    dts({
      tsconfigPath: './tsconfig.build.json',
      outDir: 'dist/es',
      include: ['src'],
      cleanVueFileName: true,
    }),
  ],
  build: {
    outDir: 'dist/es',
    emptyOutDir: true,
    minify: false,
    sourcemap: true,
    lib: {
      // 双入口：组件库主入口 + 按需引入 Resolver
      entry: [resolve(root, 'src/index.ts'), resolve(root, 'src/resolvers/index.ts')],
      formats: ['es'],
      cssFileName: 'index',
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
        exports: 'named',
      },
    },
  },
})
