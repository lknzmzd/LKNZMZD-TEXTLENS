import { build as vite } from 'vite'
import { build as esbuild } from 'esbuild'
import { readFile, mkdir, writeFile, copyFile } from 'node:fs/promises'
import sharp from 'sharp'

await mkdir('public/icons', { recursive: true })
for (const size of [16, 32, 48, 128]) {
  await sharp('src/mark.svg', { density: 300 })
    .resize(size === 128 ? 96 : size)
    .extend({
      top: size === 128 ? 16 : 0,
      bottom: size === 128 ? 16 : 0,
      left: size === 128 ? 16 : 0,
      right: size === 128 ? 16 : 0,
      background: '#00000000',
    })
    .png()
    .toFile('public/icons/' + size + '.png')
}
await vite({
  build: { target: 'chrome116', assetsInlineLimit: 6000, rolldownOptions: { input: 'panel.html' } },
})
await esbuild({
  entryPoints: ['src/worker.ts', 'src/listener.ts'],
  outdir: 'dist',
  bundle: true,
  target: 'chrome116',
  format: 'iife',
  minify: true,
})
const notices = await readFile('NOTICES.txt', 'utf8')
await copyFile('NOTICES.txt', 'dist/NOTICES.txt')
const result = await esbuild({
  entryPoints: ['src/demo.tsx'],
  write: false,
  bundle: true,
  target: 'es2022',
  minify: true,
  format: 'iife',
  outfile: 'preview.js',
  loader: { '.woff2': 'dataurl', '.svg': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
})
const css = result.outputFiles.find((f) => f.path.endsWith('.css')).text
const js = result.outputFiles
  .find((f) => f.path.endsWith('.js'))
  .text.replace(/<\/script/gi, '<\\/script')
const page = (await readFile('demo.html', 'utf8'))
  .replace(/<script.*<\/script>/, () => '<script>' + js + '</script>')
  .replace('</head>', () => '<style>' + css + '</style></head>')
await mkdir('preview', { recursive: true })
await writeFile(
  'preview/TextLens-Demo.html',
  page.replace('</html>', () => '<!--\n' + notices.replaceAll('--', '- -') + '\n-->\n</html>'),
)
