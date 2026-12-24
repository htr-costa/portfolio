;(() => {
  const section = document.querySelector('.tech-deck')
  const stage = section.querySelector('.deck-stage')
  const cards = Array.from(stage.querySelectorAll('.tech-card'))
  const count = section.querySelector('.deck-count')
  const live = section.querySelector('.deck-live')
  const mod = (number) => ((number % cards.length) + cards.length) % cards.length
  let active = 1
  let drag
  let ignoreClick = false

  function position(index) {
    active = mod(index)
    const width = stage.clientWidth
    const size = cards[0].offsetWidth
    const narrow = width < 620
    const gap = Math.max(65, Math.min(130, (width - 2.6 * size) / 6))
    for (const [i, card] of cards.entries()) {
      const half = Math.floor(cards.length / 2)
      const offset = mod(i - active + half) - half
      const d = Math.abs(offset)
      const side = Math.sign(offset)
      const start = narrow ? (width + size) / 4 : Math.min(size * .95, (width + size) / 4)
      const x = d ? side * (start + (d - 1) * gap) : 0
      const scale = d ? 0.925 - Math.min(0.11, d * 0.018) : 1
      const shift = d < 2 ? 0 : side * (size - gap / scale) / 2
      card.style.setProperty('--peek', shift + 'px')
      card.classList.toggle('edge', d > 1 || (narrow && d === 1))
      card.classList.toggle('behind', d > 1)
      card.style.setProperty('--x', x + 'px')
      card.style.setProperty('--r', (d ? side * (d % 2 ? -3 : 3.6) : 0) + 'deg')
      card.style.setProperty('--y', (d ? 5 + (d % 3) * 5 : -4) + 'px')
      card.style.setProperty('--scale', String(scale))
      card.style.zIndex = String(cards.length - d)
      card.style.visibility = d > 5 ? 'hidden' : ''
      card.setAttribute('aria-pressed', String(!d))
    }
    count.textContent = String(active + 1).padStart(2, '0') + ' / ' + cards.length
    live.textContent = cards[active].textContent.trim()
  }

  stage.addEventListener('keydown', (event) => {
    const to = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: cards.length - 1 }[
      event.key
    ]
    if (to !== undefined) {
      event.preventDefault()
      position(to)
    }
  })
  section
    .querySelectorAll('[data-step]')
    .forEach((button) =>
      button.addEventListener('click', () => position(active + Number(button.dataset.step)))
    )
  stage.addEventListener('click', (event) => {
    const card = event.target.closest('.tech-card')
    if (card && !ignoreClick) position(Number(card.dataset.index))
  })
  stage.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return
    ignoreClick = false
    drag = { x: event.clientX, y: event.clientY, index: active }
  })
  stage.addEventListener('pointermove', (event) => {
    if (!drag || !event.isPrimary) return
    const dx = drag.x - event.clientX
    if (!ignoreClick && (Math.abs(dx) < 9 || Math.abs(event.clientY - drag.y) > Math.abs(dx))) return
    stage.setPointerCapture(event.pointerId)
    ignoreClick = true
    stage.classList.add('dragging')
    const distance = Math.max(70, Math.min(stage.clientWidth * 0.19, 130))
    const target = mod(drag.index + Math.round(dx / distance))
    if (target !== active) position(target)
  })
  function release() {
    drag = null
    stage.classList.remove('dragging')
  }
  for (const name of ['pointercancel', 'pointerup', 'lostpointercapture'])
    window.addEventListener(name, release)
  new ResizeObserver(() => position(active)).observe(stage)
  document.addEventListener('languagechange', () => position(active))
  position(active)
})()
