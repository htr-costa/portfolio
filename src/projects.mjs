const repo = 'https://github.com/htr-costa/streamers-best-friend-releases'
const ages = 'https://github.com/amores-fati'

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
      'Na AGES, desenvolvemos uma plataforma que conecta alunos, cursos, empresas e vagas. Trabalhei no acesso à conta e no vídeo de apresentação do currículo.',
      'At AGES, we built a platform that connects students with courses, employers and jobs. I worked on account access and video introductions for résumés.'
    ],
    links: [
      [ages, 'Organização no GitHub', 'GitHub organization'],
      [
        ages + '/hub-frontend/commit/c4fe217384f1c9a3776ddb985e17c627a5ed7af6',
        'Código do formulário',
        'Form changes'
      ],
      [
        ages + '/hub-backend/commit/c8ad521216b404caadee1d230267aee5fb747fa5',
        'Código da API',
        'API changes'
      ],
      [
        ages + '/hub-frontend/commits?author=htr-costa',
        'Meus commits no front-end',
        'My frontend commits'
      ],
      [ages + '/hub-backend/commits?author=htr-costa', 'Meus commits no back-end', 'My backend commits'],
      [ages + '/hub-frontend/blob/main/README.md', 'README.md do front-end', 'Frontend README.md'],
      [ages + '/hub-backend/blob/main/README.md', 'README.md do back-end', 'Backend README.md']
    ],
    sections: [
      {
        title: ['O que construímos em equipe', 'What we built as a team'],
        copy: [
          [
            'O aluno cria um perfil, monta o currículo e se inscreve em cursos. As empresas publicam vagas. A equipe de administração gerencia a plataforma em um painel próprio.',
            'Students can set up a profile, build a résumé and enroll in courses. Companies post jobs, and administrators manage the platform from a dedicated dashboard.'
          ]
        ]
      },
      {
        title: ['O que eu fiz', 'My contributions'],
        copy: [
          [
            'Desenvolvi as telas responsivas de login, escolha do tipo de cadastro e recuperação de senha. Criei cinco componentes reutilizáveis para esses fluxos.',
            'I built responsive screens for signing in, choosing an account type and resetting a password. I created five reusable components for these flows.'
          ],
          [
            'Implementei o vídeo de apresentação no currículo, do banco de dados ao formulário. Cuidei da regra de domínio, da validação da URL, dos endpoints, da documentação no Swagger e dos testes unitários.',
            'I implemented résumé video introductions from the database through to the form. I handled the domain logic, URL validation, endpoints, Swagger documentation and unit tests.'
          ],
          [
            'Também fiz mais de sete protótipos no Figma que ajudaram a equipe a definir os fluxos.',
            'I also made more than seven Figma prototypes that helped the team work out the user flows.'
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
      'Meu primeiro projeto na AGES. Em uma equipe de 16 pessoas, desenvolvemos um app que transforma tarefas de eventos em desafios com ranking.',
      'My first project at AGES. I worked on a team of 16 to turn event activities into challenges with a leaderboard.'
    ],
    links: [
      ['https://tools.ages.pucrs.br/taskee', 'Ver na AGES', 'View on AGES'],
      [
        'https://tools.ages.pucrs.br/taskee/taskee_wiki/-/wikis/Arquitetura',
        'Wiki de arquitetura',
        'Architecture wiki'
      ]
    ],
    sections: [
      {
        title: ['O que construímos em equipe', 'What we built as a team'],
        copy: [
          [
            'Quem participa recebe tarefas no celular, envia fotos para comprovar que as cumpriu e acompanha o ranking. Quem organiza cria as tarefas e modera os envios em um painel na web.',
            'Participants get tasks on their phones, submit photos as proof and follow the leaderboard. Organizers create tasks and review submissions in a web dashboard.'
          ]
        ]
      },
      {
        title: ['O que eu fiz', 'My contributions'],
        copy: [
          [
            'Implementei as telas de login e de entrada pelo código do evento a partir dos protótipos no Figma. Também fiz a listagem de atividades de alimentação.',
            'I built the sign-in and event code screens from the Figma prototypes. I also implemented the list of food-related activities.'
          ],
          [
            'Criei quatro componentes do design system e suas variações para tarefas, respostas de tarefas, perguntas e ranking.',
            'I created four design system components and their variants for tasks, task responses, questions and the leaderboard.'
          ],
          [
            'Participei do planejamento das sprints, das reuniões diárias, das retrospectivas e das revisões de código.',
            'I took part in sprint planning, daily stand-ups, retrospectives and code reviews.'
          ]
        ]
      }
    ]
  }
]
