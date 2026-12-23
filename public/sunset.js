;(() => {
  const hero = document.querySelector('.hero')
  const canvas = hero.querySelector('canvas')
  const control = hero.querySelector('.motion')
  const context = canvas.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const width = (canvas.width = 960)
  const height = (canvas.height = 410)
  let paused = reduced.matches
  let inView = true
  let frame,
    last = 0,
    time = 0,
    nextStar = 3.5
  let shootingStars = []
  let ripples = []

  const stars = [
    [453, 84],
    [559, 100],
    [724, 89],
    [786, 71],
    [604, 115],
    [790, 31],
    [325, 72],
    [854, 61],
    [525, 59],
    [117, 56],
    [390, 164],
    [345, 244],
    [735, 51],
    [243, 74],
    [913, 49],
    [646, 109],
    [694, 67]
  ]
  const reflections = Array.from({ length: 84 }, () => {
    const y = 292 + Math.random() * 83
    const across =
      Math.random() < 0.62 ? 635 + (Math.random() - 0.5) * (y - 226) : 435 + Math.random() * 464
    return [across, y, Math.random() * 8, 1 + Math.random() * 1.8]
  })

  function pixel(x, y, w, h, alpha, color = '#ffdc9f') {
    context.fillStyle = color
    context.globalAlpha = Math.max(0, Math.min(1, alpha))
    context.fillRect(Math.round(x), Math.round(y), Math.ceil(w), h)
  }
  function sparkle(x, y, value) {
    pixel(x, y, 1, 1, value, '#fff8df')
    if (value > 0.65) {
      pixel(x - 2, y, 5, 1, (value - 0.65) * 1.75)
      pixel(x, y - 2, 1, 5, (value - 0.65) * 1.75)
    }
  }
  function draw(now) {
    frame = requestAnimationFrame(draw)
    if (now - last < 1000 / 30) return
    time += Math.min(60, now - last) / 1000
    last = now
    context.clearRect(0, 0, width, height)
    stars.forEach(([x, y], i) =>
      sparkle(x, y, 0.4 + 0.6 * Math.sin(time * (1 + (i % 3) * 0.45) + i * 6.9))
    )
    for (const [x, y, phase, speed] of reflections) {
      const light = Math.sin(phase + time * speed)
      if (light > 0.3)
        pixel(x + Math.cos(time + phase) * 3, y, light * speed * 3.5, 1, (light - 0.3) * 0.56)
    }
    if (time > nextStar) {
      shootingStars.push([time, 600 + Math.random() * 250, 34 + Math.random() * 30])
      nextStar = time + 9 + Math.random() * 6
    }
    shootingStars = shootingStars.filter(([born, x, y]) => {
      const age = time - born
      if (age > 1.25) return false
      for (let i = 0; i < 44; i++) {
        const alpha = Math.sin((age / 1.25) * Math.PI) * (1 - i / 44)
        pixel(x - age * 115 + i, y + age * 51 - i * 0.44, 1, 1, alpha, '#ffe5c5')
      }
      sparkle(x - age * 115, y + age * 51, Math.sin(age * 2.51))
      return true
    })
    ripples = ripples.filter(([born, x, y]) => {
      const age = time - born
      if (age > 1.3) return false
      for (let i = 0; i < 46; i++) {
        const radius = Math.sqrt(age) * 28
        pixel(x + Math.sin(i) * radius, y + (Math.cos(i) * radius) / 4, 3, 1, 0.7 - age * 0.54)
      }
      return true
    })
  }
  hero.addEventListener('pointerdown', (event) => {
    if (paused || event.target.closest('a,button,.intro')) return
    const bounds = canvas.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) * width) / bounds.width
    const y = ((event.clientY - bounds.top) * height) / bounds.height
    if (y > 285 && y < 380 && ripples.length < 5) ripples.push([time, x, y])
    if (y < 200 && shootingStars.length < 3) shootingStars.push([time, x + 47, y - 21])
  })
  function sync() {
    cancelAnimationFrame(frame)
    const en = document.documentElement.lang === 'en'
    const label = paused
      ? en
        ? 'Play animations'
        : 'Ativar animações'
      : en
        ? 'Pause animations'
        : 'Pausar animações'
    control.setAttribute('aria-label', label)
    control.setAttribute('aria-pressed', String(paused))
    control.title = label
    document.documentElement.classList.toggle('paused', paused)
    if (!paused && inView && !document.hidden && !document.querySelector('dialog[open]')) {
      frame = requestAnimationFrame(draw)
    }
  }
  control.addEventListener('click', () => {
    paused = !paused
    sync()
  })
  reduced.addEventListener('change', () => {
    paused = reduced.matches
    sync()
  })
  document.addEventListener('visibilitychange', sync)
  document.addEventListener('languagechange', sync)
  new MutationObserver(sync).observe(document.querySelector('.case'), {
    attributes: true,
    attributeFilter: ['open']
  })
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    sync()
  }).observe(hero)
  sync()
})()
