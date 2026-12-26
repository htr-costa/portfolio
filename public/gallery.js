;(() => {
  const viewer = document.querySelector('.lightbox')
  const viewport = viewer.querySelector('.lightbox-scroll')
  const zoom = viewport.querySelector('img')
  const caption = viewer.querySelector('.viewer-nav span')
  const controls = viewer.querySelectorAll('[data-step]')
  let slides = []
  let index = 0

  function setImage(image, button) {
    const { image: file, en, pt } = button.dataset
    const english = document.documentElement.lang === 'en'
    image.src = 'images/' + file + '.webp'
    image.alt = english ? en : pt
    image.dataset.otherAlt = english ? pt : en
  }

  function showSlide(next) {
    index = (next + slides.length) % slides.length
    const button = slides[index]
    const data = button.dataset
    const name = document.documentElement.lang === 'en' ? data.captionEn : data.caption
    caption.textContent = slides.length === 1 ? name : name + ' · ' + (index + 1) + ' / ' + slides.length
    controls.forEach((control) => {
      control.hidden = slides.length === 1
    })
    zoom.classList.remove('zoomed')
    zoom.style.removeProperty('width')
    zoom.setAttribute('aria-pressed', 'false')
    setImage(zoom, button)
    viewport.scrollTo(0, 0)
  }

  function openViewer(button) {
    slides = Array.from(button.closest('[data-case]').querySelectorAll('[data-image]'))
    showSlide(slides.indexOf(button))
    viewer.showModal()
  }

  // Wide screenshots share a preview. Phone screens and the style guide open directly.
  for (const gallery of document.querySelectorAll('.gallery:not(.phones)')) {
    const preview = gallery.querySelector('.enlarge')
    const frame = preview.querySelector('img')
    const video = gallery.querySelector('video')
    const buttons = Array.from(gallery.querySelectorAll('.frames button'))
    let active = 0
    function select(button) {
      active = buttons.indexOf(button)
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)))
      if (video) {
        preview.hidden = button.hasAttribute('data-video')
        video.hidden = !preview.hidden
        if (!video.hidden) {
          video.play().catch(() => {}) // Native controls remain available if playback is blocked.
          return
        }
        video.pause()
      }
      setImage(frame, button)
      frame.classList.remove('switching')
      frame
        .decode()
        .then(() => frame.classList.add('switching'))
        .catch(() => {})
    }
    buttons.forEach((button) => {
      button.addEventListener('click', () => select(button))
    })
    gallery.addEventListener('keydown', (event) => {
      if (event.target === video || buttons.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      event.preventDefault()
      const step = event.key === 'ArrowRight' ? 1 : -1
      const next = buttons[(active + step + buttons.length) % buttons.length]
      select(next)
      if (event.target !== preview || preview.hidden) next.focus({ preventScroll: true })
    })
    preview.addEventListener('click', () => openViewer(buttons[active] || preview))
  }
  for (const still of document.querySelectorAll('.still')) {
    still.addEventListener('click', () => openViewer(still))
  }

  function toggleZoom(event) {
    const bounds = zoom.getBoundingClientRect()
    const x = event ? (event.clientX - bounds.left) / bounds.width : 0.5
    const y = event ? (event.clientY - bounds.top) / bounds.height : 0.5
    const expanded = zoom.classList.toggle('zoomed')
    zoom.style.width = expanded ? Math.max(zoom.naturalWidth, bounds.width * 1.75) + 'px' : ''
    viewport.scrollTo(
      zoom.clientWidth * x - viewport.clientWidth / 2,
      zoom.clientHeight * y - viewport.clientHeight / 2
    )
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
  viewer.querySelector('.close').addEventListener('click', () => viewer.close())
  viewer.addEventListener('close', () => {
    // Return to the screenshot that was last viewed in full screen.
    const active = slides[index]
    if (active?.matches('.frames [aria-pressed="false"]')) active.click()
  })
  viewport.addEventListener('click', (event) => {
    if (event.target === viewport) viewer.close()
  })
  controls.forEach((control) => {
    control.addEventListener('click', () => showSlide(index + Number(control.dataset.step)))
  })
  viewer.addEventListener('keydown', (event) => {
    if (zoom.classList.contains('zoomed') || slides.length < 2) return
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    showSlide(index + (event.key === 'ArrowRight' ? 1 : -1))
  })

  let start
  viewport.addEventListener(
    'touchstart',
    (event) => {
      start = event.touches.length === 1 && !zoom.classList.contains('zoomed') ? event.touches[0] : null
    },
    { passive: true }
  )
  viewport.addEventListener(
    'touchend',
    (event) => {
      if (!start || slides.length < 2) return
      const dx = event.changedTouches[0].clientX - start.clientX
      const dy = event.changedTouches[0].clientY - start.clientY
      start = null
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) showSlide(index + (dx < 0 ? 1 : -1))
    },
    { passive: true }
  )
})()
