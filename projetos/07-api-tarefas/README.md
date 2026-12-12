# Projeto 07 — API de tarefas com autenticação

Enunciado completo no site do curso (Módulo 07 → Projeto).

```bash
cd solucao
npm install                 # instala e gera o cliente do Prisma
cp .env.example .env        # no PowerShell: Copy-Item .env.example .env
npx prisma migrate dev      # cria o banco SQLite (dev.db)
npm run dev                 # http://localhost:3333
```

Teste as rotas com o arquivo `requisicoes.http` (extensão REST Client do VS Code).

| Método | Rota | Auth | Descrição |
|---|---|---|---|
| POST | `/auth/cadastro` | — | Cria usuário e devolve token |
| POST | `/auth/login` | — | Devolve token |
| GET | `/auth/eu` | ✅ | Dados do usuário logado |
| GET | `/tarefas?status=` | ✅ | Lista (todas, pendentes, feitas) |
| POST | `/tarefas` | ✅ | Cria |
| PATCH | `/tarefas/:id` | ✅ | Atualiza texto e/ou feita |
| DELETE | `/tarefas/:id` | ✅ | Remove |
| DELETE | `/tarefas?status=feitas` | ✅ | Limpa as feitas |

Tecnologias: Node.js, Express 5, TypeScript, Zod, Prisma 7 + SQLite, bcrypt e JWT.
