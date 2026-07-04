import swc from 'unplugin-swc'
import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    exclude: [
      ...configDefaults.exclude,
      'dist/**',
      '**/*.e2e-spec.ts',
      '**/*.bdd-spec.ts',
    ],
  },
  plugins: [swc.vite({ module: { type: 'es6' } })],
})
