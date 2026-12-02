import { defineConfig } from 'vite'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

export default defineConfig({
  base: './',
  plugins: [{
    name: 'offline-planner',
    closeBundle() {
      for (const file of ['index.html','vue.js','vue-LICENSE.txt','planner.js','app.js','style.css','river.svg']) {
        copyFileSync(resolve(file), resolve('dist', file))
      }
    }
  }]
})
