export function localDate() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' })
}

export async function getYear(year, today) {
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
  for (const [, id, label] of html.matchAll(
    /<tool-tip [^>]*for="(contribution-day-[^"]+)"[^>]*>(No|[\d,]+) contributions? on /g
  )) {
    counts.set(id, label === 'No' ? 0 : Number(label.replaceAll(',', '')))
  }
  const days = {}
  let total = 0
  let cells = 0
  for (const [, date, id, level] of html.matchAll(
    /data-date="([\d-]+)"[^>]* id="([^"]+)"[^>]*data-level="([0-4])"/g
  )) {
    if (!date.startsWith(String(year)) || date > today) continue
    const count = counts.get(id)
    if (!Number.isInteger(count)) throw new Error(`Dia incompleto: ${date}`)
    if (count) days[date] = [count, Number(level)]
    total += count
    cells++
  }
  const headline = html.match(
    /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contribution/
  )
  const end = year === Number(today.slice(0, 4)) ? today : `${year}-12-31`
  const expectedDays = (Date.parse(end) - Date.UTC(year, 0, 1)) / 86400000 + 1
  if (cells !== expectedDays || total !== Number(headline?.[1].replaceAll(',', ''))) {
    throw new Error(`Calendário incompleto para ${year}. Mantive a última cópia.`)
  }
  return { year, end, total, days: Object.fromEntries(Object.entries(days).sort()) }
}

export async function publicCommits() {
  const url = 'https://api.github.com/search/commits?q=author%3Ahtr-costa&per_page=1'
  const response = await fetch(url, {
    headers: { 'User-Agent': 'htr-costa-portfolio', Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(10000)
  })
  if (!response.ok) throw new Error(`GitHub: HTTP ${response.status}`)
  const { total_count, incomplete_results } = await response.json()
  if (incomplete_results !== false || !Number.isSafeInteger(total_count) || total_count < 0)
    throw new Error('Contagem incompleta')
  return total_count
}
