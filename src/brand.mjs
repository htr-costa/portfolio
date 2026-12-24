// Local letter coordinates keep the same outlines in the intro, navigation and downloads.
const box = '0 0 201.3 70.5'
const letters = [
  {
    x: 0,
    d: 'M0 0H18.8V17.3H52V17.3H52C65.3 17.3 74.5 25.5 74.5 38V69.9H58V39C58 34.1 54.5 30.9 49.1 30.9H16.6V69.9H0Z',
    from: 'M0 0H16V27H45V0H61C61 0 61 0 61 0V70H45V41C45 41 45 41 45 41H16V70H0Z',
    join: 'M0 0H16V23H45V23H61C61 23 61 23 61 23V70H45V41C45 39 43 37 41 37H16V70H0Z',
    start: -42.35
  },
  {
    x: 80.65,
    d: 'M0 0.8H16.8V17.3H43.4V30.9H16.8V47C16.8 52.4 19.8 55.1 25.1 55.1H47.5V69.9H22.2C8.4 69.9 0 61 0 48.5V30.9H0V17.3H0Z',
    from: 'M0 3H15.5V17H28V29H15.5V50C15.5 55.3 17.8 57 22.6 57H29V70H19C6 70 0 64 0 51V29H-9V17H0Z',
    join: 'M0 2H16V17H31V30H16V49C16 54 19 56 23 56H33V70H20C7 70 0 63 0 50V30H0V17H0Z',
    start: 114.65
  },
  {
    x: 127.8,
    d: 'M0 0.5H50V0.5C63.5 0.5 73.5 9.9 73.5 22.6C73.5 35.5 63.7 44.6 50.5 44.6L50.5 44.6H50.5C47 44.6 43 44.6 39.7 44.6L72.4 70.5H48.3L1 31.3H49.5C54.9 31.3 57.6 27.7 57.6 22.6C57.6 17.6 54.4 14 49.5 14H0Z',
    from: 'M0 17H15V25C18 19 23 16 35 16C35 21 35 26 35 31L35 31H32C22 31 16 36 16 45L16 70H0L0 45H0C0 45 0 40 0 38C0 35 0 34 0 32H0Z',
    join: 'M0 14H15V14C27 14 38 14 38 21.5C38 26 35 29 30 29L30 29H30C23 29 16 33 16 43L16 70H0L0 42H0C0 42 0 40 0 38C0 35 0 34 0 32H0Z',
    start: 208.65
  }
]

const vowels = `<g class="vowels" fill-rule="evenodd">
  <path d="M78 47H40C41 55 45 59 52 59C57 59 60 57 62 54H77C74 65 65 71 52 71C35 71 24.5 60 24.5 43.5C24.5 27.5 35.5 16 51.5 16C68 16 78 27 78 44ZM40 37H62.5C61.5 31 58 27.5 51.5 27.5C45.5 27.5 41.5 31 40 37Z"/>
  <path d="M84 17H99.5V70H84ZM84 -3H99.5V10H84Z"/>
</g>
<path class="vowels" fill-rule="evenodd" d="M148.5 43.5C148.5 27 159.3 16 176 16S203.5 27 203.5 43.5S192.7 71 176 71S148.5 60 148.5 43.5ZM164.2 43.5C164.2 53.2 168.6 58.5 176 58.5S187.8 53.2 187.8 43.5S183.4 28.5 176 28.5S164.2 33.8 164.2 43.5Z"/>`

const paths = letters.map(({ x, d }) => `<path transform="translate(${x})" d="${d}"/>`).join('')
export const monogram = `<svg viewBox="${box}" fill="currentColor" aria-hidden="true">${paths}</svg>`
export const introduction = `<div class="opening" aria-hidden="true">
  <svg class="wordmark" viewBox="${box}" fill="currentColor">
    ${vowels}
    ${letters.map(({ start, x, from, join, d }) => `<path transform="translate(${start})" data-start="${start}" data-end="${x}" d="${from}" data-shape="${d}" data-join="${join}"/>`).join('')}
  </svg>
</div>`

export function brandFile(color = '#000') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" fill="${color}"><title>htR</title>${paths}</svg>\n`
}

export const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 224 224">
  <rect width="224" height="224" rx="36" fill="#090909"/>
  <g transform="translate(11.35 76.75)" fill="#fff">${paths}</g>
</svg>\n`
