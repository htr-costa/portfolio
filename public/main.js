;(() => {
  const root = document.documentElement
  const bar = document.querySelector('.masthead')
  const nav = document.querySelector('#nav')
  const menu = bar.querySelector('.menu')
  const reader = document.querySelector('.case')
  const viewer = document.querySelector('.lightbox')
  const zoom = viewer.querySelector('img')
  const cases = Array.from(document.querySelectorAll('[data-case]'))
  const sections = Array.from(nav.querySelectorAll('a'), (item) => document.querySelector(item.hash))
  const languages = document.querySelectorAll('[data-lang]')
  const inEnglish = () => root.lang === 'en'
  const toggleMenu = (open) => menu.setAttribute('aria-expanded', String(open))
  let returnFocus = null

  function highlightSection() {
    bar.classList.toggle('scrolled', scrollY > 30)
    const atEnd = window.innerHeight + scrollY >= document.body.offsetHeight - 4
    const active = atEnd
      ? sections.at(-1)
      : sections.findLast((el) => el.getBoundingClientRect().top <= 120)
    for (const item of nav.querySelectorAll('a')) {
      item.classList.toggle('current', item.hash === '#' + active?.id)
    }
  }
  window.addEventListener('scroll', highlightSection, { passive: true })
  highlightSection()
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.classList.add('entering')
        target.addEventListener('animationend', () => target.classList.remove('entering'), {
          once: true
        })
        reveal.unobserve(target)
      }
    },
    { rootMargin: '0px 0px 48px' }
  )
  document.querySelectorAll('.project, .prose, .toolbox>div').forEach((item) => reveal.observe(item))
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true'
    toggleMenu(open)
    if (open) nav.querySelector('a').focus({ preventScroll: true })
  })
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.menu,.languages')) toggleMenu(false)
  })
  document.addEventListener('focusin', (event) => {
    if (!bar.contains(event.target)) toggleMenu(false)
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false)
      menu.focus()
    }
  })

  // Each node carries the other locale. Swapping in place preserves focus and project state.
  function setLanguage(lang) {
    if (lang === root.lang) return
    const container = reader.open ? reader : document
    const top = reader.open ? reader.getBoundingClientRect().top : 0
    const anchor = Array.from(
      container.querySelectorAll('h1,h2,h3,h4,p,.gallery,.activity,footer')
    ).find((node) => node.getClientRects().length && node.getBoundingClientRect().bottom > top + 90)
    const before = anchor?.getBoundingClientRect().top
    root.lang = lang
    for (const node of document.querySelectorAll('[data-other]')) {
      const old = node.textContent
      node.textContent = node.dataset.other
      node.dataset.other = old
    }
    for (const key of ['aria-label', 'alt', 'href', 'content']) {
      const alternate = 'data-other-' + key
      for (const node of document.querySelectorAll('[' + alternate + ']')) {
        const old = node.getAttribute(key)
        node.setAttribute(key, node.getAttribute(alternate))
        node.setAttribute(alternate, old)
      }
    }
    languages.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang))
    )
    document.querySelector('.address [role=status]').textContent = ''
    document.dispatchEvent(new Event('languagechange'))
    if (anchor) {
      const delta = anchor.getBoundingClientRect().top - before
      if (reader.open) reader.scrollBy({ top: delta, behavior: 'instant' })
      else if (scrollY > 50) window.scrollBy({ top: delta, behavior: 'instant' })
    }
  }

  function localizedUrl(url, lang) {
    if (url.protocol === 'file:') url.searchParams.set('lang', lang)
    else url.pathname = lang === 'en' ? '/en' : '/'
    return url
  }
  function languageFromUrl() {
    if (location.protocol === 'file:') {
      const query = new URLSearchParams(location.search).get('lang')
      if (['pt-BR', 'en'].includes(query)) return query
    }
    return /\/en(?:\.html)?$/.test(location.pathname) ? 'en' : 'pt-BR'
  }
  languages.forEach((button) =>
    button.addEventListener('click', () => {
      const lang = button.dataset.lang
      setLanguage(lang)
      history.replaceState(history.state, '', localizedUrl(new URL(location.href), lang))
    })
  )

  function route() {
    const project = cases.find((item) => item.dataset.case === location.hash.slice(1))
    if (viewer.open) viewer.close()
    if (project) {
      cases.forEach((item) => {
        item.hidden = item !== project
      })
      reader.setAttribute('aria-labelledby', 'title-' + project.dataset.case)
      if (!reader.open) reader.showModal()
      reader.scrollTop = 0
      reader.querySelector('.close').focus({ preventScroll: true })
    } else if (reader.open) {
      reader.close()
      returnFocus?.focus({ preventScroll: true })
      returnFocus = null
    }
  }
  function closeCase() {
    const previous = history.state?.from || '#projetos'
    history.replaceState(null, '', location.pathname + location.search + previous)
    const cameFromIndex = Boolean(returnFocus)
    route()
    if (!cameFromIndex) document.querySelector('#projetos').scrollIntoView({ behavior: 'instant' })
  }
  document.querySelectorAll('a[data-project]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (!reader.open) {
        returnFocus = link
        history.pushState({ from: location.hash || '#inicio' }, '', link.hash)
      } else {
        history.replaceState(history.state, '', link.hash)
      }
      route()
    })
  })
  reader.querySelector('.close').addEventListener('click', closeCase)
  reader.addEventListener('cancel', (event) => {
    event.preventDefault()
    closeCase()
  })
  reader.addEventListener('click', (event) => {
    const box = reader.getBoundingClientRect()
    if (
      event.target === reader &&
      (event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom)
    )
      closeCase()
  })
  window.addEventListener('popstate', () => {
    setLanguage(languageFromUrl())
    route()
  })
  window.addEventListener('hashchange', route)
  setLanguage(languageFromUrl())
  route()

  for (const gallery of reader.querySelectorAll('.gallery')) {
    const frame = gallery.querySelector('img')
    const buttons = gallery.querySelectorAll('[data-image]')
    buttons.forEach((button) =>
      button.addEventListener('click', () => {
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)))
        frame.src = 'images/' + button.dataset.image + '.webp'
        frame.alt = inEnglish() ? button.dataset.en : button.dataset.pt
        frame.dataset.otherAlt = inEnglish() ? button.dataset.pt : button.dataset.en
        frame.classList.remove('switching')
        frame
          .decode()
          .then(() => frame.classList.add('switching'))
          .catch(() => {})
      })
    )
    gallery.querySelector('.enlarge').addEventListener('click', () => {
      zoom.src = frame.src
      zoom.alt = frame.alt
      zoom.classList.remove('zoomed')
      zoom.setAttribute('aria-pressed', 'false')
      viewer.showModal()
    })
  }
  function toggleZoom() {
    const expanded = zoom.classList.toggle('zoomed')
    viewer.querySelector('.lightbox-scroll').scrollTo(0, 0)
    zoom.setAttribute('aria-pressed', String(expanded))
  }
  zoom.tabIndex = 0
  zoom.setAttribute('role', 'button')
  zoom.addEventListener('click', toggleZoom)
  zoom.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleZoom()
    }
  })
  viewer.addEventListener('click', (event) => {
    if (event.target !== zoom) viewer.close()
  })

  const copy = document.querySelector('.copy')
  const result = document.querySelector('.address [role=status]')
  let timer
  copy.addEventListener('click', async () => {
    const email = document.querySelector('.address a')
    try {
      await navigator.clipboard.writeText(email.textContent)
      result.textContent = inEnglish() ? 'Copied!' : 'Copiado!'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(email)
      getSelection().removeAllRanges()
      getSelection().addRange(range)
      result.textContent = inEnglish() ? 'Select Copy' : 'Use a opção Copiar'
    }
    clearTimeout(timer)
    timer = setTimeout(() => {
      result.textContent = ''
    }, 3000)
  })

  const clock = document.querySelector('.place time')
  const formatter = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  })
  function updateClock() {
    clock.dateTime = new Date().toISOString()
    clock.textContent = formatter.format(new Date())
  }
  updateClock()
  setInterval(updateClock, 15000)
})()
