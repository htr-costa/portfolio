// Coordinates follow the 1536 × 1024 waterfront illustration.
;(() => {
  const scene = document.querySelector('.landscape')
  const image = scene.querySelector('img')
  const canvas = scene.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  if (!ctx) return

  const { sin, cos, PI } = Math
  const ink = '#141414'
  const sunset = '#ff4d1d'
  const paper = '#fff'
  const ripples = []
  let time = 0
  let last = 0
  let frame
  let visible = false
  let ready = false

  // Rebuild the narrow strip of shoreline behind the moving sail.
  const horizon = new Path2D(
    'M132 768 L147 766 L158 765 L163 763 L174 764 L185 761 L192 762 L203 760 L211 760 L224 757 L235 756 L245 754 V808 H132Z'
  )
  const berth = new Path2D('M187 647 H201 L229 770 L246 810 L266 834 V872 H112 V839 L130 812Z')
  const oldReflection = new Path2D('M100 864H264L236 980L213 1009H177L153 941L100 889Z')
  function background() {
    ctx.fillStyle = paper
    ctx.fillRect(710, 255, 216, 130)
    ctx.fill(berth)
    ctx.fill(oldReflection)
    ctx.save()
    ctx.clip(horizon)
    ctx.drawImage(image, 283, 755, 113, 53, 132, 755, 113, 53)
    ctx.restore()
  }

  // Each gull alternates short bursts of wingbeats with long, banking glides.
  function gull(orbit, altitude, span, phase) {
    const x = 720 + 353 * sin(orbit) + 26 * cos(time * 0.54 + phase)
    const y = altitude + 38 * cos(orbit) + 15 * sin(time * 0.83 + phase)
    const beat = time * 10.5 + phase
    const effort = (0.5 + 0.5 * sin(time * 1.42 + phase)) ** 3
    const lift = 0.32 + effort * sin(beat)
    const tips = 0.26 + effort * sin(beat - 0.78)
    const size = span * (1 - 0.15 * cos(orbit))
    const bank = -0.39 * sin(orbit) + 0.13 * sin(1.18 * time + phase)
    ctx.save()
    ctx.translate(x, y - 2.4 * effort * sin(beat - 1.3))
    ctx.rotate(bank)
    ctx.scale(size, size)
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.ellipse(0, 0, 5.2, 2.5, 0, 0, PI * 2)
    ctx.fill()
    for (const side of [-1, 1]) {
      ctx.save()
      ctx.scale(side, 1)
      const elbow = -4 - 11 * lift
      const tip = elbow + 6 - 12 * tips
      const reach = 30 - 4 * Math.abs(tips) + side * bank * 8
      ctx.beginPath()
      ctx.moveTo(-1, 1)
      ctx.quadraticCurveTo(7, elbow - 2.3, 14, elbow - 2.3)
      ctx.quadraticCurveTo(21, elbow - 2.3, reach, tip)
      ctx.quadraticCurveTo(20, elbow + 1.3, 14, elbow + 1.3)
      ctx.quadraticCurveTo(8, elbow + 1.3, 2, 2)
      ctx.fill()
      ctx.restore()
    }
    ctx.restore()
  }

  function streak(x, y, length, height, color, opacity) {
    ctx.globalAlpha = opacity
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(x - length / 2, y)
    ctx.quadraticCurveTo(x, y - height, x + length / 2, y)
    ctx.quadraticCurveTo(x, y + height, x - length / 2, y)
    ctx.fill()
  }

  // Intersecting wave trains break the vertical reflections into moving pen strokes.
  const reflections = [
    511, 556, 596, 643, 696, 763, 801, 831, 872, 925, 982, 1036, 1093, 1141, 1188, 1236, 1267, 1333,
    1383, 1437
  ]
  function water() {
    for (const center of reflections) {
      const depth = 72 + 63 * sin(((center - 478) / 1020) * PI)
      const top = center < 715 ? 845 : 862
      for (let i = 0; i < 13; i++) {
        const k = i / 13
        const phase = time * 2.6 - i * 1.58 + center * 0.027
        const swell = sin(phase) + 0.55 * cos(time * 3.6 + i * 2.1 - center * 0.051)
        const x = center + (6 + 8 * k) * swell
        const y = top + k * depth + 2.8 * sin(phase + 1)
        const length = 31 + 15 * cos(center + i * 3.4) + 8 * swell
        streak(x, y, length * 1.6, 5.2, paper, 0.93 - 0.31 * k)
        streak(x + 7 * swell, y + 2, length, 2.9, ink, (1 - k) * 0.78)
      }
    }

    // The sun catches the open stretch of water between the boat and the pier.
    for (let i = 0; i < 41; i++) {
      const depth = i / 41
      const phase = time * (2.1 + (i % 6) * 0.3) + i * 8.4
      const glint = (0.5 + 0.5 * cos(phase)) ** 1.6
      const x = 404 + sin(i * 47.7) * (46 + 48 * depth) + 19 * sin(phase * 0.7)
      const y = 813 + depth * 167 + 3 * sin(phase - 1)
      const length = (29 + 39 * depth) * glint
      streak(x, y, length, 2.6 + depth * 2.5, sunset, 0.9 * glint * (1 - depth * 0.63))
    }
    ctx.globalAlpha = 1
  }

  // The origin of the boat is the waterline. Rigging, sails and hull share its roll.
  const hull = new Path2D('M-72 -15Q16 -9 71 -26L59 -1Q3 3 -64 -1Z')
  const gunwale = new Path2D('M-71 -13Q12 -6 68 -23L64 -17Q3 -6 -69 -10Z')
  const cabin = new Path2D('M-37 -14L-24 -21H21L39 -16L-7 -13Z')
  const mast = new Path2D('M5 -18L4 -211M-63 -38L9 -35M-62 -38L-46 -14M6 -32L5 -19L64 -20')
  const crew = new Path2D('M-45 -15Q-45 -24 -40 -24Q-35 -24 -34 -15ZM-32 -16Q-31 -26 -26 -26L-21 -18Z')

  function sail(base, top, bottom, billow) {
    const curve = base * 0.5 + billow
    ctx.beginPath()
    ctx.moveTo(5, top)
    ctx.quadraticCurveTo(curve, (top + bottom) / 2, base, bottom)
    ctx.quadraticCurveTo(base * 0.55, bottom - 7, 8, bottom + 3)
    ctx.quadraticCurveTo(11 + billow, (top + bottom) / 2, 5, top)
    ctx.fillStyle = paper
    ctx.fill()
    ctx.strokeStyle = ink
    ctx.lineWidth = 2.2
    ctx.stroke()
    ctx.save()
    ctx.clip()
    ctx.lineWidth = 1
    ctx.strokeStyle = '#777'
    ctx.beginPath()
    for (let i = 1; i < 5; i++) {
      const y = top + ((bottom - top) * i) / 5
      ctx.moveTo(5, y + 3)
      ctx.quadraticCurveTo(curve, y, base, y - 8)
    }
    for (let i = 1; i <= 9; i++) {
      ctx.moveTo(base, bottom)
      ctx.quadraticCurveTo(curve - i, bottom - i * 2, 5 + billow, bottom - i * i)
    }
    ctx.moveTo(5, top)
    ctx.quadraticCurveTo(5 + billow, (top + bottom) / 2, 4, bottom)
    ctx.stroke()
    ctx.restore()
  }

  function sailboat() {
    const swell = 2.05 * time
    const x = 192 + 35 * sin(0.34 * time) + 4 * sin(swell * 0.68)
    const y = 865 + 4 * sin(swell) + 1.3 * sin(time * 3.35)
    const roll = 0.044 * cos(swell) + 0.018 * sin(1.16 * time)
    const wind = sin(time * 2.4) + 0.3 * sin(time * 5.3)
    for (let i = 0; i < 36; i++) {
      const k = i / 36
      const offset = sin(i * 1.8 - time * 2.8) * (4 + 7 * k)
      const reflectedX = x + 5 + roll * k * 200 + offset
      const reflectedY = y + 3 + 134 * k + sin(i - swell) * 0.9
      streak(reflectedX, reflectedY, 13 + 8 * cos(i * 4 + swell), 3, ink, 0.91 - k * 0.55)
      if (i < 6) streak(x + offset, reflectedY, 144 - 12 * i, 4, ink, 0.85 - i * 0.12)
      if (k < 0.77) {
        streak(reflectedX + 55 * (1 - k), reflectedY, 17 + offset, 2.6, ink, 0.76 - k * 0.8)
        streak(reflectedX - 69 * (1 - k), reflectedY, 15 - offset, 2.1, ink, 0.47 - k * 0.49)
      }
    }
    for (let i = 0; i < 12; i++) {
      const phase = time * 1.9 + i * 6.8
      const wakeX = x + (i % 2 ? 1 : -1) * (80 + i * 4 + 21 * sin(phase))
      streak(wakeX, y + i * 3.2, 42 + cos(phase) * 32, 2.3, ink, 0.58 - i * 0.034)
    }
    ctx.globalAlpha = 1
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(roll)
    ctx.lineJoin = 'round'
    sail(-62, -207, -39, -2 - wind * 3)
    sail(62, -174, -24, 2 + wind * 2.5)
    ctx.strokeStyle = ink
    ctx.lineWidth = 2.6
    ctx.stroke(mast)
    ctx.fillStyle = ink
    ctx.fill(hull)
    ctx.fill(crew)
    ctx.beginPath()
    ctx.arc(-40, -25.5, 3, 0, PI * 2)
    ctx.moveTo(-23, -28)
    ctx.arc(-26, -28, 3, 0, PI * 2)
    ctx.fill()
    ctx.fillStyle = paper
    ctx.fill(gunwale)
    ctx.fill(cabin)
    ctx.lineWidth = 1.8
    ctx.stroke(cabin)
    ctx.fillStyle = ink
    for (let i = 0; i < 3; i++) ctx.fillRect(-13 + i * 12, -19, 8, 2.7)
    ctx.fillStyle = sunset
    ctx.beginPath()
    ctx.moveTo(4, -211)
    ctx.quadraticCurveTo(-4, -212 + wind, -18, -207 + wind * 3)
    ctx.lineTo(4, -202)
    ctx.fill()
    ctx.restore()
    streak(x, y + 1, 172, 2.4, ink, 0.92)
    streak(x + 9 * sin(swell), y + 3, 135, 2.6, paper, 0.91)
    ctx.globalAlpha = 1
  }

  function drawRipples() {
    for (const wave of ripples) {
      const age = time - wave.start
      for (const delay of [0, 0.24]) {
        const progress = (age - delay) / 1.6
        if (progress <= 0 || progress >= 1) continue
        ctx.beginPath()
        ctx.ellipse(wave.x, wave.y, 145 * progress, 23 * progress, 0, 0, 2 * PI)
        ctx.strokeStyle = ink
        ctx.globalAlpha = (1 - progress) ** 1.5
        ctx.lineWidth = 2.8
        ctx.stroke()
      }
    }
    ctx.globalAlpha = 1
  }

  function draw(now) {
    frame = requestAnimationFrame(draw)
    if (now - last < 15) return
    if (last) time += Math.min(now - last, 64) / 1000
    last = now
    ctx.clearRect(0, 0, image.naturalWidth, image.naturalHeight)
    background()
    gull(0.2 - time * 0.194, 247, 1.18, 0)
    gull(0.52 - time * 0.185, 304, 0.94, 2.1)
    gull(-0.12 - time * 0.19, 347, 0.85, 4.6)
    water()
    sailboat()
    drawRipples()
  }

  scene.addEventListener('pointerdown', (event) => {
    if (reduce.matches) return
    const box = canvas.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * image.naturalWidth
    const y = ((event.clientY - box.top) / box.height) * image.naturalHeight
    if (y < (x < 465 ? 836 : 874)) return
    ripples.push({ x, y, start: time })
    if (ripples.length > 5) ripples.shift()
  })

  function sync() {
    cancelAnimationFrame(frame)
    last = 0
    if (reduce.matches) {
      ctx.clearRect(0, 0, image.naturalWidth, image.naturalHeight)
      ripples.length = 0
      return
    }
    if (ready && visible && !document.hidden && !document.querySelector('dialog[open]'))
      frame = requestAnimationFrame(draw)
  }
  function resize() {
    // Supersampling keeps the thin pen lines smooth on small screens.
    const width = scene.clientWidth * Math.max(2, window.devicePixelRatio)
    const scale = Math.min(1, width / image.naturalWidth)
    canvas.width = Math.round(image.naturalWidth * scale)
    canvas.height = Math.round(image.naturalHeight * scale)
    ctx.scale(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight)
    ready = true
    sync()
  }
  function initialize() {
    if (image.naturalWidth) new ResizeObserver(resize).observe(scene)
  }

  if (image.complete) initialize()
  else image.addEventListener('load', initialize, { once: true })
  reduce.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  const watcher = new MutationObserver(sync)
  document
    .querySelectorAll('dialog')
    .forEach((dialog) => watcher.observe(dialog, { attributeFilter: ['open'] }))
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }).observe(scene)
})()
