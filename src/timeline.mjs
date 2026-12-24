import { job } from './profile.mjs'
import { projects } from './projects.mjs'

const academicWork = [
  {
    id: 'amores-fati',
    highlights: ['Next.js', 'NestJS', 'PostgreSQL'],
    summary: [
      'Ajudei a modelar o banco de dados, implementei o fluxo de login e integrei o vídeo de apresentação ao currículo dos alunos.',
      'I helped design the database, built the sign-in flow and added video introductions to student résumés.'
    ]
  },
  {
    id: 'taskee',
    highlights: ['React Native', 'TypeScript'],
    summary: [
      'No app de eventos, desenvolvi as telas de login e de entrada por código. Também criei quatro componentes para o design system da equipe.',
      'I built the screens participants use to sign in and join an event with a code. I also created four components for the team’s design system.'
    ]
  }
]

const fork = `<svg viewBox="0 0 60 42" fill="none" aria-hidden="true">
  <path d="M0 37 A31 31 0 0 1 31 6 H60" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" pathLength="1"/>
</svg>`
const arrow = `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
  <path d="M4 16 16 4M5 4H16V15" stroke="currentColor" stroke-width="1.8"/>
</svg>`

export function timeline({ text, heading, stack, icon }) {
  function milestone(period, label, title, body, id) {
    return `<li ${id ? `id="${id}"` : 'class="branch"'}>
      <div class="stamp">${period}<span class="category">${label}</span></div>
      <div class="track" aria-hidden="true">${id ? '' : fork}<i></i></div>
      <div class="milestone"><h3>${title}</h3>${body}</div>
    </li>`
  }

  function project({ id, highlights, summary }) {
    const { name, period } = projects.find((item) => item.id === id)
    return milestone(
      text(...period),
      'AGES · PUCRS',
      `<a href="#${id}" data-project="${id}" aria-haspopup="dialog">${name} ${arrow}</a>`,
      `<p>${text(...summary)}</p>${stack(highlights)}`
    )
  }

  const experience = milestone(
    text('Dez. 2026 – atual', 'Dec 2026 – present'),
    text('Experiência', 'Experience'),
    text('Estagiário de TI', 'IT Intern'),
    `<div class="org">Brigada Militar do Rio Grande do Sul</div>
     <div class="sub">${text('Setor de convênios do Comando Geral', 'General Command · Grant Management Division')}</div>
     ${job.map((row) => `<p>${text(...row)}</p>`).join('')}
     ${stack(['PHP', 'JavaScript'])}`,
    'experiencia'
  )
  const education = milestone(
    text('Fev. 2024', 'Feb 2024'),
    text('Início da graduação', 'Started university'),
    text('Engenharia de Software', 'Software Engineering'),
    `<div class="org">PUCRS · ${text('Bacharelado', 'Bachelor’s degree')}
       <span class="progress">${text('Em andamento', 'In progress')}</span>
     </div>
     <div class="sub">${text('Conclusão prevista para junho de 2028', 'Expected graduation in June 2028')}</div>
     <p>${text(
       'Durante a graduação, trabalhei no Taskee e no Amores Fati com alunos de outros semestres na AGES, a Agência Experimental de Engenharia de Software da PUCRS.',
       'As part of my degree, I worked on Taskee and Amores Fati with students from different years at AGES, the university’s experimental software engineering agency.'
     )}</p>`,
    'formacao'
  )

  return `<section class="wrap block timeline" id="trajetoria">
    ${heading('Trajetória', 'Timeline')}
    <ol class="history">
      ${experience}
      ${academicWork.map(project).join('')}
      ${education}
    </ol>
    <div class="spoken">
      <h3>${icon('globe')}${text('Idiomas', 'Languages')}</h3>
      <ul>
        <li><strong>${text('Português', 'Portuguese')}:</strong> ${text('Nativo', 'Native')}</li>
        <li><strong>${text('Inglês', 'English')}:</strong> ${text('Avançado (leitura técnica)', 'Advanced (technical reading)')}</li>
      </ul>
    </div>
  </section>`
}
