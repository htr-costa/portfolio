import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { render } from '../src/render.mjs'
import { projects } from '../src/projects.mjs'
import { getYear } from '../src/github.mjs'

const activity = JSON.parse(await readFile('src/activity.json', 'utf8'))

test('A soma dos dias confere com o total de cada ano', () => {
  for (const { year, days, total, end } of activity) {
    let sum = 0
    for (const [date, [count, level]] of Object.entries(days)) {
      assert.ok(date.startsWith(String(year)) && date <= end)
      assert.ok(level >= 1 && level <= 4 && count > 0)
      sum += count
    }
    assert.equal(sum, total)
  }
})

test('O calendário rejeita respostas parciais do GitHub', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('<html></html>'))
  await assert.rejects(getYear(2026, '2026-01-09'), /incompleto/)
})

for (const language of ['pt', 'en']) {
  test(`A versão ${language} traz todos os projetos e o currículo correspondente`, async () => {
    const html = render(language, activity, 'https://example.org/')
    assert.equal((html.match(/data-case="/g) || []).length, 4)
    for (const project of projects) {
      assert.ok(html.includes(`data-case="${project.id}"`))
      assert.ok(html.includes(`href="#${project.id}"`))
    }
    const file = language === 'pt' ? 'curriculo' : 'resume'
    assert.ok(html.includes(`class="resume" href="resumes/heitor-costa-grivicich-${file}.pdf"`))
    assert.ok(
      html.includes(`property="og:image" content="https://example.org/images/social-${language}.png"`)
    )
    assert.ok(!html.includes('tel:'))
    const assets = new Set(
      Array.from(html.matchAll(/(?:src|href)="((?:images|resumes|fonts)\/[^"]+)"/g), (m) => m[1])
    )
    assets.add(`images/social-${language}.png`)
    for (const asset of assets) assert.ok((await readFile('public/' + asset)).length)
  })
}
