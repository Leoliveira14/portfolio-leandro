# Portfólio — Leandro Luiz de Oliveira

Site estático (HTML, CSS e JavaScript, sem dependências) pronto a publicar.
Português de Portugal (padrão) + Inglês · tema escuro (padrão) + claro · responsivo.

## Estrutura
```
index.html            Página única com todas as secções
css/style.css         Estilos (tokens de cor/tipografia no topo)
js/config.js          ⚙️  Links (GitHub, LinkedIn), CV, WhatsApp, formulário
js/projects.js        📁  Lista de projetos — adicione/edite aqui
js/i18n.js            🌐  Todos os textos PT / EN
js/main.js            Lógica (idioma, tema, menu, projetos, formulário, animações)
assets/img/           Fotografia, favicon e capturas de ecrã dos projetos
assets/cv/            Coloque aqui o CV em PDF
```

## O que preencher (5 minutos)
1. **GitHub e LinkedIn** → `js/config.js` (`github`, `linkedin`). Vazios = escondidos.
2. **CV** → guarde o PDF como `assets/cv/CV-Leandro-Luiz-de-Oliveira.pdf`.
3. **Projetos** → `js/projects.js`:
   - `demo`: link publicado · `code`: link do repositório · `image`: ex. `assets/img/mp-studio.jpg`
   - Projeto 03: substitua título, descrição e links.
   - Para um projeto novo, copie um bloco `{ ... }`.
   - Confirme que as descrições dos sites MP Studio Fitness e Japa Portugal estão corretas.
4. **Formulário de contacto**
   - Crie conta gratuita em https://formspree.io → "New form" → copie o endpoint
     (`https://formspree.io/f/xxxxxxx`) para `formEndpoint` em `js/config.js`.
   - Sem endpoint, o formulário abre o email do visitante com a mensagem preenchida.

## Ver localmente
Abra `index.html` no navegador (duplo clique) — ou, para testar o formulário:
`npx serve .` ou `python -m http.server`.

## Publicar (grátis)
- **Netlify**: app.netlify.com → "Add new site" → "Deploy manually" → arraste esta pasta.
- **GitHub Pages**: crie um repositório, envie os ficheiros, Settings → Pages → branch `main`.
- **Vercel**: importe o repositório, sem configuração.

Depois de publicar, descomente a linha `<link rel="canonical">` em `index.html`
e coloque o domínio final.
