import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { render } from '../src/render.mjs'

const origin = process.env.SITE_URL || process.env.CF_PAGES_URL
const site = origin ? new URL('/', origin).href : ''
const live = Boolean(process.env.CF_PAGES || process.env.ACTIVITY_API === '1')
const activity = JSON.parse(await readFile('src/activity.json', 'utf8'))
await mkdir('dist', { recursive: true })
await cp('public', 'dist', { recursive: true })
for (const [lang, file] of [
  ['pt', 'index'],
  ['en', 'en']
]) {
  await writeFile(`dist/${file}.html`, render(lang, activity, site, live))
}
console.log('Site pronto em dist/')
