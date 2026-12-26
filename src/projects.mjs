const repo = 'https://github.com/htr-costa/streamers-best-friend-releases'
const seatlyDemo = 'https://seatly-demo.vercel.app/'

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
    links: [[repo, 'Repositório', 'Repository']],
    sections: [
      {
        title: ['Do clipe ao vídeo vertical', 'From stream clip to vertical video'],
        copy: [
          [
            'Depois de importar o clipe, o usuário delimita a área da webcam e escolhe o layout que prefere. O vídeo já sai em 1080 × 1920. No editor integrado, dá para cortar trechos na linha do tempo e adicionar trilhas sonoras, efeitos, GIFs, textos e legendas.',
            'Once you import a clip, you select the webcam area and choose a layout. The app exports a 1080 × 1920 video. You can also use the built-in editor to trim footage on the timeline and add music, effects, GIFs, text and captions.'
          ],
          [
            'O app ainda está em desenvolvimento e não foi divulgado. Por enquanto, só os participantes do beta têm acesso. Uso o feedback que recebo deles para melhorar o editor a cada versão.',
            'The app is still in development and hasn’t been announced publicly. Only beta testers have access for now. I use their ongoing feedback to improve the editor with each release.'
          ]
        ]
      },
      {
        title: ['Exportação do arquivo final', 'Exporting the finished video'],
        copy: [
          [
            'Uso Rust e FFmpeg para montar o vídeo final. Na exportação, o FFmpeg combina a webcam e o jogo no layout escolhido, aplica os cortes e sincroniza o áudio com as imagens. O resultado é um único arquivo vertical, pronto para publicar no TikTok, no Reels ou no Shorts.',
            'I use Rust and FFmpeg to render the final video. FFmpeg combines the webcam and gameplay in the selected layout, applies the cuts and syncs the audio. The result is a single vertical video ready to share on TikTok, Reels or Shorts.'
          ]
        ]
      },
      {
        title: ['Atualizações automáticas', 'Automatic updates'],
        copy: [
          [
            'Quando sai uma versão nova, o app avisa, instala a atualização em silêncio e reabre sozinho. Ele só aceita pacotes assinados com a minha chave.',
            'When a new version is available, the app notifies you, installs the update in the background and restarts automatically. It only accepts packages signed with my key.'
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
    id: 'seatly',
    name: 'Seatly',
    icon: 'ticket',
    wide: true,
    kind: ['Componente 3D', '3D component'],
    period: ['Dez. de 2026', 'Dec 2026'],
    status: ['Abrir demo interativa', 'Open interactive demo'],
    statusLink: seatlyDemo,
    stack: ['React', 'TypeScript', 'Three.js', 'Next.js'],
    intro: [
      'Criei um seletor de assentos em 3D para sites de ingressos. Quem vai ao jogo pode explorar o estádio e ver o campo da cadeira escolhida antes de comprar.',
      'I built a 3D seat picker for ticketing sites. Fans can explore the stadium and check the view from their seat before buying a ticket.'
    ],
    video: 'seatly.mp4',
    images: [
      [
        'seatly-estadio',
        'Estádio',
        'Stadium',
        'Vista aérea do Aurora Park com o setor 311 em destaque',
        'Aerial view of Aurora Park with section 311 highlighted'
      ],
      [
        'seatly-setor',
        'Setor',
        'Section',
        'Arquibancada do setor 311 com a cadeira 8 da fileira 25 em destaque',
        'Section 311 with seat 8 in row 25 highlighted'
      ],
      [
        'seatly-vista',
        'Vista',
        'View',
        'Visão do campo a partir da cadeira 8, na fileira 25 do setor 311',
        'View of the pitch from section 311, row 25, seat 8'
      ]
    ],
    links: [
      [seatlyDemo, 'Testar a demo', 'Try the demo'],
      ['https://github.com/htr-costa/Seatly', 'Repositório', 'Repository']
    ],
    sections: [
      {
        title: ['Como é assistir ao jogo daqui?', 'What’s the view like from here?'],
        copy: [
          [
            'Num mapa de assentos, duas cadeiras do mesmo preço parecem iguais. No Seatly, a câmera sai da vista aérea, passa pela arquibancada e chega à altura dos olhos de quem está sentado. Dá para olhar para os dois gols e comparar a vista de outros lugares.',
            'On a seating chart, two seats at the same price can look identical. In Seatly, the camera moves from a bird’s-eye view of the stadium down to eye level in the stands. You can look toward either goal and compare the view from different seats.'
          ],
          [
            'Criei o Aurora Park para demonstrar esse percurso. O estádio, os times e os preços são fictícios.',
            'I designed Aurora Park for the demo. The stadium, teams and prices are fictional.'
          ]
        ]
      },
      {
        title: ['Integração com a loja', 'How it fits into a ticket shop'],
        copy: [
          [
            'Desenvolvi o Seatly como um componente React. A loja informa os dados do evento, os preços e os lugares disponíveis. Quando o torcedor confirma a escolha, o componente devolve os assentos e seus valores. A loja cuida do pagamento e da emissão dos ingressos.',
            'I built Seatly as a React component. The shop supplies event details, prices and seat availability. When the fan confirms their choice, Seatly returns the selected seats and prices. The shop handles payment and issues the tickets.'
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
    period: ['Fev. 2026 – jun. 2026', 'Feb 2026 – Jun 2026'],
    status: [
      'Projeto acadêmico · Código público para consulta',
      'Academic project · Publicly readable code'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Jest', 'Figma'],
    intro: [
      'Desenvolvi junto de uma equipe ágil na Agência Experimental de Engenharia de Software uma plataforma para o Instituto Amores Fati. Nela, os alunos se inscrevem em cursos e montam seus currículos ao mesmo tempo que empresas publicam vagas e encontram candidatos.',
      'I worked on an agile team at the Experimental Software Engineering Agency (AGES) to build a platform for Instituto Amores Fati. Students can enroll in courses and build their résumés, while employers can post jobs and find candidates.'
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
        title: ['Minha participação no projeto', 'My role in the project'],
        copy: [
          [
            'Comecei desenhando os protótipos da plataforma no Figma. Em paralelo, participei da modelagem do banco de dados, discutindo com a equipe como organizar e relacionar as informações do sistema.',
            'I started by prototyping the platform in Figma. At the same time, I helped design the database, working with the team to decide how to organize the data and define relationships between records.'
          ],
          [
            'Na etapa de desenvolvimento, implementei o fluxo completo de login na interface, incluindo a escolha do tipo de cadastro e a recuperação de senha.',
            'I then built the full sign-in flow on the frontend, including account type selection and password recovery.'
          ],
          [
            'Depois, ajudei a equipe a criar o editor de currículos dos alunos. Fiquei responsável por integrar o vídeo de apresentação ao currículo, tanto no front-end quanto no back-end.',
            'Next, I helped the team build the student résumé editor. I implemented video introductions across the frontend and backend.'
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
    period: ['Jul. 2025 – dez. 2025', 'Jul 2025 – Dec 2025'],
    status: ['Projeto acadêmico concluído', 'Completed academic project'],
    stack: ['React Native', 'React', 'TypeScript', 'Python', 'Figma'],
    intro: [
      'Trabalhei junto de uma equipe de 16 pessoas no Taskee, um aplicativo de gamificação voltado para eventos, com objetivo de aumentar o engajamento de participantes através de desafios interativos, tarefas e disputas por ranking.',
      'I worked on a team of 16 building Taskee, an app designed to get people more involved at events through interactive challenges, tasks and a competitive leaderboard.'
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
        title: ['Meu primeiro projeto na AGES', 'My first project at AGES'],
        copy: [
          [
            'Foi no Taskee que usei o Figma e o React Native pela primeira vez. Ajudei a equipe a prototipar o aplicativo e depois desenvolvi as telas de login e de entrada nos eventos por código.',
            'Taskee was my first experience with Figma and React Native. I helped prototype the app, then built the screens participants use to sign in and join an event with a code.'
          ],
          [
            'Também criei quatro componentes reutilizáveis para o design system da equipe. Eles aparecem nos desafios, nas perguntas e respostas e no ranking. Na programação do evento, integrei a lista de refeições à API.',
            'I also built four reusable components for the team’s design system, covering tasks, questions, answers and the leaderboard. I connected the meal schedule to the event API.'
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
