/* Local preview of site/ as a visitor from a chosen country would see it.
     node scripts/preview/us-preview.mjs                 US visitor on http://localhost:4400
     node scripts/preview/us-preview.mjs --country=IN    Indian visitor
     node scripts/preview/us-preview.mjs --port=5000 */
import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { opensUsPage } from './geo-rule.mjs'

const SITE = fileURLToPath(new URL('../../site', import.meta.url))
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json', '.csv': 'text/csv',
}

/** @param {string} name @param {string} fallback @returns {string} */
function option(name, fallback) {
  const found = process.argv.find((arg) => arg.startsWith(`--${name}=`))
  return found ? found.slice(name.length + 3) : fallback
}

/** @param {string} path decoded URL path @returns {string|null} file on disk, or null */
function findFile(path) {
  const base = join(SITE, normalize(path))
  if (!base.startsWith(SITE)) return null
  const candidate = existsSync(base) && statSync(base).isDirectory() ? join(base, 'index.html') : base
  return existsSync(candidate) ? candidate : null
}

/** Sends a file, honoring Range so videos play in Safari. @returns {void} */
function sendFile(request, response, file, status) {
  const size = statSync(file).size
  const headers = { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes' }
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? '')
  const start = range ? Number(range[1]) : 0
  const end = range && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
  if (start > end) { response.writeHead(416, { 'Content-Range': `bytes */${size}` }); response.end(); return }
  if (range) headers['Content-Range'] = `bytes ${start}-${end}/${size}`
  response.writeHead(range ? 206 : status, { ...headers, 'Content-Length': end - start + 1 })
  if (request.method === 'HEAD') { response.end(); return }
  createReadStream(file, { start, end }).on('error', (error) => { console.error(`read failed: ${file}`, error); response.destroy() }).pipe(response)
}

const port = Number(option('port', '4400'))
const country = option('country', 'US').toUpperCase()

createServer((request, response) => {
  const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`)
  if (opensUsPage({ method: request.method ?? 'GET', path: url.pathname, country, headers: request.headers, ownOrigin: url.origin })) {
    response.writeHead(302, { Location: `/usa/${url.search}`, 'Cache-Control': 'private, no-store' })
    response.end()
    return
  }
  let path
  try { path = decodeURIComponent(url.pathname) } catch { response.writeHead(400); response.end('Bad URL'); return }
  const file = findFile(path)
  if (file) sendFile(request, response, file, 200)
  else sendFile(request, response, join(SITE, '404.html'), 404)
}).listen(port, '127.0.0.1', () => console.log(`Visitor country ${country}: http://localhost:${port}/`))
