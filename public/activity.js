;(() => {
  const snapshot = document.querySelector('#contributions')
  let data = JSON.parse(snapshot.textContent)
  const calendar = document.querySelector('.activity-body')
  const picker = document.querySelector('.year-picker select')
  const plot = calendar.querySelector('.plot')
  const tooltip = calendar.querySelector('.tip')
  const total = calendar.querySelector('.total')
  const narrow = matchMedia('(max-width: 730px)')
  const day = 86400000
  let cells = []
  let tabStop = 0

  function setTabStop(index) {
    if (!cells[index]) return
    cells[tabStop].tabIndex = -1
    tabStop = index
    cells[index].tabIndex = 0
  }
  function render() {
    const locale = document.documentElement.lang
    const en = locale === 'en'
    const yearData = data.find((row) => row.year === Number(picker.value))
    const { year, days, end } = yearData
    const last = Date.parse(end)
    const monthName = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', month: 'short' })
    const dateName = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', month: 'short', day: 'numeric' })
    const countText = (n) =>
      n +
      (en
        ? n === 1
          ? ' contribution'
          : ' contributions'
        : n === 1
          ? ' contribuição'
          : ' contribuições')
    tooltip.hidden = true
    plot.replaceChildren()
    cells = []
    const step = narrow.matches ? 6 : 12
    for (let start = 0; start < 12; start += step) {
      const begin = Date.UTC(year, start, 1)
      if (begin > last) break
      const until = Math.min(last, Date.UTC(year, start + step, 1) - day)
      const offset = new Date(begin).getUTCDay()
      const columns = Math.ceil(((Date.UTC(year, start + step, 1) - begin) / day + offset) / 7)
      const months = document.createElement('div')
      months.className = 'months'
      months.setAttribute('aria-hidden', 'true')
      const grid = document.createElement('div')
      grid.className = 'days'
      grid.setAttribute('role', 'group')
      grid.setAttribute('aria-label', en ? 'Daily contributions' : 'Contribuições por dia')
      grid.setAttribute('aria-describedby', 'calendar-help')
      months.style.setProperty('--n', columns)
      grid.style.setProperty('--n', columns)
      for (let time = begin; time <= until; time += day) {
        const date = new Date(time)
        const col = Math.floor(((time - begin) / day + offset) / 7) + 1
        if (date.getUTCDate() === 1) {
          const month = document.createElement('span')
          const label = monthName.format(time).replace('.', '')
          month.textContent = label[0].toUpperCase() + label.slice(1)
          month.style.gridColumn = col + ' / span 3'
          months.append(month)
        }
        const key = date.toISOString().slice(0, 10)
        const [count, level] = days[key] || [0, 0]
        const cell = document.createElement('button')
        cell.className = 'l' + level
        if (level) cell.style.setProperty('--delay', col * 10 + 'ms')
        cell.style.gridArea = date.getUTCDay() + 1 + ' / ' + col
        cell.setAttribute('aria-label', dateName.format(time) + ' · ' + countText(count))
        cell.tabIndex = -1
        cell.dataset.index = cells.length
        cells.push(cell)
        grid.append(cell)
      }
      plot.append(months, grid)
    }
    tabStop = cells.length - 1
    cells[tabStop].tabIndex = 0
    const label = document.createElement('strong')
    label.textContent = countText(yearData.total)
    const suffix = end.endsWith('12-31') ? '' : (en ? ' · through ' : ' · até ') + dateName.format(last)
    total.replaceChildren(label, (en ? ' in ' : ' em ') + year + suffix)
  }

  function show(cell) {
    const rect = cell.getBoundingClientRect()
    const bounds = calendar.getBoundingClientRect()
    tooltip.textContent = cell.getAttribute('aria-label')
    tooltip.hidden = false
    const edge = tooltip.offsetWidth / 2
    tooltip.style.top = rect.top - bounds.top - 9 + 'px'
    tooltip.style.left =
      Math.min(bounds.width - edge, Math.max(edge, rect.left - bounds.left + rect.width / 2)) + 'px'
  }
  for (const name of ['focusin', 'pointerover', 'click']) {
    plot.addEventListener(name, (event) => {
      const cell = event.target.closest('button')
      if (!cell) return
      if (name !== 'pointerover') setTabStop(Number(cell.dataset.index))
      show(cell)
    })
  }
  plot.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'touch') tooltip.hidden = true
  })
  plot.addEventListener('focusout', () => {
    tooltip.hidden = true
  })
  document.addEventListener('pointerdown', (event) => {
    if (!plot.contains(event.target)) tooltip.hidden = true
  })
  plot.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') tooltip.hidden = true
    const target = {
      ArrowLeft: tabStop - 7,
      ArrowRight: tabStop + 7,
      ArrowUp: tabStop - 1,
      ArrowDown: tabStop + 1,
      Home: 0,
      End: cells.length - 1
    }[event.key]
    if (target === undefined) return
    event.preventDefault()
    setTabStop(Math.max(0, Math.min(target, cells.length - 1)))
    cells[tabStop].focus({ preventScroll: true })
    cells[tabStop].scrollIntoView({ block: 'nearest', behavior: 'instant' })
  })
  picker.addEventListener('change', render)
  narrow.addEventListener('change', render)
  document.addEventListener('languagechange', render)
  render()

  async function refresh() {
    const response = await fetch('/api/activity', { signal: AbortSignal.timeout(14000) })
    if (!response.ok) return
    const { years: latest, commits } = await response.json()
    if (Number.isSafeInteger(commits) && commits >= 0) {
      const badge = document.querySelector('.commit-total')
      badge.querySelector('strong').textContent = String(commits)
      badge.hidden = false
    }
    if (!Array.isArray(latest) || !latest[0]?.days || latest[0].end < data[0].end) return
    if (calendar.contains(document.activeElement) || !tooltip.hidden) return
    const selected = picker.value
    const defaultSelected = selected === String(data[0].year)
    data = latest
    picker.replaceChildren(...data.map((row) => new Option(row.year, row.year)))
    if (!defaultSelected && data.some((row) => String(row.year) === selected)) picker.value = selected
    render()
  }
  if (snapshot.hasAttribute('data-live') && location.protocol !== 'file:') {
    refresh().catch(() => {
      /* The dated snapshot stays visible offline. */
    })
  }
})()
