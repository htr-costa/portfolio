# Heitor Costa Grivicich

Portfólio em português e inglês com HTML estático, CSS e JavaScript. Use Node.js 22.13 ou superior.

- `npm ci --omit=optional` instala o PDF.js, usado pelo leitor de currículos.
- `npm run dev` gera o site e abre o servidor em `http://127.0.0.1:4173`.
- `npm test` verifica o calendário, os projetos, os currículos e os metadados.
- `npm run build` gera `dist/`. Também dá para abrir `dist/index.html` diretamente.

O conteúdo fica em `src/` e os arquivos estáticos em `public/`. Ao substituir os PDFs de uma página, renove também as prévias WebP em `public/resumes/`. Elas permitem ler o currículo ao abrir o HTML sem servidor.

## Cloudflare Pages

No projeto conectado ao Git, use `npm run build` e a pasta de saída `dist`. Defina `SITE_URL` com a URL pública completa quando tiver o domínio. Enquanto isso, o build usa `CF_PAGES_URL` para os links de compartilhamento.

A função `/api/activity` atualiza as contribuições anuais e o total de commits públicos indexados pelo GitHub para `author:htr-costa`. O total não inclui repositórios privados. Se a consulta falhar, a página mantém os dados locais. Para renová-los, execute `npm run activity` antes do build.
