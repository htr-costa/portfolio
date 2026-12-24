const repo = 'https://github.com/htr-costa/streamers-best-friend-releases'

export const projects = [
  {
    id: 'streamers-best-friend',
    name: "Streamer's Best Friend",
    icon: 'video',
    kind: ['App para Windows', 'Windows app'],
    period: ['Desde nov. de 2026', 'Since Nov 2026'],
    status: ['Em desenvolvimento · v0.8.0', 'In development · v0.8.0'],
    stack: ['Tauri', 'Rust', 'React', 'TypeScript', 'FFmpeg'],
    intro: [
      'Um amigo passava horas recortando clipes de live. Criei um app que coloca a câmera em cima e o jogo embaixo, no formato de TikTok, Reels e Shorts.',
      'A friend spent hours reframing clips from his streams. I built a Windows app that puts his webcam above the gameplay, ready for TikTok, Reels and Shorts.'
    ],
    images: [
      [
        'editor',
        'Editor',
        'Editor',
        'Editor com prévia vertical e linha do tempo',
        'Editor with a vertical preview and timeline'
      ],
      [
        'camera',
        'Câmera',
        'Webcam',
        'Seleção da webcam no clipe original',
        'Selecting the webcam area in the original clip'
      ],
      [
        'resultado',
        'Resultado',
        'Export',
        'Vídeo vertical com câmera acima do jogo',
        'Vertical export with the webcam above the gameplay'
      ]
    ],
    links: [
      [repo, 'Versões no GitHub', 'GitHub releases'],
      [repo + '/blob/main/README.md', 'Ler README.md', 'Read README.md']
    ],
    sections: [
      {
        title: ['Do clipe ao vídeo vertical', 'From stream clip to vertical video'],
        copy: [
          [
            'Ele arrasta o clipe para o app e marca a área da webcam. O vídeo já sai em 1080 × 1920. Se quiser ajustar alguma coisa, pode cortar trechos na linha do tempo, inserir textos e legendas ou adicionar música.',
            'He drops a clip into the app and marks the webcam area. That’s enough to export a 1080 × 1920 video. For finer edits, he can trim the clip on a timeline, add text and captions, or bring in music.'
          ],
          [
            'Ainda não divulguei o app. Por enquanto, esse amigo é a única pessoa que usa e testa o que eu faço. Foi vendo como ele edita que descobri quais etapas valia a pena simplificar.',
            'I haven’t announced the app yet. So far, that friend is my only user and tester. Watching him edit showed me which steps were worth simplifying.'
          ]
        ]
      },
      {
        title: ['A prévia e o arquivo final', 'Matching the preview to the export'],
        copy: [
          [
            'Desenho a prévia em TypeScript. Na exportação, uso Rust e FFmpeg para montar o vídeo. Os dois lados calculam a posição de cada elemento. Para garantir que o resultado fique igual ao que aparece no editor, testo os dois cálculos com os mesmos valores.',
            'I draw the preview in TypeScript and assemble the final video in Rust with FFmpeg. Both sides calculate where each element goes. I run the same inputs through both sets of calculations to make sure the export matches the editor.'
          ]
        ]
      },
      {
        title: ['Meu primeiro atualizador para Windows', 'Shipping my first Windows app'],
        copy: [
          [
            'Quando sai uma versão nova, o app avisa, instala a atualização em silêncio e reabre sozinho. Ele só aceita pacotes assinados com a minha chave.',
            'The app lets the user know when an update is ready, installs it quietly and restarts on its own. It only accepts packages signed with my key.'
          ],
          [
            'Depois que publico uma versão, o GitHub ainda pode servir a anterior por alguns minutos. Fiz o script de lançamento esperar até o endereço de download responder com a versão nova.',
            'For a few minutes after a release, GitHub can still serve the previous version. I made the release script wait until the download URL returns the new one.'
          ]
        ]
      }
    ]
  },
  {
    id: 'motagustavo',
    name: 'motagustavo.com',
    icon: 'globe',
    kind: ['Site', 'Website'],
    period: ['Nov. e dez. de 2026', 'Nov–Dec 2026'],
    status: ['No ar · Código privado', 'Live · Private source code'],
    stack: ['Astro', 'TypeScript', 'GSAP', 'Cloudflare'],
    intro: [
      'Desenhei, desenvolvi e publiquei o portfólio de Gustavo Mota, estudante de Jornalismo e comunicador de games.',
      'I designed, built and launched a portfolio for Gustavo Mota, a journalism student who covers gaming.'
    ],
    images: [
      [
        'motagustavo',
        'Página inicial',
        'Homepage',
        'Página inicial do portfólio de Gustavo Mota',
        'Gustavo Mota’s portfolio homepage'
      ]
    ],
    links: [['https://motagustavo.com', 'Visitar o site', 'Visit the site']],
    sections: [
      {
        title: ['Uma história que começa em 2013', 'A story that starts in 2013'],
        copy: [
          [
            'Depois da primeira versão, refiz o site do zero. Para contar a trajetória do Gustavo, criei uma linha do tempo que começa no canal de games dele e passa por equipes de esports, jornal e rádio.',
            'After the first version, I started over from scratch. I built an interactive timeline that follows Gustavo from his gaming channel through his work with esports teams, a newspaper and radio.'
          ],
          [
            'Dá para arrastar a linha de uma parada à outra ou percorrer a história pelo teclado.',
            'You can drag the timeline from one stop to the next or step through the story with a keyboard.'
          ]
        ]
      },
      {
        title: ['Outra composição no celular', 'A separate mobile layout'],
        copy: [
          [
            'Desenhei uma versão própria para o celular. Também escrevi scripts para tratar as fotos. Assim, consigo trocar as imagens sem abrir um editor.',
            'I designed a separate layout for phones. I also wrote scripts to process the photos, so I can swap in a new image without opening an editor.'
          ]
        ]
      }
    ]
  },
  {
    id: 'amores-fati',
    name: 'Amores Fati',
    icon: 'branch',
    kind: ['Equipe · AGES', 'Team project · AGES'],
    period: ['1º semestre de 2026', 'First half of 2026'],
    status: [
      'Projeto acadêmico · Código público para consulta',
      'Academic project · Publicly readable code'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Jest'],
    intro: [
      'Na AGES, desenvolvemos uma plataforma para o Instituto Amores Fati. Nela, os alunos se inscrevem em cursos e montam seus currículos. As empresas publicam vagas.',
      'At AGES, we built a platform for Instituto Amores Fati where students can enroll in courses and build résumés, and employers can post jobs.'
    ],
    images: [
      [
        'amores-login',
        'Login',
        'Sign-in',
        'Login do Amores Fati com opções de cadastro, recuperação de senha e informações de acessibilidade',
        'Amores Fati sign-in page with registration, password recovery and accessibility information'
      ],
      [
        'amores-cursos',
        'Cursos',
        'Courses',
        'Área do aluno com cursos disponíveis, próximas turmas e acesso ao currículo',
        'Student dashboard with available courses, upcoming classes and a link to the résumé'
      ],
      [
        'amores-empresa',
        'Cadastro',
        'Registration',
        'Cadastro de empresa com dados da organização e do responsável pela conta',
        'Employer registration form with company and account owner details'
      ],
      [
        'amores-vagas',
        'Vagas',
        'Jobs',
        'Painel da empresa com busca, filtros e opção de cadastrar a primeira vaga',
        'Employer dashboard with search, filters and an option to post the first job'
      ]
    ],
    links: [
      ['https://tools.ages.pucrs.br/sistema-amores-fati/wiki/-/wikis/home', 'Wiki', 'Wiki'],
      ['https://github.com/amores-fati', 'Repositório', 'Repository']
    ],
    sections: [
      {
        title: ['Da interface ao banco de dados', 'From the interface to the database'],
        copy: [
          [
            'Comecei no Figma, com os protótipos de acesso à plataforma. Depois, desenvolvi as telas de login, escolha do tipo de cadastro e recuperação de senha em React.',
            'I started by prototyping the sign-in experience in Figma. I then built the React screens for signing in, choosing an account type and resetting a password.'
          ],
          [
            'Na edição do currículo, trabalhei tanto no front-end quanto no back-end. Implementei a opção de incluir um vídeo de apresentação e participei das decisões da equipe sobre a modelagem do banco de dados.',
            'I worked on both the frontend and backend of the résumé editor. I added support for video introductions and helped the team design the database.'
          ]
        ]
      }
    ]
  },
  {
    id: 'taskee',
    name: 'Taskee',
    icon: 'cup',
    kind: ['Equipe · AGES', 'Team project · AGES'],
    period: ['2025', '2025'],
    status: ['Projeto acadêmico concluído', 'Completed academic project'],
    stack: ['React Native', 'React', 'TypeScript', 'Figma'],
    intro: [
      'No meu primeiro projeto na AGES, trabalhei com uma equipe de 16 pessoas em um app que transforma atividades de eventos em desafios. Os participantes enviam fotos e disputam posições no ranking.',
      'For my first project at AGES, I worked on a team of 16 building an app that turns event activities into challenges. Participants submit photos and compete for a place on the leaderboard.'
    ],
    gallery: 'phones',
    images: [
      [
        'taskee-inicio',
        'Boas-vindas',
        'Welcome',
        'Tela inicial do Taskee com as opções de criar conta e entrar',
        'Taskee welcome screen with options to create an account or sign in'
      ],
      [
        'taskee-eventos',
        'Eventos',
        'Events',
        'Lista de eventos com datas, status e botão para adicionar um evento',
        'Events list with dates, status and a button to add an event'
      ],
      [
        'taskee-codigo',
        'Código do evento',
        'Event code',
        'Entrada no evento com cinco campos para digitar o código',
        'Event sign-in screen with five spaces for the event code'
      ],
      [
        'taskee-refeicoes',
        'Alimentação',
        'Meals',
        'Aba de alimentação com o horário e o status do café da manhã',
        'Meals tab showing the breakfast schedule and status'
      ]
    ],
    links: [
      ['https://tools.ages.pucrs.br/taskee/taskee_wiki/-/wikis/home', 'Wiki', 'Wiki'],
      ['https://tools.ages.pucrs.br/taskee', 'Repositório', 'Repository']
    ],
    sections: [
      {
        title: ['Do Figma ao React Native', 'From Figma to React Native'],
        copy: [
          [
            'Ajudei a desenhar os primeiros protótipos e depois passei a desenvolver o aplicativo. Implementei o login, a entrada nos eventos por código e a integração da programação de refeições com a API.',
            'I helped design the early prototypes, then moved on to building the mobile app. I implemented sign-in, joining events by code and fetching meal schedules from the API.'
          ],
          [
            'Também criei quatro componentes reutilizáveis para o design system da equipe, usados nas tarefas, nas perguntas e respostas e no ranking.',
            'I also built four reusable components for the team’s design system, covering tasks, questions, answers and the leaderboard.'
          ]
        ],
        figure: [
          'taskee-design',
          'Design system',
          'Design system',
          'Guia visual do Taskee com paleta de cores, hierarquia da fonte Plus Jakarta Sans e cinco opções de arredondamento dos cantos',
          'Taskee style guide showing the color palette, Plus Jakarta Sans type scale and five corner radius options'
        ]
      }
    ]
  }
]
