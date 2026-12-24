;(() => {
  const dialog = document.querySelector('.cv')
  const viewport = dialog.querySelector('.pdf-viewport')
  const paper = dialog.querySelector('.paper')
  const text = dialog.querySelector('.pdf-text')
  const download = dialog.querySelector('a[download]')
  const scaleLabel = dialog.querySelector('[data-zoom="0"]')
  let zoom = 1
  let revision = 0
  const pages = new Map()

  function scale(value) {
    zoom = Math.max(1, Math.min(value, 3))
    paper.style.width = zoom * 100 + '%'
    scaleLabel.textContent = Math.round(zoom * 100) + '%'
    dialog.querySelector('[data-zoom="-1"]').disabled = zoom === 1
    dialog.querySelector('[data-zoom="1"]').disabled = zoom === 3
    if (zoom === 1) viewport.scrollLeft = 0
  }

  async function renderPDF(src) {
    const pdf = await import('./pdf/pdf.min.mjs')
    pdf.GlobalWorkerOptions.workerSrc = new URL('pdf/pdf.worker.min.mjs', document.baseURI).href
    const documentTask = pdf.getDocument({ url: src, isEvalSupported: false })
    try {
      const file = await documentTask.promise
      const page = await file.getPage(1)
      const canvas = document.createElement('canvas')
      const size = page.getViewport({ scale: 3.3 })
      canvas.width = Math.ceil(size.width)
      canvas.height = Math.ceil(size.height)
      const words = await page.getTextContent()
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: size }).promise
      return { canvas, plain: words.items.map((item) => item.str).join(' ') }
    } finally {
      await documentTask.destroy()
    }
  }
  async function display() {
    const id = ++revision
    const src = download.href
    paper.replaceChildren()
    text.textContent = ''
    viewport.scrollTo(0, 0)
    paper.setAttribute('aria-busy', 'true')
    try {
      if (location.protocol === 'file:') throw new Error('Local file')
      if (!pages.has(src)) pages.set(src, renderPDF(src))
      const { canvas, plain } = await pages.get(src)
      if (id !== revision) return
      paper.append(canvas)
      text.textContent = plain
    } catch {
      if (id !== revision) return
      pages.delete(src)
      // A high-resolution render of the same PDF is available even without a module server.
      const image = new Image()
      image.alt = paper.getAttribute('aria-label')
      image.src = src.endsWith('resume.pdf') ? 'resumes/resume.webp' : 'resumes/curriculo.webp'
      paper.append(image)
    } finally {
      if (id === revision) paper.removeAttribute('aria-busy')
    }
  }
  document.querySelectorAll('.open-resume').forEach((button) =>
    button.addEventListener('click', () => {
      dialog.showModal()
      dialog.querySelector('.close').focus()
      scale(1)
      display()
    })
  )
  document.addEventListener('languagechange', () => {
    if (dialog.open) display()
  })
  dialog.querySelectorAll('[data-zoom]').forEach((button) =>
    button.addEventListener('click', () => {
      const step = Number(button.dataset.zoom)
      scale(step ? zoom + step * 0.25 : 1)
    })
  )
  dialog.querySelector('.close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
})()
