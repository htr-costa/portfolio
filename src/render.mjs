import { engineering } from './engineering.mjs'
import { mark, technologyDeck } from './technology.mjs'
import { icon } from './icons.mjs'
import { projects } from './projects.mjs'
import { job, navigation, profile, technologies } from './profile.mjs'

const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
const resume = ['curriculo', 'resume'].map((file) => `resumes/heitor-costa-grivicich-${file}.pdf`)
const titles = ['Heitor Costa Grivicich — Desenvolvedor', 'Heitor Costa Grivicich — Developer']
const descriptions = [
  'Sou desenvolvedor em Porto Alegre. Estagio na Brigada Militar do RS e estudo Engenharia de Software na PUCRS. Conheça meus projetos e meu trabalho.',
  'I’m a developer in Porto Alegre, Brazil. I intern at Brigada Militar and study Software Engineering at PUCRS. Explore my projects and experience.'
]

export function render(lang, activity, site, live = false, commits = null) {
  const en = Number(lang === 'en')
  const locale = en ? 'en' : 'pt-BR'
  const translate = (pt, english) => (en ? english : pt)
  const text = (pt, english) => {
    if (!english || pt === english) return escape(pt)
    return `<span data-other="${escape(translate(english, pt))}">${escape(translate(pt, english))}</span>`
  }
  const attr = (name, pt, english) =>
    `${name}="${escape(translate(pt, english))}" data-other-${name}="${escape(translate(english, pt))}"`
  const label = (...args) => attr('aria-label', ...args)
  const external = (url, content, style = '') =>
    `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer" class="${style}">${content}</a>`
  const logo = `<a href="#inicio" class="logo" ${label('Heitor Costa Grivicich · Início', 'Heitor Costa Grivicich · Home')}>Htr<span class="brand-stop">.</span></a>`
  const languages = `<div class="languages" role="group" ${label('Idioma', 'Language')}>
    <button type="button" data-lang="pt-BR" lang="pt-BR" aria-pressed="${!en}" aria-label="Português">PT</button>
    <span aria-hidden="true">/</span>
    <button type="button" data-lang="en" lang="en" aria-pressed="${!!en}" aria-label="English">EN</button>
  </div>`
  const resumeButton = `<button class="resume open-resume" type="button" aria-haspopup="dialog">${icon('page')}${text('Currículo', 'Résumé')}</button>`
  const download = `<a class="resume" ${attr('href', ...resume)} download>${icon('download')}${text('Baixar PDF', 'Download PDF')}</a>`
  const heading = (pt, english) =>
    `<h2>${text(pt, english)}<span class="period" aria-hidden="true"></span></h2>`
  const stack = (items, logos = true) =>
    `<ul class="stack">${items.map((item) => `<li>${logos ? mark(item) : ''}${Array.isArray(item) ? text(...item) : escape(item)}</li>`).join('')}</ul>`

  function projectLink(project) {
    const [first] = project.images
    const cover = project.gallery === 'phones' ? project.images.slice(0, 3) : [first]
    return `<article class="project">
      <div class="project-preview ${project.id}" aria-hidden="true">
        ${cover.map(([file]) => `<img src="images/${file}.webp" alt="" loading="lazy" decoding="async">`).join('')}
        ${project.id === 'streamers-best-friend' ? '<img class="vertical" src="images/resultado.webp" alt="" loading="lazy" decoding="async">' : ''}
      </div>
      <div class="project-info">
        <div class="eyebrow">${icon(project.icon)}${text(...project.kind)} <span class="date">${text(...project.period)}</span></div>
        <h3><a href="#${project.id}" data-project="${project.id}" aria-haspopup="dialog">${escape(project.name)}</a></h3>
        <p>${text(...project.intro)}</p>
        ${stack(project.stack)}
        <span class="read-more">${text('Ver projeto', 'View project')}${icon('plus')}</span>
      </div>
    </article>`
  }

  function techNotes(id) {
    const { title, steps } = engineering[id]
    return `<section class="technical"><h3>${text(...title)}</h3>
      <dl>${steps.map(([name, pt, en]) => `<div><dt>${mark(name.split(' + ')[0])}${name}</dt><dd>${text(pt, en)}</dd></div>`).join('')}</dl>
    </section>`
  }

  function frameData([file, pt, english, altPt, altEn]) {
    return `data-image="${file}" data-pt="${escape(altPt)}" data-en="${escape(altEn)}" data-caption="${escape(pt)}" data-caption-en="${escape(english)}"`
  }

  function still(image, caption = true) {
    const [file, pt, english, altPt, altEn] = image
    return `<button type="button" class="still" ${frameData(image)} aria-haspopup="dialog" ${label('Ampliar ' + pt, 'Enlarge ' + english)}>
      <img src="images/${file}.webp" loading="lazy" ${attr('alt', altPt, altEn)}>
      <span>${caption ? text(pt, english) : ''}${icon('expand')}</span>
    </button>`
  }

  function gallery({ images, gallery }) {
    if (gallery === 'phones') {
      return `<div class="gallery phones" role="group" ${label('Telas do aplicativo', 'App screens')}>
        ${images.map((image) => still(image)).join('')}
      </div>`
    }
    const [first] = images
    return `<div class="gallery">
      <button type="button" class="enlarge" aria-haspopup="dialog" ${label('Ampliar imagem', 'Enlarge image')} ${images.length === 1 ? frameData(first) : ''}>
        <img src="images/${first[0]}.webp" loading="lazy" ${attr('alt', first[3], first[4])}>
        <span>${icon('expand')}</span>
      </button>
      ${
        images.length > 1
          ? `<div class="frames" role="group" ${label('Telas do projeto', 'Project screenshots')}>
        ${images.map((image, index) => `<button type="button" ${frameData(image)} aria-pressed="${index === 0}">${text(image[1], image[2])}</button>`).join('')}
      </div>`
          : ''
      }
    </div>`
  }

  function details(project, index) {
    const next = projects[(index + 1) % projects.length]
    return `<article data-case="${project.id}" hidden>
      <header class="case-intro">
        <div class="eyebrow">${icon(project.icon)}${text(...project.kind)} <span class="muted">/</span> ${text(...project.period)}</div>
        <h2 id="title-${project.id}">${escape(project.name)}</h2>
        <div class="status">${text(...project.status)}</div>
        <p>${text(...project.intro)}</p>
        ${stack(project.stack)}
      </header>
      ${gallery(project)}
      <div class="narrative">
        ${project.sections.map(({ title, copy, figure }) => `<section><h3>${text(...title)}</h3>${copy.map((row) => `<p>${text(...row)}</p>`).join('')}${figure ? still(figure, false) : ''}</section>`).join('')}
        ${['amores-fati', 'taskee'].includes(project.id) ? `<details class="architecture"><summary>${text('Ver arquitetura', 'View architecture')}${icon('plus')}</summary>${techNotes(project.id)}</details>` : techNotes(project.id)}
        <div class="sources">
          ${project.links.map(([url, pt, english]) => external(url, text(pt, english))).join('')}
        </div>
        <a href="#${next.id}" class="next" data-project="${next.id}">
          <span class="eyebrow">${text('Próximo projeto', 'Next project')}</span>
          ${escape(next.name)} ${icon('plus')}
        </a>
      </div>
    </article>`
  }

  return `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title data-other="${titles[1 - en]}">${titles[en]}</title>
  <meta name="description" ${attr('content', ...descriptions)}>
  <meta name="theme-color" content="#ffffff">
  <meta property="og:type" content="website">
  <meta property="og:locale" ${attr('content', 'pt_BR', 'en_US')}>
  <meta property="og:title" ${attr('content', ...titles)}>
  <meta property="og:description" ${attr('content', ...descriptions)}>
  <meta property="og:image" ${attr('content', site + 'images/social-pt.png', site + 'images/social-en.png')}>
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" ${attr('content', ...titles)}>
  <meta name="twitter:card" content="summary_large_image">
  ${
    site
      ? `<link rel="canonical" ${attr('href', site, site + 'en')}>
  <link rel="alternate" hreflang="pt-BR" href="${site}">
  <link rel="alternate" hreflang="en" href="${site}en">
  <meta property="og:url" ${attr('content', site, site + 'en')}>`
      : ''
  }
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preload" href="fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="images/guaiba.webp" as="image">
  <link rel="stylesheet" href="style.css">
  <script defer src="main.js"></script>
  <script defer src="gallery.js"></script>
  <script defer src="activity.js"></script>
  <script defer src="motion.js"></script>
  <script defer src="guaiba.js"></script>
  <script defer src="deck.js"></script>
  <script defer src="resume.js"></script>
</head>
<body>
  <div class="opening" aria-hidden="true"><div class="wordmark"><span>H</span><span class="vowels">ei</span><span>t</span><span class="vowels">o</span><span>r</span><span class="brand-stop">.</span></div></div>
  <a class="skip" href="#principal">${text('Pular para o conteúdo', 'Skip to content')}</a>
  <header class="masthead">
    <div class="wrap topbar">
      ${logo}
      <nav id="nav" ${label('Navegação principal', 'Main navigation')}>
        ${navigation.map(([id, pt, english]) => `<a href="#${id}">${text(pt, english)}</a>`).join('')}
      </nav>
      <div class="actions">
        ${languages}${resumeButton}
        <button class="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu')}${icon('close')}</button>
      </div>
    </div>
  </header>
  <main id="principal">
    <section class="wrap hero" id="inicio" aria-labelledby="name">
      <div class="landscape" aria-hidden="true">
        <img src="images/guaiba.webp" width="1536" height="1024" alt="" fetchpriority="high">
        <canvas></canvas>
      </div>
      <div class="intro">
        <div class="role">${icon('code')}${text('Desenvolvedor', 'Software developer')}</div>
        <h1 id="name">Heitor Costa<br>Grivicich<span class="brand-stop" aria-hidden="true">.</span></h1>
        <p>${text('Estagio em TI na', 'I’m an IT intern at')} <strong>${text('Brigada Militar do RS', 'Brigada Militar')}</strong> ${text('e estudo Engenharia de Software na', 'and a Software Engineering student at')} <strong>PUCRS</strong>.</p>
        <div class="hero-links">
          <a class="primary" href="#projetos">${icon('folder')}${text('Ver projetos', 'View projects')}</a>
          <div class="socials">
            ${external(profile.github, icon('github') + '<span class="sr-only">GitHub</span>')}
            ${external(profile.linkedin, icon('linkedin') + '<span class="sr-only">LinkedIn</span>')}
            <a href="mailto:${profile.email}" aria-label="E-mail">${icon('mail')}</a>
          </div>
        </div>
      </div>
      <div class="place">${icon('pin')}<span>${text('Porto Alegre, RS, Brasil', 'Porto Alegre, RS, Brazil')}</span><span aria-hidden="true">·</span><time></time></div>
    </section>
    <section class="wrap activity" aria-labelledby="github-title">
      <div class="activity-head">
        <h2 id="github-title">${icon('github')}${external(profile.github, text('Atividade no GitHub', 'GitHub activity'))}</h2>
        <a class="commit-total" href="https://github.com/search?q=author%3Ahtr-costa&amp;type=commits" target="_blank" rel="noopener noreferrer" ${commits === null ? 'hidden' : ''}>${icon('commit')}<strong>${commits ?? ''}</strong>${text('commits públicos no total', 'all-time public commits')}</a>
        <div class="year-picker">
          <select ${label('Ano de contribuições', 'Contribution year')}>${activity.map(({ year }) => `<option>${year}</option>`).join('')}</select>${icon('down')}
        </div>
      </div>
      <div class="activity-body">
        <div class="plot">
          <div class="months" aria-hidden="true"></div>
          <div class="days" role="group" aria-describedby="calendar-help" ${label('Contribuições por dia', 'Daily contributions')}></div>
        </div>
        <div class="tip" hidden></div>
        <div class="activity-foot">
          <span class="total" aria-live="polite"></span>
          <div class="legend">${text('Menos', 'Less')}<i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>${text('Mais', 'More')}</div>
        </div>
      </div>
      <p class="sr-only" id="calendar-help">${text('Use as setas para explorar os dias. Home e End vão ao início e ao fim do período.', 'Use the arrow keys to explore dates. Home and End jump to the first and last day.')}</p>
      <script type="application/json" id="contributions"${live ? ' data-live' : ''}>${JSON.stringify(activity)}</script>
    </section>
    <section class="wrap block projects" id="projetos">
      ${heading('Projetos', 'Projects')}
      <div class="works">${projects.map(projectLink).join('')}</div>
    </section>
    <section class="wrap block split" id="experiencia">
      ${heading('Experiência', 'Experience')}
      <div class="prose">
        <div class="eyebrow">${text('Dez. de 2026 – atual', 'Dec 2026 – present')}</div>
        <h3>${text('Estagiário de TI', 'IT intern')}</h3>
        <div class="org">Brigada Militar do Rio Grande do Sul</div>
        <p class="sub">${text('Setor de convênios do Comando Geral', 'Grant Management Division · General Command, Rio Grande do Sul State Military Police')}</p>
        ${job.map((row) => `<p>${text(...row)}</p>`).join('')}
        ${stack(['PHP', 'JavaScript', 'HTML', 'CSS', ['Sem framework', 'No framework']], false)}
      </div>
    </section>
    <section class="wrap block split" id="formacao">
      ${heading('Formação', 'Education')}
      <div class="prose">
        <div class="eyebrow">${text('Fev. de 2024 – jun. de 2028 · Em andamento', 'Feb 2024 – Jun 2028 · In progress')}</div>
        <h3>${text('Engenharia de Software', 'Software Engineering')}</h3>
        <div class="org">${text('Bacharelado · PUCRS', 'Bachelor’s degree · PUCRS')}</div>
        <p>${text('Na AGES, a agência experimental de Engenharia de Software da PUCRS, trabalho com alunos de vários semestres. Foi lá que desenvolvemos o', 'At AGES, the experimental software engineering agency at PUCRS, I work with students at different stages of the degree. That’s where we built')} <a href="#amores-fati" data-project="amores-fati">Amores Fati</a> ${text('e o', 'and')} <a href="#taskee" data-project="taskee">Taskee</a>.</p>
        <div class="course">
          <h4>${text('Full Stack Web com Node, JavaScript e TypeScript', 'Full Stack Web Development with Node, JavaScript and TypeScript')}</h4>
          <span>Udemy</span>
        </div>
        <div class="course languages-spoken">
          <h4>${text('Idiomas', 'Languages')}</h4>
          <span>${text('Português nativo e inglês avançado para leitura técnica.', 'Native Portuguese and advanced English for technical reading.')}</span>
        </div>
      </div>
    </section>
    <section class="wrap block tech" id="tecnologias">
      ${heading('Tecnologias', 'Tech stack')}
      ${technologyDeck(text, label, icon)}
      <details class="all-tools">
        <summary>${text('Todas as tecnologias e práticas', 'All technologies and practices')}${icon('plus')}</summary>
        <div class="toolbox">
        ${technologies.map(([title, items]) => `<div><h3>${text(...title)}</h3>${stack(items)}</div>`).join('')}
      </div>
      </details>
    </section>
  </main>
  <footer id="contato">
    <div class="wrap">
      <div class="eyebrow">${icon('terminal')}${text('Contato', 'Contact')}</div>
      <div class="address"><a href="mailto:${profile.email}">${profile.email}</a><button class="copy" ${label('Copiar e-mail', 'Copy email address')}>${icon('copy')}</button><span role="status"></span></div>
      <div class="footer-links">
        ${external(profile.github, icon('github') + 'GitHub')}${external(profile.linkedin, icon('linkedin') + 'LinkedIn')}${resumeButton}
      </div>
      <div class="footbar">${logo}<a href="#inicio">${text('Voltar ao início', 'Back to top')}</a></div>
    </div>
  </footer>
  <dialog class="cv" aria-labelledby="cv-title">
    <div class="dialog-head">
      <h2 class="case-label" id="cv-title">${icon('page')}${text('Currículo', 'Résumé')}</h2>
      ${languages}${download}
      <button class="close" ${label('Fechar currículo', 'Close résumé')}>${icon('close')}</button>
    </div>
    <div class="pdf-viewport" tabindex="0" role="region" ${label('Leitura do currículo', 'Résumé preview')}>
      <div class="paper" role="img" ${label('Currículo de Heitor Costa Grivicich', 'Heitor Costa Grivicich’s résumé')}></div>
      <div class="pdf-text sr-only"></div>
    </div>
    <div class="zoom-tools">
      <button data-zoom="-1" ${label('Diminuir zoom', 'Zoom out')}>−</button>
      <button data-zoom="0" ${label('Ajustar à largura', 'Fit to width')}>100%</button>
      <button data-zoom="1" ${label('Aumentar zoom', 'Zoom in')}>+</button>
    </div>
  </dialog>
  <dialog class="case">
    <div class="dialog-head">
      <span class="case-label">${icon('folder')} ${text('Projetos', 'Projects')}</span>
      ${languages}
      <button class="close" ${label('Fechar projeto', 'Close project')}>${icon('close')}</button>
    </div>
    ${projects.map(details).join('')}
  </dialog>
  <dialog class="lightbox" ${label('Imagem ampliada', 'Enlarged image')}>
    <button class="close" ${label('Fechar imagem', 'Close image')}>${icon('close')}</button>
    <div class="lightbox-scroll"><img alt=""></div>
    <div class="viewer-nav">
      <button type="button" data-step="-1" ${label('Imagem anterior', 'Previous image')}>${icon('down')}</button>
      <span aria-live="polite" aria-atomic="true"></span>
      <button type="button" data-step="1" ${label('Próxima imagem', 'Next image')}>${icon('down')}</button>
    </div>
  </dialog>
</body>
</html>`
}
