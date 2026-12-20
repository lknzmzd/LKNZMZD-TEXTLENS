import { zipSync, unzipSync } from 'fflate'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import sharp from 'sharp'

const read = (name) => readFile('downloads/' + name)
async function collect(root) {
  const entries = {}
  for (const file of (await readdir(root, { recursive: true, withFileTypes: true })).filter((f) =>
    f.isFile(),
  )) {
    const path = (file.parentPath + '/' + file.name).replaceAll('\\', '/')
    entries[path.slice(root.length + 1)] = await readFile(path)
  }
  return entries
}
async function pack(name, entries) {
  const sorted = Object.fromEntries(
    Object.entries(entries).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
  )
  const data = zipSync(sorted, { level: 9, mtime: new Date(2020, 0, 1) })
  const contents = unzipSync(data)
  for (const [path, bytes] of Object.entries(sorted)) {
    if (!bytes.length || !bytes.equals(contents[path])) throw Error('Invalid release entry ' + path)
  }
  await writeFile('downloads/' + name, data)
}
const kit = await collect('store')
for (const [file, x, y] of [
  ['icon-128.png', 128, 128],
  ['promo-440x280.jpg', 440, 280],
  ['promo-1400x560.jpg', 1400, 560],
  ...['01-simplify', '02-review', '03-translate', '04-explain', '05-summary'].map((name) => [
    name + '.jpg',
    1280,
    800,
  ]),
]) {
  const { width, height } = await sharp(kit['assets/' + file]).metadata()
  if (width !== x || height !== y) throw Error('Bad store image ' + file)
}
const chrome = await read('TextLens-Chrome.zip')
if (!kit['assets/icon-128.png'].equals(unzipSync(chrome)['icons/128.png']))
  throw Error('Refresh the store icon')
const pages = await collect('site-dist')
for (const file of [
  'index.html',
  'demo/index.html',
  'guide/index.html',
  'support/index.html',
  'privacy/index.html',
  '_headers',
  '404.html',
]) {
  if (!pages[file]) throw Error('Missing website file ' + file)
}
if (!chrome.equals(pages['downloads/TextLens-Chrome.zip'])) throw Error('Website download is stale')
await pack('TextLens-Cloudflare.zip', pages)
await pack('TextLens-Store-Kit.zip', {
  ...kit,
  'TextLens-Chrome.zip': chrome,
  'PRIVACY.md': await readFile('PRIVACY.md'),
})
const names = [
  'TextLens-Chrome.zip',
  'TextLens-Demo.html',
  'TextLens-Cloudflare.zip',
  'TextLens-Store-Kit.zip',
]
const lines = await Promise.all(
  names.map(
    async (name) =>
      createHash('sha256')
        .update(await read(name))
        .digest('hex') +
      '  ' +
      name +
      '\n',
  ),
)
await writeFile('downloads/SHA256SUMS', lines.join(''))
console.log('Verified ' + names.join(', '))
