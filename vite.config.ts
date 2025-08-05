import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import ViteRestart from 'vite-plugin-restart'
import copy from 'rollup-plugin-copy'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default ({ command }) => ({
  base: command === 'serve' ? '' : '/dist/',
  publicDir: 'src/public',
  build: {
    outDir: 'web/dist/',
    emptyOutDir: true,
    sourcemap: true,
    manifest: 'manifest.json',
    minify: 'esbuild',
    rollupOptions: {
      input: {
        index: './src/index.js',
      },
      output: {
        dir: 'web/dist/',
      }
    },
  },
  server: {
    fs: {
      strict: false
    },
    host: '0.0.0.0',
    origin: 'http://localhost:3000',
    port: 3000,
    strictPort: true,
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
    allowedHosts: true
  },
  plugins: [
    tailwindcss(),
    ViteRestart({
      reload: [
        'templates/**/*'
      ]
    }),
    copy({
      targets: [
        { 
          src: 'src/public/**/*', 
          dest: 'web/dist'
        }
      ]
    }),
    ViteImageOptimizer({})
  ]
})