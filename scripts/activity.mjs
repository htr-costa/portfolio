import { writeFile } from 'node:fs/promises'

const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' })
const currentYear = Number(today.slice(0, 4))

// Keep a dated snapshot. The site never needs a client-side token or a third-party widget.
async function getYear(year) {
  const url = new URL('https://github.com/users/htr-costa/contributions')
  url.searchParams.set('from', `${year}-01-01`)
  url.searchParams.set('to', `${year}-12-31`)
  const response = await fetch(url, {
    headers: { 'Accept-Language': 'en-US' },
    signal: AbortSignal.timeout(12000)
  })
  if (!response.ok) throw new Error(`GitHub: HTTP ${response.status}`)
  const html = await response.text()
  const counts = new Map()
  for (const [, id, label] of html.matchAll(/<tool-tip [^>]*for="(contribution-day-[^"]+)"[^>]*>(No|[\d,]+) contributions? on /g)) {
    counts.set(id, label === 'No' ? 0 : Number(label.replaceAll(',', '')))
  }
  const days = {}
  let total = 0
  let cells = 0
  for (const [, date, id, level] of html.matchAll(/data-date="([\d-]+)"[^>]* id="([^"]+)"[^>]*data-level="([0-4])"/g)) {
    if (!date.startsWith(String(year)) || date > today) continue
    const count = counts.get(id)
    if (!Number.isInteger(count)) throw new Error(`Dia incompleto: ${date}`)
    if (count) days[date] = [count, Number(level)]
    total += count
    cells++
  }
  const headline = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contribution/)
  const end = year === currentYear ? today : `${year}-12-31`
  const expectedDays = (Date.parse(end) - Date.UTC(year, 0, 1)) / 86400000 + 1
  if (cells !== expectedDays || total !== Number(headline?.[1].replaceAll(',', ''))) {
    throw new Error(`Calendário incompleto para ${year}. Mantive a última cópia.`)
  }
  console.log(`${year} · ${total} contribuições`)
  return { year, end, total, days: Object.fromEntries(Object.entries(days).sort()) }
}

const activity = []
for (const year of [currentYear, currentYear - 1]) activity.push(await getYear(year))
await writeFile(new URL('../src/activity.json', import.meta.url), JSON.stringify(activity, null, 2) + '\n')
