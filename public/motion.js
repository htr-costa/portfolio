;(() => {
  const root = document.documentElement
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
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

  reduce.addEventListener('change', () => {
    if (reduce.matches) stopOpening()
  })
})()
