# ⚛️ Curso React — do zero ao avançado

Curso prático, em português, que vai do primeiro HTML até um app full stack publicado com **React, TypeScript, Node.js e Next.js**. Pouca teoria, muito código: aulas curtas, playground ao vivo no navegador e **um projeto no fim de cada módulo**.

👉 **Acesse o curso online:** https://rsc1982cel9-droid.github.io/curso-react/

## A trilha

| # | Módulo | Projeto |
|---|---|---|
| 00 | 🛠️ Preparando o ambiente | Seu primeiro repositório |
| 01 | 🎨 HTML e CSS | Portfólio pessoal responsivo |
| 02 | 🟨 JavaScript essencial | Calculadora de gastos no terminal |
| 03 | 🌐 JavaScript no navegador | Lista de tarefas + busca de séries |
| 04 | 🔷 TypeScript | Lista de tarefas tipada |
| 05 | ⚛️ React: fundamentos | Jogo da memória |
| 06 | 🧭 React intermediário | Catálogo de séries com rotas e favoritos |
| 07 | 🟩 Node.js e APIs | API de tarefas com autenticação |
| 08 | 🔗 Full stack | Gerenciador de tarefas full stack |
| 09 | 🧪 React avançado | Estado global, performance e testes |
| 10 | 🚀 Next.js e deploy | Finanças: projeto final publicado online |

O andamento de cada versão está no [CHANGELOG](CHANGELOG.md).

## Rodar no seu computador

Precisa do [Node.js](https://nodejs.org) (versão LTS).

```bash
git clone https://github.com/rsc1982cel9-droid/curso-react.git
cd curso-react
npm start          # abre em http://localhost:5500
```

## Estrutura

```
index.html            site do curso (uma página só)
assets/               estilos e JavaScript do site
conteudo/             as aulas, em Markdown — uma pasta por módulo
projetos/             código inicial e solução de cada projeto
scripts/build.mjs     transforma conteudo/ em assets/js/dados.js
```

Editou ou criou uma aula em `conteudo/`? Rode `npm run build` para atualizar o site.

## Licença

[MIT](LICENSE)
