import { build } from 'esbuild'
import { mkdir, copyFile, writeFile, rm, readFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { render } from '../web/pages.mjs'
const folder = 'site-dist/'
const { version } = JSON.parse(await readFile('package.json', 'utf8'))
await rm(folder, { recursive: true, force: true })
for (const [path, html] of render(version)) {
  await mkdir(dirname(folder + path), { recursive: true })
  await writeFile(folder + path, html)
}
for (const name of ['alpine.webp', 'nav.js', 'style.css', '_headers'])
  await copyFile('web/' + name, folder + name)
await copyFile('src/mark.svg', folder + 'icon.svg')
await copyFile(
  'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  folder + 'inter.woff2',
)
await copyFile('NOTICES.txt', folder + 'NOTICES.txt')
await mkdir(folder + 'downloads')
for (const name of ['TextLens-Chrome.zip', 'TextLens-Demo.html', 'SHA256SUMS'])
  await copyFile('downloads/' + name, folder + 'downloads/' + name)
await build({
  entryPoints: { try: 'web/try.tsx', 'demo/reader': 'src/demo.tsx' },
  minify: true,
  bundle: true,
  target: 'es2022',
  format: 'iife',
  outdir: folder,
  loader: { '.woff2': 'file', '.svg': 'dataurl' },
  assetNames: 'fonts/[name]-[hash]',
  define: { 'process.env.NODE_ENV': '"production"', __HOSTED__: 'true' },
})
const demo = (await readFile('demo.html', 'utf8'))
  .replace(
    '<title>LKNZMZD TextLens</title>',
    '<title>Live demo | TextLens</title><link rel="icon" href="/icon.svg"><link rel="stylesheet" href="/demo/reader.css">',
  )
  .replace(/<script.*<\/script>/, '<script src="/demo/reader.js"></script>')
await writeFile(folder + 'demo/index.html', demo)
console.log('Built the Cloudflare Pages site in ' + folder)
