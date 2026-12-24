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
      'Desenvolvemos uma plataforma de cursos e vagas para o Instituto Amores Fati. Trabalhei no acesso à conta, na edição do currículo e na modelagem do banco de dados.',
      'We built a course and job platform for Instituto Amores Fati. I worked on account access, the résumé editor and database design.'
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
      [
        'https://tools.ages.pucrs.br/sistema-amores-fati/wiki/-/wikis/arquitetura',
        'Wiki de arquitetura',
        'Architecture wiki'
      ],
      [
        'https://tools.ages.pucrs.br/sistema-amores-fati/wiki/-/wikis/Banco%20de%20Dados',
        'Modelo do banco de dados',
        'Database schema'
      ],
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
        title: ['Do Figma ao login', 'From Figma to sign-in'],
        copy: [
          [
            'Na plataforma, os alunos podem se inscrever em cursos e montar um currículo. As empresas publicam vagas. Para a equipe do instituto, criamos um painel de acompanhamento e relatórios em PDF.',
            'Students at Instituto Amores Fati can enroll in courses and build a résumé. Employers can post jobs. We built a dashboard and PDF reports for the institute’s staff.'
          ],
          [
            'Criei mais de sete protótipos no Figma. Depois, implementei a tela de login com cinco componentes reutilizáveis. Quando a pessoa escolhe o tipo de cadastro ou pede para recuperar a senha, o formulário muda no mesmo lugar.',
            'I made more than seven Figma prototypes, then built the sign-in screen with five reusable components. When someone chooses an account type or requests a password reset, the form changes in place.'
          ]
        ]
      },
      {
        title: [
          'O que acontece depois de “Esqueci minha senha”',
          'What happens after “Forgot password”'
        ],
        copy: [
          [
            'Na primeira versão, a tela simulava o pedido de recuperação. Liguei o formulário à API e implementei a página em que a pessoa define uma nova senha pelo link que recebe por e-mail.',
            'The first version simulated the password reset request. I connected the form to the API and built the page people reach through the email link to set a new password.'
          ],
          [
            'No back-end, trabalhei com o restante da equipe. Cada novo pedido invalida os links anteriores. O token tem prazo de validade e só o hash fica salvo no banco.',
            'I worked with the rest of the team on the backend. Each new request invalidates earlier links. Tokens expire, and the database stores only their hashes.'
          ]
        ]
      },
      {
        title: ['O vídeo no currículo do aluno', 'Adding a video to a student résumé'],
        copy: [
          [
            'Ajudei a construir a página de edição do currículo e depois assumi a inclusão do vídeo de apresentação. Adicionei o campo ao formulário, validei a URL e ajustei a API para salvar o link e devolvê-lo também na consulta do administrador. Documentei os endpoints no Swagger e escrevi testes unitários com Jest.',
            'I helped build the résumé editor, then took on video introductions. I added the form field, validated the URL and updated the API to save the link and include it when administrators retrieve a résumé. I documented the endpoints in Swagger and wrote unit tests with Jest.'
          ],
          [
            'Participei também das reuniões de modelagem do banco de dados. Com a equipe, discuti alternativas e ajudei a decidir como organizar os dados da plataforma.',
            'I also helped design the database. In team meetings, we compared options and decided together how to structure the data.'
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
      'No Taskee, quem participa de um evento cumpre desafios, envia fotos e acompanha o ranking pelo celular. Quem organiza cria as tarefas e avalia os envios em um painel web.',
      'With Taskee, event participants complete challenges, submit photos and check the leaderboard on their phones. Organizers set tasks and review submissions in a web dashboard.'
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
      ['https://tools.ages.pucrs.br/taskee', 'Ver na AGES', 'View on AGES'],
      [
        'https://tools.ages.pucrs.br/taskee/taskee_wiki/-/wikis/Arquitetura',
        'Wiki de arquitetura',
        'Architecture wiki'
      ]
    ],
    sections: [
      {
        title: ['Minhas primeiras telas em React Native', 'My first screens in React Native'],
        copy: [
          [
            'O Taskee foi meu primeiro projeto na AGES e a primeira vez que usei o Figma. Em uma equipe de 16 pessoas, ajudei a desenhar o caminho de quem participa do evento, dos primeiros esboços aos protótipos interativos.',
            'Taskee was my first project at AGES and my first time using Figma. I worked on a team of 16 and helped design the participant experience, from rough sketches to interactive prototypes.'
          ],
          [
            'Depois, passei dos protótipos interativos para o código. Implementei o login e a tela em que o participante digita o código do evento. Foi ali que aprendi a lidar com a navegação e o estado das telas no React Native.',
            'I went from interactive prototypes to building the sign-in and event code screens. That’s where I learned how to handle navigation and screen state in React Native.'
          ]
        ]
      },
      {
        title: ['A programação de refeições', 'The meal schedule'],
        copy: [
          [
            'Integrei a aba de alimentação à API do evento. A lista mostra o horário de cada refeição e indica quando ela já terminou. Também cuidei dos estados de carregamento e de erro, para que o participante soubesse se ainda estava esperando pelos dados ou se a consulta tinha falhado.',
            'I connected the meals tab to the API. Along with showing meal times and whether service had ended, I handled what participants saw while the schedule was loading or if the request failed.'
          ]
        ]
      },
      {
        title: ['Como mostrar o progresso de cada participante', 'Showing each participant’s progress'],
        copy: [
          [
            'Criei quatro componentes do design system e suas variações. O cartão de tarefa mostra se ela está pendente, em andamento ou concluída. Combinei os componentes de pergunta e resposta para exibir os dados que vinham da API.',
            'I built four design system components and their variants. The task card shows whether a task is pending, in progress or complete. I paired the question and answer components to display data from the API.'
          ],
          [
            'No ranking, destaquei a linha de quem está usando o app. Assim, dá para encontrar a própria posição e pontuação sem ler a lista inteira. O guia visual abaixo mostra as cores, a escala tipográfica em Plus Jakarta Sans e os formatos dos cantos que usamos no projeto.',
            'I highlighted the current participant’s row on the leaderboard so they could find their rank and score at a glance. The team’s style guide below shows the color palette, Plus Jakarta Sans type scale and corner radii.'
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
