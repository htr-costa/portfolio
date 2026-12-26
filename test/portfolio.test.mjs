import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { render } from '../src/render.mjs'
import { projects } from '../src/projects.mjs'
import { getYear, publicCommits } from '../src/github.mjs'
import { engineering } from '../src/engineering.mjs'
import { marks } from '../src/technology.mjs'
import { brandFile, introduction, monogram } from '../src/brand.mjs'

const activity = JSON.parse(await readFile('src/activity.json', 'utf8'))
const { commits } = JSON.parse(await readFile('src/commits.json', 'utf8'))

test('A abertura transforma o nome nos mesmos contornos da marca em SVG', () => {
  const paths = [...introduction.matchAll(/ d="([^"]+)" data-shape="([^"]+)" data-join="([^"]+)"/g)]
  const commands = (path) => path.replace(/-?\d+(?:\.\d+)?/g, '#')
  assert.equal(paths.length, 3)
  for (const [, from, to, join] of paths) {
    assert.equal(commands(from), commands(join))
    assert.equal(commands(from), commands(to))
    assert.ok(brandFile().includes(to) && monogram.includes(to))
  }
  for (const lang of ['pt', 'en']) {
    const html = render(lang, activity, '', false, commits)
    assert.equal(html.split(monogram).length - 1, 2)
    assert.ok(html.includes(introduction))
  }
})

test('O total de commits ignora a seleção de ano e rejeita buscas incompletas', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ total_count: commits, incomplete_results: false })
  )
  assert.equal(await publicCommits(), commits)
  const url = new URL(mock.mock.calls[0].arguments[0])
  assert.equal(url.searchParams.get('q'), 'author:htr-costa')
  mock.mock.mockImplementation(async () => Response.json({ total_count: 1, incomplete_results: true }))
  await assert.rejects(publicCommits(), /incompleta/)
})

test('Todos os cartões têm ícones locais e cada projeto tem notas técnicas', async () => {
  for (const name of new Set(Object.values(marks))) {
    assert.match(await readFile('public/marks/' + name + '.svg', 'utf8'), /^<svg/)
  }
  for (const project of projects) assert.ok(engineering[project.id].steps.length)
})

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

test('Os projetos da AGES mantêm as galerias e só apontam para a wiki e o repositório', async () => {
  const html = render('pt', activity, '', false, commits)
  for (const [id, count] of [
    ['amores-fati', 4],
    ['taskee', 5]
  ]) {
    const article = html.split(`data-case="${id}"`)[1].split('</article>')[0]
    const files = Array.from(article.matchAll(/data-image="([^"]+)"/g), (match) => match[1])
    assert.equal(new Set(files).size, count)
    for (const file of files) assert.ok((await readFile(`public/images/${file}.webp`)).length)
    const urls = Array.from(article.matchAll(/href="(https:[^"]+)"/g), (match) => match[1])
    assert.equal(urls.length, 2)
    assert.match(urls[0], /wikis\/home$/)
    assert.equal(
      urls[1],
      id === 'taskee' ? 'https://tools.ages.pucrs.br/taskee' : 'https://github.com/amores-fati'
    )
    assert.match(article, /<section class="technical">/)
    assert.doesNotMatch(article, /<details/)
  }
  assert.match(html, /modelagem do banco de dados/)
  assert.match(html, /arquitetura hexagonal/)
  assert.match(html, /Plus Jakarta Sans/)
})

test('A trajetória mantém os marcos em ordem e resume as tecnologias de cada projeto', () => {
  for (const language of ['pt', 'en']) {
    const html = render(language, activity, '', false, commits)
    const section = html.split('id="trajetoria">')[1].split('</section>')[0]
    assert.match(
      section,
      /id="experiencia".*data-project="amores-fati".*data-project="taskee".*id="formacao"/s
    )
    assert.doesNotMatch(section, /Udemy|sem framework|no framework/i)
    for (const branch of section.split('<li class="branch">').slice(1)) {
      const id = branch.match(/data-project="([^"]+)"/)[1]
      const project = projects.find((item) => item.id === id)
      const labels = Array.from(
        branch.split('</ul>')[0].matchAll(/<img class="mark"[^>]+>([^<]+)/g),
        (match) => match[1]
      )
      assert.ok(labels.length > 0 && labels.length < project.stack.length)
      assert.ok(labels.every((name) => project.stack.includes(name)))
    }
  }
})

test('O calendário rejeita respostas parciais do GitHub', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('<html></html>'))
  await assert.rejects(getYear(2026, '2026-01-09'), /incompleto/)
})

for (const language of ['pt', 'en']) {
  test(`A versão ${language} traz todos os projetos e o currículo correspondente`, async () => {
    const html = render(language, activity, 'https://example.org/', false, commits)
    assert.ok(html.includes('<strong>' + commits + '</strong>'))
    assert.ok(html.includes('<dialog class="cv"'))
    assert.equal((html.match(/data-case="/g) || []).length, projects.length)
    for (const project of projects) {
      assert.ok(html.includes(`data-case="${project.id}"`))
      assert.ok(html.includes(`href="#${project.id}"`))
      for (const [url] of project.links) assert.ok(html.includes(`href="${url}"`))
      if (project.video) assert.ok(html.includes(`preload="none" src="images/${project.video}"`))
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
