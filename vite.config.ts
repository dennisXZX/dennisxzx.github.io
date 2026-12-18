import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

import { pagePaths } from './src/content/sitemap.ts'

/**
 * GitHub Pages serves files, not routes: a visit straight to /desktop/about
 * is a 404 unless a file answers for that path. So once the bundle is written,
 * every page gets its own copy of index.html (the router then shows the right
 * page), and 404.html covers every other URL, which the router turns into the
 * site's own 404 page.
 */
function staticPages(paths: readonly string[]): Plugin {
  return {
    name: 'static-pages',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) return

      for (const path of [...paths, '/404.html']) {
        // "/tag/life/" is served from tag/life/index.html, "/desktop/about" from desktop/about.html
        const file = path.endsWith('/') ? `${path}index.html` : path.endsWith('.html') ? path : `${path}.html`
        if (file === '/index.html') continue

        const target = join(dir, file)
        mkdirSync(dirname(target), { recursive: true })
        copyFileSync(join(dir, 'index.html'), target)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticPages(pagePaths)],
})
