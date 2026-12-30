const glyphs = {
  arrowUpRight: '<path d="M3.2 12.8 12.8 3.2M3.2 3.2h9.6v9.6" stroke="currentColor" stroke-width="1.52" fill="none"/>',
  ticket:
    '<path d="M1 3h14v3a2 2 0 0 0 0 4v3H1v-3a2 2 0 0 0 0-4zM10 3v2m0 2v2m0 2v2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  code: '<path d="m5 4-4 4 4 4M11 4l4 4-4 4M9.5 1 6.5 15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  commit:
    '<g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="3.6"/><path d="M0 8h4.5M11.5 8H16"/></g>',
  page: '<path d="M3 1h6l4 4v10H3zM9 1v4h4M5.3 8h5.4m-5.4 3h4" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" fill="none"/>',
  github:
    '<path d="M12 .7a11.55 11.55 0 0 0-3.65 22.51c.58.1.79-.25.79-.56v-2.18c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.71 1.25 3.37.95.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.71 0-1.26.45-2.3 1.19-3.11-.12-.3-.52-1.48.11-3.07 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.44-2.7 5.42-5.28 5.7.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.55 11.55 0 0 0 12 .7Z"/>',
  linkedin:
    '<path fill-rule="evenodd" d="M3 1.8h18q1.4 0 1.4 1.4v17.6q0 1.4-1.4 1.4H3q-1.4 0-1.4-1.4V3.2Q1.6 1.8 3 1.8M5 9h3v10H5zm1.5-4.8a1.77 1.77 0 1 0 .001 3.54A1.77 1.77 0 0 0 6.5 4.2M10.1 9v10h3.1v-4.92c0-1.31.25-2.58 1.87-2.58 1.6 0 1.62 1.5 1.62 2.66V19h3.09v-5.45c0-2.68-.58-4.81-3.76-4.81-1.53 0-2.55.84-2.97 1.64H13V9z"/>',
  mail: '<g fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><rect x="1.75" y="4.5" width="20.5" height="15" rx="2.3"/><path d="m2.2 6 9.8 7 9.8-7"/></g>',
  download: '<path d="M7 1h2v6h2V5h2v3h-2v2H9v2H7v-2H5V8H3V5h2v2h2zM1 11h2v2h10v-2h2v4H1z"/>',
  terminal:
    '<path d="M0 2h2v2h2v2h2v2h2v2H6v2H4v2H2v2H0v-3h2v-2h2V9H2V7H0zM8 13h8v2H8z" transform="translate(0 -1)"/>',
  folder:
    '<path fill-rule="evenodd" d="M0 2h6v1h2v1h7v1h1v8h-1v1H1v-1H0zm1.5 1.5v2h13V5h-7V4H5V3.5zm0 3.5v5.5h13V7z"/>',
  pin: '<path fill-rule="evenodd" d="M5 0h6v1h2v2h1v6h-1v2h-2v2h-1v1H9v2H7v-2H6v-1H5v-2H3V9H2V3h1V1h2zM6 4H5v3h1v1h4V7h1V4h-1V3H6z"/>',
  video:
    '<path fill-rule="evenodd" d="M0 3h11v2h2V4h1V3h2v10h-2v-1h-1v-1h-2v2H0zm2 2v6h7V5zm9 2v2h2v1h1V6h-1v1z"/>',
  globe:
    '<path fill-rule="evenodd" d="M5 0h6v1h2v2h2v2h1v6h-1v2h-2v2h-2v1H5v-1H3v-2H1v-2H0V5h1V3h2V1h2zm2 2v2H6v3h4V4H9V2zM4 3v1H3v2H2v1h2V5h1V3zm7 0v2h1v2h2V6h-1V4h-1V3zM2 9v1h1v2h1v1h1v-2H4V9zm4 0v3h1v2h2v-2h1V9zm6 0v2h-1v2h1v-1h1v-2h1V9z"/>',
  cup: '<path fill-rule="evenodd" d="M3 1h10v1h3v5h-1v1h-2v1h-2v2H9v2h3v2H4v-2h3v-2H5V9H3V8H1V7H0V2h3zm2 2v4h1v2h4V7h1V3zM1.5 3.5V6H3V3.5zm11.5 0V6h1.5V3.5z"/>',
  branch:
    '<path fill-rule="evenodd" d="M1 0h6v6H5v3h3V8h2V7h1V6H9V0h6v6h-2v2h-1v2h-2v1H7v5H1v-6h2V6H1zm2 2v2h2V2zm8 0v2h2V2zM3 12v2h2v-2z"/>',
  menu: '<path d="M0 3h16v2H0zm0 8h16v2H0z"/>',
  close:
    '<path d="M1 1h2v2h2v2h2v2h2V5h2V3h2V1h2v3h-2v2h-2v2h-1v1h1v1h2v2h2v3h-2v-2h-2v-2H9V9H7v2H5v2H3v2H1v-3h2v-2h2V9h1V8H5V6H3V4H1z"/>',
  plus: '<path d="M7 1h2v6h6v2H9v6H7V9H1V7h6z"/>',
  expand: '<path d="M0 0h6v2H2v4H0zm10 0h6v6h-2V2h-4zM0 10h2v4h4v2H0zm14 0h2v6h-6v-2h4z"/>',
  copy: '<path fill-rule="evenodd" d="M0 4h12v12H0zm2 2v8h8V6zm2-6h12v12h-2V2H4z"/>',
  down: '<path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.7" fill="none"/>',
  star: '<path d="M7 0h2v4h1v2h2v1h4v2h-4v1h-2v2H9v4H7v-4H6v-2H4V9H0V7h4V6h2V4h1z"/>'
}

export function icon(name) {
  const box = ['github', 'linkedin', 'mail'].includes(name) ? '24 24' : '16 16'
  return `<svg aria-hidden="true" class="icon i-${name}" viewBox="0 0 ${box}" fill="currentColor">${glyphs[name]}</svg>`
}
