import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { createTranslateMiddleware } from './server/translate.js'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'market-translate-api',
      configureServer(server) {
        server.middlewares.use(createTranslateMiddleware())
      },
      configurePreviewServer(server) {
        server.middlewares.use(createTranslateMiddleware())
      },
    },
  ],
})
