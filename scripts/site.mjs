import { build } from 'esbuild'
import { mkdir, copyFile, writeFile, rm, readFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { render } from '../web/pages.mjs'
const folder = 'site-dist/'
const { version } = JSON.parse(await readFile('package.json', 'utf8'))
await rm(folder, { recursive: true, force: true })
for (const [path, html] of render(version)) {
  await mkdir(dirname(folder + path), { recursive: true })
  await writeFile(folder + path, path === 'index.html' ? lknzmzdPublicSeo(html) : html)
}
await writeFile(folder + 'robots.txt', "User-agent: *\nAllow: /\nSitemap: https://textlens.lknzmzd.com/sitemap.xml\n")
await writeFile(folder + 'sitemap.xml', "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n  <url><loc>https://textlens.lknzmzd.com/</loc></url>\n</urlset>\n")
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


// Public homepage metadata; never applied to demo, private, or workspace routes.
function lknzmzdPublicSeo(html) {
  const head = html.split(/<\/head>/i)[0];
  const tags = [["name","author","Ilkin Azimzade"],["name","description","Read, simplify, and edit selected text in a Chrome side panel. A LKNZMZD project by Ilkin Azimzade."],["property","og:type","website"],["property","og:site_name","LKNZMZD"],["property","og:title","LKNZMZD TextLens"],["property","og:description","Read, simplify, and edit selected text in a Chrome side panel. A LKNZMZD project by Ilkin Azimzade."],["property","og:url","https://textlens.lknzmzd.com/"],["name","twitter:card","summary"],["name","twitter:title","LKNZMZD TextLens"],["name","twitter:description","Read, simplify, and edit selected text in a Chrome side panel. A LKNZMZD project by Ilkin Azimzade."]];
  const additions = tags.filter(([key, name]) => !new RegExp('\\b' + key + '\\s*=\\s*["\\\']' + name + '["\\\']', 'i').test(head)).map(([key, name, value]) => '<meta ' + key + '="' + name + '" content="' + value + '">');
  if (!/\brel\s*=\s*["']canonical["']/i.test(head)) additions.push("<link rel=\"canonical\" href=\"https://textlens.lknzmzd.com/\">");
  return html.replace(/<\/head>/i, () => additions.join('\n') + '\n</head>');
}
