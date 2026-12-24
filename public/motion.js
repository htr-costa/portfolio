;(() => {
  const root = document.documentElement
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const control = document.querySelector('.motion')
  const opening = document.querySelector('.opening')
  const word = opening.querySelector('.wordmark')
  const logo = document.querySelector('.masthead .logo')
  const ease = 'cubic-bezier(.72,0,.15,1)'
  const logoHold = 360
  const stopOpening = () => {
    opening.remove()
    root.classList.remove('animating')
    window.removeEventListener('pointerdown', stopOpening)
    window.removeEventListener('keydown', stopOpening)
    window.removeEventListener('wheel', stopOpening)
  }
  async function introduce() {
    if (reduce.matches || location.hash || scrollY > 0 || !word.animate) return stopOpening()
    root.classList.add('animating')
    for (const name of ['pointerdown', 'keydown', 'wheel'])
      window.addEventListener(name, stopOpening, { passive: true })
    await Promise.race([
      document.fonts.load('750 96px Geist'),
      new Promise((resolve) => setTimeout(resolve, 250))
    ])
    if (!opening.isConnected) return
    const vowels = Array.from(word.querySelectorAll('.vowels'))
    const widths = vowels.map((s) => s.getBoundingClientRect().width)
    const fade = word.animate(
      [
        { opacity: 0, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: 300, easing: 'ease-out' }
    )
    await fade.finished
    const folds = vowels.map((vowel, i) =>
      vowel.animate(
        [
          { width: widths[i] + 'px', opacity: 1, transform: 'translateY(0)' },
          { opacity: 0, transform: 'translateY(-.45em)', offset: 0.58 },
          { width: '0px', opacity: 0, transform: 'translateY(-.45em)' }
        ],
        { delay: 240 + i * 50, duration: 600, easing: 'cubic-bezier(.56,0,.22,1)', fill: 'forwards' }
      )
    )
    await Promise.all(folds.map((animation) => animation.finished))
    if (!opening.isConnected) return
    const dest = logo.getBoundingClientRect()
    const rect = word.getBoundingClientRect()
    const x = dest.left + dest.width / 2 - rect.left - rect.width / 2
    const y = dest.top + dest.height / 2 - rect.top - rect.height / 2
    const ratio = dest.width / rect.width
    opening.animate([{ backgroundColor: '#fff' }, { backgroundColor: '#ffffff00' }], {
      delay: logoHold + 60,
      duration: 490,
      easing: 'ease-in-out',
      fill: 'forwards'
    })
    await word.animate(
      [{ transform: 'none' }, { transform: `translate(${x}px,${y}px) scale(${ratio})` }],
      { delay: logoHold, duration: 580, easing: ease, fill: 'forwards' }
    ).finished
    stopOpening()
  }
  introduce().catch(stopOpening)
  setTimeout(stopOpening, 3600)

  const scene = document.querySelector('.landscape')
  const canvas = scene.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  canvas.width = 1536
  canvas.height = 1024
  const ripples = []
  let running = !reduce.matches
  let visible = false
  let last = 0
  let frame
  let time = 0
  function draw(now) {
    frame = requestAnimationFrame(draw)
    if (now - last < 40) return
    time += Math.min(now - last, 64) / 1000
    last = now
    ctx.clearRect(0, 0, 1536, 1024)
    for (let i = 0; i < 53; i++) {
      const t = time * (1 + (i % 6) * 0.22) + i * 57
      const x = 160 + ((i * 197) % 1180) + Math.sin(t) * 14
      const y = 871 + ((i * 37) % 104)
      const light = (Math.cos(t) + 1) / 2
      ctx.fillStyle = `rgba(255,255,255,${light * 0.88})`
      ctx.fillRect(x, y, light * 53, 3)
      ctx.fillStyle = `rgba(20,20,20,${light * 0.33})`
      ctx.fillRect(x + 12, y + 6, light * 26, 1.6)
    }
    for (const wave of ripples) {
      const age = time - wave.start
      if (age > 1.2) continue
      ctx.beginPath()
      ctx.ellipse(wave.x, wave.y, age * 110, age * 19, 0, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(30,30,30,${0.7 - age * 0.58})`
      ctx.lineWidth = 2
      ctx.stroke()
    }
  }
  scene.addEventListener('pointerdown', (event) => {
    if (!running) return
    const box = canvas.getBoundingClientRect()
    const y = ((event.clientY - box.top) / box.height) * 1024
    if (y < 850) return
    ripples.push({ x: ((event.clientX - box.left) / box.width) * 1536, y, start: time })
    if (ripples.length > 6) ripples.shift()
  })
  function sync() {
    cancelAnimationFrame(frame)
    const en = root.lang === 'en'
    const label = running
      ? en
        ? 'Pause animations'
        : 'Pausar animações'
      : en
        ? 'Play animations'
        : 'Ativar animações'
    control.title = label
    control.setAttribute('aria-label', label)
    control.setAttribute('aria-pressed', String(!running))
    root.classList.toggle('paused', !running)
    if (visible && running && !document.hidden && !document.querySelector('dialog[open]'))
      frame = requestAnimationFrame(draw)
  }
  control.addEventListener('click', () => {
    running = !running
    sync()
  })
  reduce.addEventListener('change', () => {
    running = !reduce.matches
    if (!running) stopOpening()
    sync()
  })
  document.addEventListener('languagechange', sync)
  document.addEventListener('visibilitychange', sync)
  const watcher = new MutationObserver(sync)
  document
    .querySelectorAll('dialog')
    .forEach((dialog) => watcher.observe(dialog, { attributeFilter: ['open'] }))
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }).observe(scene)
  sync()
})()
