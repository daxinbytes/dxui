import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const root = import.meta.dirname
const { version } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8')) as {
  version: string
}

// UMD 全量构建：单入口单文件，供 CDN / script 标签直接引入
export default defineConfig({
  define: {
    __DXUI_VERSION__: JSON.stringify(version),
  },
  plugins: [vue()],
  build: {
    outDir: 'dist/umd',
    emptyOutDir: true,
    minify: false,
    sourcemap: true,
    lib: {
      entry: resolve(root, 'src/index.ts'),
      name: 'DxUI',
      formats: ['umd'],
      fileName: () => 'dxui.umd.js',
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: { vue: 'Vue' },
        exports: 'named',
      },
    },
  },
})
