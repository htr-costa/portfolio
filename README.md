# Heitor Costa Grivicich

Portfólio em português e inglês. HTML estático, CSS e JavaScript, com geração em Node.js 20 ou superior. Sem dependências de instalação.

- `npm run dev` gera o site e abre o servidor em `http://127.0.0.1:4173`.
- `npm test` verifica o calendário, os projetos, os currículos e os metadados.
- `npm run build` gera `dist/`. Também dá para abrir `dist/index.html` diretamente.

Edite os textos em `src/profile.mjs`, `src/projects.mjs` e `src/render.mjs`. Os recursos estáticos ficam em `public/`.

## Cloudflare Pages

No projeto conectado ao Git, use `npm run build` e a pasta de saída `dist`. Defina `SITE_URL` com a URL pública completa quando tiver o domínio. Enquanto isso, o build usa `CF_PAGES_URL` para os links de compartilhamento.

A função `/api/activity` consulta o calendário público de `htr-costa` e guarda os resultados em cache. Se o GitHub estiver indisponível ou mudar o formato, o site mantém a cópia datada de `src/activity.json`. Para renová-la localmente, execute `npm run activity` antes do build.
