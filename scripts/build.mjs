import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { render } from '../src/render.mjs'
import { brandFile, favicon } from '../src/brand.mjs'

const origin = process.env.SITE_URL || process.env.CF_PAGES_URL
const site = origin ? new URL('/', origin).href : ''
const live = Boolean(process.env.CF_PAGES || process.env.ACTIVITY_API === '1')
const { commits } = JSON.parse(await readFile('src/commits.json', 'utf8'))
const activity = JSON.parse(await readFile('src/activity.json', 'utf8'))
await mkdir('dist', { recursive: true })
await cp('public', 'dist', { recursive: true })
await writeFile('dist/favicon.svg', favicon)
await writeFile('dist/htr.svg', brandFile())
await mkdir('dist/pdf', { recursive: true })
for (const file of ['pdf.min', 'pdf.worker.min', 'pdf.renderer.min']) {
  await cp(`node_modules/pdfjs-dist/build/${file}.mjs`, `dist/pdf/${file}.mjs`)
}
await cp('node_modules/pdfjs-dist/LICENSE', 'dist/pdf/LICENSE.txt')
for (const [lang, file] of [
  ['pt', 'index'],
  ['en', 'en']
]) {
  await writeFile(`dist/${file}.html`, render(lang, activity, site, live, commits))
}
console.log('Site pronto em dist/')
