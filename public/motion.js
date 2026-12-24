;(() => {
  const root = document.documentElement
  const opening = document.querySelector('.opening')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const logo = document.querySelector('.masthead .logo svg')
  const word = opening.querySelector('.wordmark')
  const events = ['pointerdown', 'keydown', 'wheel']
  const ease = 'cubic-bezier(.72,0,.15,1)'

  function stopOpening() {
    opening.remove()
    root.classList.remove('animating')
    for (const event of events) window.removeEventListener(event, stopOpening)
    reduce.removeEventListener('change', stopOpening)
    clearTimeout(fallback)
  }

  // Retract the stems before rounding the corners and opening the R.
  function outline(path) {
    const numbers = /-?\d+(?:\.\d+)?/g
    const shape = path.dataset.shape
    const start = Number(path.dataset.start)
    const travel = Number(path.dataset.end) - start
    const coords = (d) => d.match(numbers).map(Number)
    const initial = coords(path.getAttribute('d'))
    const join = coords(path.dataset.join)
    const final = coords(shape)
    return (p) => {
      const split = 0.32
      const [from, to, k] =
        p < split ? [initial, join, smooth(p / split)] : [join, final, smooth((p - split) / (1 - split))]
      let i = 0
      path.setAttribute('transform', 'translate(' + (start + travel * smooth(p)) + ')')
      path.setAttribute(
        'd',
        shape.replace(numbers, () => {
          const j = i++
          return (from[j] + (to[j] - from[j]) * k).toFixed(2)
        })
      )
    }
  }

  function smooth(value) {
    const t = Math.max(0, Math.min(1, value))
    return t * t * (3 - 2 * t)
  }

  function drawSignature() {
    const [h, t, r] = Array.from(word.querySelectorAll('[data-shape]'), outline)
    const vowels = Array.from(word.querySelectorAll('.vowels'))
    const start = performance.now()
    return new Promise((resolve) => {
      function tick(now) {
        if (!opening.isConnected) return resolve()
        const p = (now - start) / 440
        vowels.forEach((group, i) => {
          const k = smooth((p - i * 0.025) / 0.35)
          const x = i ? 176 : 62
          group.setAttribute('transform', `translate(${x * 0.55 * k} ${12 * k}) scale(${1 - 0.55 * k})`)
          group.setAttribute('opacity', 1 - k)
        })
        h((p - 0.05) / 0.91)
        t((p - 0.08) / 0.9)
        r((p - 0.11) / 0.89)
        if (p < 1) requestAnimationFrame(tick)
        else resolve()
      }
      requestAnimationFrame(tick)
    })
  }

  async function introduce() {
    if (reduce.matches || location.hash || scrollY > 0 || !word.animate) return
    root.classList.add('animating')
    for (const event of events) window.addEventListener(event, stopOpening, { passive: true })
    reduce.addEventListener('change', stopOpening)
    await word.animate(
      [
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'none', offset: 0.53 },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 470, easing: 'linear' }
    ).finished
    if (!opening.isConnected) return
    await drawSignature()
    if (!opening.isConnected) return

    // The white and black impressions coincide while the diagonal passes over them.
    const curtain = document.createElement('div')
    curtain.className = 'curtain'
    curtain.append(word)
    const mark = logo.cloneNode(true)
    mark.classList.add('wordmark')
    opening.append(mark, curtain)
    opening.style.background = '#fff'
    opening.style.color = '#000'
    await curtain.animate(
      [
        { clipPath: 'polygon(0 -100vw, 100% -100vw, 100% calc(100% + 80vw), 0 100%)' },
        { clipPath: 'polygon(0 -100vw, 100% -100vw, 100% 0%, 0 -80vw)' }
      ],
      { delay: 215, duration: 265, easing: 'ease-in-out', fill: 'forwards' }
    ).finished
    if (!opening.isConnected) return
    curtain.remove()

    const dest = logo.getBoundingClientRect()
    const rect = mark.getBoundingClientRect()
    const x = dest.left + dest.width / 2 - rect.left - rect.width / 2
    const y = dest.top + dest.height / 2 - rect.top - rect.height / 2
    opening.animate([{ backgroundColor: '#fff' }, { backgroundColor: '#ffffff00' }], {
      delay: 45,
      duration: 430,
      easing: 'ease-in-out',
      fill: 'forwards'
    })
    await mark.animate(
      [
        { transform: 'none' },
        { transform: `translate(${x}px,${y}px) scale(${dest.width / rect.width})` }
      ],
      { duration: 500, easing: ease, fill: 'forwards' }
    ).finished
  }

  const fallback = setTimeout(stopOpening, 3600)
  introduce().then(stopOpening, stopOpening)
})()
