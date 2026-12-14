import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

function standaloneHtml() {
  let root
  let outDir

  return {
    name: 'standalone-html',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      root = config.root
      outDir = resolve(root, config.build.outDir)
    },
    generateBundle(_options, bundle) {
      const page = bundle['dev.html']
      if (!page || page.type !== 'asset') {
        throw new Error('The dev.html page was not emitted by Vite.')
      }

      let html = String(page.source)
      const scriptTag = /<script\b[^>]*\bsrc="([^"]+\.js)"[^>]*>\s*<\/script>/
      const scriptMatch = html.match(scriptTag)
      const scriptFile = scriptMatch && scriptMatch[1].replace(/^\.\//, '')
      const script = scriptFile && bundle[scriptFile]
      if (!scriptMatch || !script || script.type !== 'chunk') {
        throw new Error('The JavaScript bundle could not be inlined into the standalone page.')
      }
      html = html.replace(scriptMatch[0], () => `<script type="module">\n${script.code}\n</script>`)

      const styleTag = /<link\b[^>]*\bhref="([^"]+\.css)"[^>]*>/
      const styleMatch = html.match(styleTag)
      if (styleMatch) {
        const styleFile = styleMatch[1].replace(/^\.\//, '')
        const style = bundle[styleFile]
        if (!style || style.type !== 'asset') {
          throw new Error('The stylesheet could not be inlined into the standalone page.')
        }
        html = html.replace(styleMatch[0], () => `<style>\n${String(style.source)}\n</style>`)
      }

      this.emitFile({ type: 'asset', fileName: 'index.html', source: html })
    },
    writeBundle() {
      const builtHtml = resolve(outDir, 'index.html')
      const rootHtml = resolve(root, 'index.html')
      const standalone = readFileSync(builtHtml, 'utf8')
      const favicon = readFileSync(resolve(root, 'public', 'favicon.svg'))
      const faviconUri = `data:image/svg+xml;base64,${favicon.toString('base64')}`
      writeFileSync(rootHtml, standalone.replace('./favicon.svg', faviconUri))
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), standaloneHtml()],
  build: {
    rollupOptions: {
      input: 'dev.html',
    },
  },
})
