import { getYear, localDate, publicCommits } from '../../src/github.mjs'

// Cache only complete calendars. The page already has a dated, offline copy.
export async function onRequestGet({ request, waitUntil }) {
  const today = localDate()
  const year = Number(today.slice(0, 4))
  const key = new Request(new URL('/api/activity?date=' + today, request.url))
  const cache = globalThis.caches?.default
  const hit = await cache?.match(key)
  if (hit) return hit
  try {
    const [commits, ...years] = await Promise.all([
      publicCommits().catch(() => null),
      getYear(year, today),
      getYear(year - 1, today)
    ])
    const response = Response.json(
      { commits, years },
      {
        headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=14400' }
      }
    )
    if (cache) waitUntil(cache.put(key, response.clone()))
    return response
  } catch {
    return new Response(null, { status: 503 })
  }
}
