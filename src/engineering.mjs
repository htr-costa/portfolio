export const engineering = {
  'streamers-best-friend': {
    title: ['Por dentro do aplicativo', 'Inside the app'],
    steps: [
      [
        'React + TypeScript',
        'A interface reúne a seleção da webcam, a prévia vertical e a linha do tempo.',
        'The interface brings together webcam selection, the vertical preview and the timeline.'
      ],
      [
        'Tauri + Rust',
        'O Tauri conecta o editor em React ao código em Rust que controla a exportação no Windows.',
        'Tauri connects the React editor to the Rust code that manages exports on Windows.'
      ],
      [
        'FFmpeg',
        'Monto o arquivo em 1080 × 1920 com os cortes, os textos e o áudio escolhidos no editor.',
        'I render a 1080 × 1920 file with the cuts, text and audio selected in the editor.'
      ]
    ]
  },
  motagustavo: {
    title: ['Como construí o site', 'How I built the site'],
    steps: [
      [
        'Astro + TypeScript',
        'Estruturei a trajetória por paradas e criei uma composição própria para a tela do celular.',
        'I structured the timeline around individual stops and designed a separate layout for phones.'
      ],
      [
        'GSAP',
        'Trabalhei o movimento entre as paradas da linha do tempo, com navegação por arraste e teclado.',
        'I worked on the motion between timeline stops, with drag and keyboard navigation.'
      ],
      [
        'Cloudflare',
        'Publiquei o site na Cloudflare. Para trocar as fotos, rodo meus scripts de tratamento de imagem.',
        'I deployed the site on Cloudflare. I run my own image processing scripts whenever I replace photos.'
      ]
    ]
  },
  seatly: {
    title: ['Como construí o estádio', 'How I built the stadium'],
    steps: [
      [
        'TypeScript',
        'Gero as arquibancadas e a posição de cada cadeira a partir da configuração de anéis, setores e fileiras.',
        'I generate the stands and seat positions from a configuration that describes tiers, sections and rows.'
      ],
      [
        'Three.js + React Three Fiber',
        'Uso três níveis de detalhe para as cadeiras. Só as mais próximas da câmera ganham o modelo completo, com assento e encosto moldados.',
        'I use three levels of detail for the seats. Only those closest to the camera get the full model with a molded seat and backrest.'
      ],
      [
        'Next.js + React',
        'Na demo, dá para escolher o lugar por toque, mouse ou teclado. Se o navegador não tiver WebGL, o seletor exibe uma lista de setores e assentos.',
        'The demo supports touch, mouse and keyboard navigation. In browsers without WebGL, the picker shows a list of sections and seats.'
      ]
    ]
  },
  'amores-fati': {
    title: ['Arquitetura da plataforma', 'Platform architecture'],
    steps: [
      [
        'Next.js + React',
        'A interface reúne as áreas de alunos, empresas e administradores.',
        'The web app has separate areas for students, employers and administrators.'
      ],
      [
        'NestJS',
        'A API usa arquitetura hexagonal para separar as regras de negócio do acesso ao banco e das rotas HTTP.',
        'The API uses hexagonal architecture to keep business rules independent of database access and HTTP routes.'
      ],
      [
        'PostgreSQL + TypeORM',
        'O banco relaciona os perfis dos usuários aos cursos, currículos e vagas.',
        'The database links user profiles to courses, résumés and job openings.'
      ]
    ]
  },
  taskee: {
    title: ['Como o app e o painel se conectam', 'How the app and dashboard connect'],
    steps: [
      [
        'React Native + Expo',
        'O aplicativo concentra os desafios e o ranking de cada evento.',
        'Participants use the mobile app to take on challenges and follow the leaderboard.'
      ],
      [
        'React + TypeScript',
        'No painel web, os organizadores criam tarefas e avaliam as fotos enviadas.',
        'Organizers use the web dashboard to create tasks and review photo submissions.'
      ],
      [
        'FastAPI + Firebase',
        'O app e o painel compartilham uma API em Python. O Firebase cuida da autenticação, dos dados e das fotos.',
        'The app and dashboard share a Python API. Firebase handles sign-in, data storage and photos.'
      ]
    ]
  }
}
