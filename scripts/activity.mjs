import { writeFile } from 'node:fs/promises'
import { getYear, localDate, publicCommits } from '../src/github.mjs'

const today = localDate()
const year = Number(today.slice(0, 4))
const data = await Promise.all([getYear(year, today), getYear(year - 1, today)])
await writeFile(new URL('../src/activity.json', import.meta.url), JSON.stringify(data, null, 2) + '\n')
console.table(data.map(({ year, total }) => ({ year, total })))
const commits = await publicCommits()
await writeFile(
  new URL('../src/commits.json', import.meta.url),
  JSON.stringify({ commits, updated: today }, null, 2) + '\n'
)
console.log(`${commits} commits públicos`)
