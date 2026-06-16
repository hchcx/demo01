import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  esbuild: false,
  resolve: {
    alias: {
      vue: 'vue/dist/vue.runtime.esm-browser.js',
    },
  },
  build: {
    minify: false,
  },
})
