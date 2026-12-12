# Deploy: seu app no ar

Deploy é colocar o app em um servidor com endereço público. O caminho mais simples para Next.js é a **Vercel** (que criou o Next): você conecta o repositório do GitHub, e cada `git push` publica uma versão nova sozinho.

## Antes de publicar: checklist

```powershell
npm run build      # se falhar aqui, falha lá também
git status         # .env e dev.db NÃO podem aparecer
```

- ✔️ `.env` está no `.gitignore` e o `.env.example` está atualizado
- ✔️ Nenhum segredo escrito direto no código
- ✔️ `npm run build` passa sem erros

## 1. O banco na nuvem (Turso)

O arquivo `dev.db` só existe no seu computador. Em produção, use o **Turso**, um SQLite na nuvem com plano gratuito. Como usamos o adaptador libSQL, só muda a URL.

1. Crie uma conta em **turso.tech** e um banco (ex.: `financas`).
2. Copie a **URL** (`libsql://financas-seunome.turso.io`) e gere um **token**.
3. Crie as tabelas: abra o arquivo `prisma/migrations/*/migration.sql` e rode o conteúdo no console SQL do painel do Turso, ou pelo terminal:

```powershell
turso db shell financas < prisma/migrations/20261212133502_inicio/migration.sql
```

> ⚠️ Toda migration nova precisa ser aplicada no Turso também. Rode as que ainda não foram, em ordem.

## 2. O app na Vercel

1. Suba o projeto para o GitHub (`git push`).
2. Em **vercel.com**, entre com o GitHub, clique em **Add New → Project** e importe o repositório.
3. Se o projeto está numa subpasta (como no repositório do curso), preencha **Root Directory** com `projetos/10-financas/solucao`.
4. Em **Environment Variables**, adicione:

```txt
DATABASE_URL=libsql://financas-seunome.turso.io
DATABASE_AUTH_TOKEN=eyJhbGciOi...
```

5. Clique em **Deploy**. Em um ou dois minutos você recebe um endereço `https://financas-xxxx.vercel.app`. 🎉

> 💡 O `postinstall: prisma generate` do `package.json` gera o cliente do Prisma no servidor da Vercel. Cada Pull Request ganha um endereço de **preview** próprio para você testar antes de juntar na `main`.

## E os outros projetos do curso?

**SPAs com Vite** (módulos 05, 06, 08 e 09) são só arquivos estáticos, e a Vercel ou a Netlify publicam de graça. Build: `npm run build`, pasta de saída: `dist`.

Com React Router, toda URL precisa devolver o `index.html`, senão recarregar `/series/1` dá 404:

```json vercel.json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

```txt public/_redirects (Netlify)
/*  /index.html  200
```

> ⚠️ Variáveis `VITE_` são lidas **no build**. Cadastre `VITE_API_URL` no painel **antes** do deploy e faça um novo deploy se ela mudar.

**API Express** (módulo 07): use o **Render** ou o **Railway**, que rodam servidores Node.

| Campo | Valor |
|---|---|
| Build Command | `npm install` |
| Start Command | `npm start` |
| Variáveis | `DATABASE_URL`, `JWT_SECRET`, `ORIGEM_FRONT` (o endereço do front publicado, para o CORS) |

> ⚠️ Nos planos gratuitos o disco é apagado a cada deploy. Um SQLite em arquivo some junto. Para guardar dados de verdade, use um banco na nuvem (Turso, ou PostgreSQL no Neon ou no próprio Render).

## Depois do deploy

- Abra o endereço no celular e teste tudo de novo.
- Veja os **logs** no painel quando algo der errado: o erro aparece lá, não no seu terminal.
- Coloque o link no README do projeto e no seu portfólio do módulo 01. 😉

:::exercicio Seu domínio
Publique o projeto final e coloque o link no README do seu repositório, com um print da tela e a lista de tecnologias usadas.
:::dica
No README, use `![Tela do app](print.png)` para a imagem e `[Ver online](https://...)` para o link.
:::fim
