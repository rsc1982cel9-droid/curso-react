## O desafio

O projeto final junta tudo do curso em um app **completo e publicado**: um controle financeiro pessoal. Você registra entradas e saídas, navega pelos meses e vê para onde o dinheiro foi.

```txt
┌──────────────────── Next.js (um projeto só) ────────────────────┐
│  page.tsx (Server)  ── await listarTransacoes() ──┐             │
│     ├── Resumo, Lista, Gastos (Server)            │   Prisma    │
│     ├── BotaoExcluir (Client) ── Server Action ───┼──▶  🗄      │
│     └── FormTransacao (Client) ── Server Action ──┘  libSQL     │
│  /api/transacoes (Route Handler) ── JSON                        │
└─────────────────────────────────────────────────────────────────┘
          local: file:./dev.db          produção: Turso + Vercel
```

## Estrutura

```txt
solucao/
├── prisma/schema.prisma        model Transacao
├── prisma.config.ts
└── src/
    ├── app/
    │   ├── layout.tsx          fonte, metadados, lang pt-BR
    │   ├── page.tsx            casca estática + <Suspense> com o Painel
    │   ├── actions.ts          criarTransacao, excluirTransacao ("use server")
    │   ├── error.tsx           tela de erro com "tentar de novo"
    │   ├── not-found.tsx
    │   └── api/transacoes/route.ts
    ├── components/             Resumo, ListaTransacoes, GastosPorCategoria,
    │                           SeletorMes, FormTransacao*, BotaoExcluir*  (*client)
    └── lib/
        ├── db.ts               PrismaClient + adaptador libSQL
        ├── dados.ts            listarTransacoes, resumir
        ├── schemas.ts          Zod (valor "1.250,90" → 125090 centavos)
        └── formato.ts          formatarReais, nomeDoMes, somarMes
```

> 💡 Dinheiro é guardado em **centavos** (número inteiro). Somar `0.1 + 0.2` em JavaScript dá `0.30000000000000004`, e com inteiros esse problema não existe.

## Rodando

```powershell
cd projetos/10-financas/solucao
npm install
Copy-Item .env.example .env
npx prisma migrate dev
npm run dev
```

Abra `http://localhost:3000`, cadastre algumas transações e troque de mês nas setas.

## Publicando

Siga a aula **Deploy**: crie o banco no Turso, aplique a migration, importe o repositório na Vercel (Root Directory = pasta do projeto) e cadastre `DATABASE_URL` e `DATABASE_AUTH_TOKEN`.

> 🎯 Rode `npm run build` antes de publicar. Na lista de rotas, `◐ /` mostra a página com **Partial Prerender**: o cabeçalho sai pronto do build e o painel chega por streaming.

:::desafio Extra
Escolha um ou mais:

- **Login** com Auth.js ou com o JWT do módulo 07 em cookie, e cada pessoa vê só as próprias transações.
- **Editar** uma transação em `/transacoes/[id]`.
- **Metas** por categoria, com aviso quando o gasto passar de 80%.
- **Exportar CSV** do mês (exercício da aula de Route Handlers).
:::fim
