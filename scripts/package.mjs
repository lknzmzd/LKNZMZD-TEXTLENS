import { zipSync, unzipSync } from 'fflate'
import { readFile, readdir, writeFile, mkdir, copyFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { sep } from 'node:path'
const files = {}
const version = JSON.parse(await readFile('package.json', 'utf8')).version
const manifest = JSON.parse(await readFile('dist/manifest.json', 'utf8'))
if (version !== manifest.version) throw Error('Manifest version differs from package.json')
for (const entry of (await readdir('dist', { recursive: true, withFileTypes: true })).sort((a, b) =>
  a.name.localeCompare(b.name),
)) {
  if (!entry.isFile()) continue
  const name = (entry.parentPath + '/' + entry.name)
    .split(sep)
    .join('/')
    .replace(/^dist\//, '')
  if (
    !/^(?:assets\/[-\w.]+|icons\/\d+\.png|worker\.js|listener\.js|panel\.html|NOTICES\.txt|manifest\.json)$/.test(
      name,
    )
  )
    throw Error('Unexpected packaged file ' + name)
  files[name] = await readFile('dist/' + name)
}
const archive = zipSync(files, { level: 9, mtime: new Date(2020, 0, 1) })
const extracted = unzipSync(archive)
for (const name of [
  'manifest.json',
  'worker.js',
  'listener.js',
  'panel.html',
  ...Object.values(manifest.icons),
  ...Object.keys(files),
]) {
  if (!files[name]?.length || !files[name].equals(extracted[name]))
    throw Error('Failed to validate ' + name)
}
await mkdir('downloads', { recursive: true })
const zip = 'TextLens-Chrome.zip',
  demo = 'TextLens-Demo.html'
await writeFile('downloads/' + zip, archive)
await copyFile('preview/' + demo, 'downloads/' + demo)
const digest = async (name) =>
  createHash('sha256')
    .update(await readFile('downloads/' + name))
    .digest('hex') +
  '  ' +
  name +
  '\n'
await writeFile('downloads/SHA256SUMS', (await digest(zip)) + (await digest(demo)))
console.log('Packaged and checked TextLens ' + version + ' in downloads/')
