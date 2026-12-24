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
    title: ['O caminho do link de apresentação', 'How the video link travels through the app'],
    steps: [
      [
        'Next.js',
        'Adicionei videoPresentationUrl ao formulário. Verifico se a URL é completa e envio null quando o campo fica vazio.',
        'I added videoPresentationUrl to the form. I check for a full URL and send null when the field is empty.'
      ],
      [
        'NestJS',
        'Atualizei o contrato do PUT /students/me/resume e a resposta de consulta do currículo. Documentei o campo no Swagger.',
        'I updated the PUT /students/me/resume contract and the résumé response, then documented the field in Swagger.'
      ],
      [
        'PostgreSQL + Jest',
        'Passei o valor pela entidade e pelo repositório. Cobri o comportamento do serviço e do controlador com testes unitários.',
        'I wired the value through the entity and repository, then added unit tests for the service and controller.'
      ]
    ]
  },
  taskee: {
    title: ['A arquitetura da equipe', 'The team’s architecture'],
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
