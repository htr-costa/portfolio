// Local SVG marks from SVG Logos (CC0), https://github.com/gilbarbara/logos
export const marks = {
  TypeScript: 'typescript-icon',
  JavaScript: 'javascript',
  React: 'react',
  'Three.js': 'threejs',
  'React Native': 'react',
  Tauri: 'tauri',
  Rust: 'rust',
  FFmpeg: 'ffmpeg-icon',
  Astro: 'astro-icon',
  Cloudflare: 'cloudflare-icon',
  GSAP: 'gsap',
  'Next.js': 'nextjs-icon',
  NestJS: 'nestjs',
  PostgreSQL: 'postgresql',
  Jest: 'jest',
  Figma: 'figma',
  Java: 'java',
  PHP: 'php',
  Python: 'python',
  HTML: 'html-5',
  CSS: 'css-3',
  'Node.js': 'nodejs-icon',
  'Spring Boot': 'spring-icon',
  Git: 'git-icon',
  GitHub: 'github-icon',
  Docker: 'docker-icon',
  Postman: 'postman-icon',
  Linux: 'linux-tux',
  FastAPI: 'fastapi-icon'
}

export const deck = [
  [
    'React',
    'Criei componentes reutilizáveis para as telas de acesso do Amores Fati.',
    'I built reusable components for the sign-in flows in Amores Fati.'
  ],
  [
    'TypeScript',
    'Desenvolvi a prévia vertical e a seleção da webcam no editor de clipes.',
    'I built the vertical preview and webcam selection tools in the clip editor.'
  ],
  [
    'Rust',
    'Uso Rust para controlar a exportação de vídeos com FFmpeg no Windows.',
    'I use Rust to manage video exports with FFmpeg on Windows.'
  ],
  [
    'Tauri',
    'Uso Tauri para ligar o editor em React ao código em Rust no Windows.',
    'I use Tauri to connect the React editor to Rust on Windows.'
  ],
  [
    'Three.js',
    'Construí o estádio do Seatly e a transição da vista aérea até a cadeira escolhida.',
    'I built Seatly’s stadium and the camera move from the aerial view to the selected seat.'
  ],
  [
    'FFmpeg',
    'Combino os recortes da webcam e do jogo em um vídeo de 1080 × 1920.',
    'I combine the webcam and game crops into a 1080 × 1920 video.'
  ],
  [
    'Astro',
    'Construí e publiquei o portfólio do Gustavo Mota com Astro e Cloudflare.',
    'I built and deployed Gustavo Mota’s portfolio with Astro and Cloudflare.'
  ],
  [
    'Next.js',
    'Implementei o campo de vídeo no formulário de currículo do Amores Fati.',
    'I added the video field to the résumé form in Amores Fati.'
  ],
  [
    'NestJS',
    'Levei o link do vídeo até a API, com validação da URL e documentação no Swagger.',
    'I wired the video link into the API, with URL validation and Swagger documentation.'
  ],
  [
    'PostgreSQL',
    'Participei da modelagem do banco do Amores Fati e implementei o armazenamento do link de vídeo no currículo.',
    'I helped design the Amores Fati database and implemented storage for résumé video links.'
  ],
  [
    'React Native',
    'Implementei o login e a entrada por código de evento no Taskee.',
    'I built the sign-in and event code screens in Taskee.'
  ],
  [
    'Jest',
    'Escrevi testes unitários para o recurso de vídeo do currículo no Amores Fati.',
    'I wrote unit tests for video introductions in Amores Fati.'
  ],
  [
    'Figma',
    'Prototipei os fluxos do Amores Fati e usei os desenhos do Taskee para criar as telas.',
    'I prototyped flows for Amores Fati and built screens from the Taskee designs.'
  ],
  [
    'PHP',
    'Desenvolvo e mantenho o sistema de convênios da Brigada Militar, sem framework.',
    'I develop and maintain Brigada Militar’s grant management system without a framework.'
  ]
]

export function mark(name) {
  return marks[name]
    ? `<img class="mark" src="marks/${marks[name]}.svg" alt="" width="22" height="22" loading="lazy">`
    : ''
}

export function technologyDeck(text, label, icon) {
  return `<div class="tech-deck" role="region" ${label('Tecnologias nos projetos', 'Technologies in my projects')}>
    <div class="deck-stage" tabindex="0" aria-describedby="deck-hint">
      ${deck
        .map(
          (
            [name, pt, en],
            index
          ) => `<button class="tech-card" type="button" tabindex="-1" data-index="${index}" aria-pressed="${index === 1}">
        ${mark(name)}<strong>${name}</strong><span class="tech-use">${text(pt, en)}</span>
      </button>`
        )
        .join('')}
    </div>
    <span class="sr-only" id="deck-hint">${text('Use as setas para percorrer as tecnologias.', 'Use the arrow keys to browse technologies.')}</span>
    <div class="deck-controls">
      <button type="button" data-step="-1" ${label('Tecnologia anterior', 'Previous technology')}>${icon('down')}</button>
      <span class="deck-count" aria-hidden="true"></span>
      <span class="deck-live sr-only" aria-live="polite"></span>
      <button type="button" data-step="1" ${label('Próxima tecnologia', 'Next technology')}>${icon('down')}</button>
    </div>
  </div>`
}
