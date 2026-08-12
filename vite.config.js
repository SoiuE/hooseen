import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // 独立域名部署，base固定为根路径 /
  base: '/',
  server: {
    port: 3000,
    host: '0.0.0.0'
  }
})
