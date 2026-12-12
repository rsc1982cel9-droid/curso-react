## O desafio

Juntar tudo: o front React conversando com a **sua** API. Cada pessoa cria a conta, faz login e vê só as próprias tarefas — salvas no banco de dados.

```txt
┌─────────────── navegador ───────────────┐        ┌──────────── servidor ────────────┐
│  React (Vite :5173)                     │  HTTP  │  Express (:3333)                 │
│  TanStack Query ── cliente api() ───────┼───────▶│  /auth  /tarefas  ── Prisma ── 🗄 │
│  AuthContext (token no localStorage)    │◀───────┼  JSON + status                   │
└─────────────────────────────────────────┘        └──────────────────────────────────┘
```

## Estrutura do front

```txt
web/src/
├── api/
│   ├── cliente.ts        api<T>(), ErroApi, token
│   ├── auth.ts           authApi
│   ├── tarefas.ts        tarefasApi
│   └── tipos.ts
├── contexts/AuthContext.tsx
├── hooks/useTarefas.ts   useQuery/useMutation (com otimismo)
├── components/           RotaProtegida, Campo
├── pages/                Entrar (login/cadastro), Tarefas
└── main.tsx              QueryClient + AuthProvider + rotas
```

## Rodando

```powershell
# terminal 1: a API (projeto 07)
cd projetos/07-api-tarefas/solucao
npm install
Copy-Item .env.example .env
npx prisma migrate dev
npm run dev
```

```powershell
# terminal 2: o front
cd projetos/08-full-stack/web
npm install
Copy-Item .env.example .env
npm run dev
```

Abra `http://localhost:5173`, crie uma conta e use o app.

> 💡 Abra **F12 → Network** e veja cada requisição com o cabeçalho `Authorization`. Depois, abra o app em uma janela anônima, crie outra conta e confirme que uma pessoa não vê as tarefas da outra.

:::desafio Extra
Adicione edição do texto da tarefa (duplo clique) usando o `useAtualizarTarefa` e uma página `/perfil` (protegida) que mostra os dados de `/auth/eu` e permite trocar a senha.
:::fim
