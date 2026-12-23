// Standalone editorial preview. No dependencies or network required.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
const base = dirname(fileURLToPath(import.meta.url))
const read = (path) => readFileSync(join(base, path), 'utf8')
const embed = (path, mime) => 'data:' + mime + ';base64,' + readFileSync(join(base, path)).toString('base64')
const cover = embed('cover.webp', 'image/webp')
const font = embed('rs-news.woff2', 'font/woff2')
let html = read('index.html')
  .replace(/<script[^>]+telegram\.org[^>]*><\/script>/g, '')
  .replace(/<link[^>]+rel="preload"[^>]*>/g, '')
  .replace(
    /<link[^>]+rel="stylesheet"[^>]+href="([^"?]+)(?:\?v=[a-z0-9-]+)?"[^>]*>/g,
    (_, src) => '<style>' + read(src) + '</style>',
  )
  .replace(
    /<script[^>]+src="([a-z]+\.js)(?:\?v=[a-z0-9-]+)?"[^>]*><\/script>/g,
    (_, src) => '<script>' + read(src).replace(/<\/script/gi, '<\\/script') + '</script>',
  )
  .replaceAll('cover.webp', cover)
  .replaceAll('rs-news.woff2', font)
  .replaceAll('icon.svg', embed('icon.svg', 'image/svg+xml'))
for (const name of ['lit.webp', 'dark.webp', 'stage.webp', 'props.webp']) {
  html = html.replaceAll(name, embed(name, 'image/webp'))
}
for (const n of [25, 26, 27]) {
  const file = 'day' + n + '.png'
  html = html.replaceAll(file, embed(file, 'image/png'))
}
if (/<(?:script|link)[^>]+(?:src|href)="(?!data:)/i.test(html)) throw new Error('Missing local asset')
writeFileSync(join(base, 'playtest.html'), html)
