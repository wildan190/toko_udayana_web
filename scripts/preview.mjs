// Server statis sederhana (tanpa dependensi) untuk pratinjau hasil `pnpm generate`.
// Jalankan: pnpm preview  →  http://localhost:4173
import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve('.output/public')
const port = Number(process.env.PORT || 4173)
const host = process.env.HOST || '127.0.0.1'

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2'
}

function resolveFile(urlPath) {
  const safePath = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '')
  const candidate = join(root, safePath)

  if (existsSync(candidate) && statSync(candidate).isFile()) {
    return candidate
  }

  const withIndex = join(candidate, 'index.html')
  if (existsSync(withIndex) && statSync(withIndex).isFile()) {
    return withIndex
  }

  return null
}

if (!existsSync(root)) {
  console.error('Folder .output/public belum ada. Jalankan "pnpm generate" terlebih dahulu.')
  process.exit(1)
}

createServer((req, res) => {
  const file = resolveFile(req.url || '/')
  const target = file ?? join(root, '404.html')

  res.statusCode = file ? 200 : 404
  res.setHeader('Content-Type', mimeTypes[extname(target)] || 'application/octet-stream')
  createReadStream(target).pipe(res)
}).listen(port, host, () => {
  console.log(`Pratinjau statis: http://${host}:${port}`)
})
