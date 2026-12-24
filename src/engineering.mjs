export const engineering = {
  'streamers-best-friend': {
    title: ['Como o vídeo é montado', 'How the export works'],
    steps: [
      [
        'React + TypeScript',
        'Na prévia, calculo o recorte da câmera e a posição das duas imagens no quadro vertical.',
        'In the preview, I calculate the webcam crop and position both images in the vertical frame.'
      ],
      [
        'Tauri + Rust',
        'No Windows, o código em Rust refaz os cálculos. Uso as mesmas entradas nos testes dos dois lados.',
        'On Windows, my Rust code repeats the calculations. Both test suites use the same inputs.'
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
  'amores-fati': {
    title: ['Arquitetura da plataforma', 'Platform architecture'],
    steps: [
      [
        'Next.js + React',
        'O App Router organiza as páginas de alunos, empresas e administradores. Os serviços usam Axios para chamar a API REST. O React Query cuida do cache das consultas.',
        'The App Router organizes pages for students, employers and administrators. A service layer calls the REST API with Axios, and React Query caches the results.'
      ],
      [
        'NestJS',
        'A API segue a arquitetura hexagonal. Os controladores HTTP chamam os casos de uso. O núcleo define as regras de negócio e os contratos que os adaptadores implementam para acessar o banco.',
        'The API uses a hexagonal architecture. HTTP controllers call use cases in the core, which defines the business rules and the interfaces that database adapters implement.'
      ],
      [
        'PostgreSQL + TypeORM',
        'A tabela users guarda os dados comuns às contas. As tabelas de alunos, empresas e administradores usam o mesmo ID para ligar cada perfil à sua conta. As migrations do TypeORM registram as mudanças no esquema.',
        'The users table stores shared account details. Separate tables for students, employers and administrators link each profile to its account by the same ID. TypeORM migrations track schema changes.'
      ]
    ]
  },
  taskee: {
    title: ['Como o app e o painel se conectam', 'How the app and dashboard connect'],
    steps: [
      [
        'React Native + Expo',
        'O Expo Router organiza as telas por arquivo. Os providers guardam o evento ativo e o tema. Os componentes compartilham cores e tipografia.',
        'Expo Router maps files to screens. Providers hold the current event and theme. Components share colors and typography.'
      ],
      [
        'React + TypeScript',
        'No painel web, o TanStack Query gerencia as chamadas à API, o cache e os estados de carregamento e erro.',
        'In the web dashboard, TanStack Query manages API calls, cached data, loading states and errors.'
      ],
      [
        'FastAPI + Firebase',
        'A API em Python separa rotas, regras de negócio e acesso aos dados. O Firestore guarda as tarefas, o Storage recebe as fotos e o Auth cuida do acesso.',
        'The Python API separates routes, business rules and data access. Firestore stores tasks, Storage holds photos and Auth manages sign-in.'
      ]
    ]
  }
}
