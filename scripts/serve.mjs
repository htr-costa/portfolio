import './build.mjs'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

const root = resolve('dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.mjs': 'text/javascript',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2'
}
const port = Number(process.env.PORT || 4173)
createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost')
    const page = { '/': '/index.html', '/en': '/en.html' }[pathname] || pathname
    const file = resolve(root, '.' + decodeURIComponent(page))
    if (!file.startsWith(root + sep) || !types[extname(file)]) throw new Error()
    const data = await readFile(file)
    response.writeHead(200, { 'Content-Type': types[extname(file)] })
    response.end(data)
  } catch {
    response.writeHead(404).end()
  }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`))
