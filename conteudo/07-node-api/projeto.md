## O desafio

Construir a **API de tarefas**: cada pessoa cria a sua conta, faz login e gerencia só as próprias tarefas. No módulo 08 o seu app React vai consumir exatamente esta API.

## As rotas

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

## Ordem sugerida

1. Servidor Express com `GET /` respondendo `{ status: "ok" }`.
2. Prisma + SQLite: schema, migração, `db.ts`.
3. Rotas de tarefas **sem** login (usuarioId fixo = 1) + Zod + middleware de erros.
4. Cadastro e login (bcrypt + JWT).
5. Middleware `autenticar` e troca do id fixo por `res.locals.usuarioId`.
6. CORS e `.env.example`.

Teste cada etapa no `requisicoes.http` antes de seguir.

## Rodando a solução

```powershell
cd projetos/07-api-tarefas/solucao
npm install
Copy-Item .env.example .env
npx prisma migrate dev
npm run dev
```

> 💡 Teste os casos de erro também: cadastro com e-mail repetido, login com senha errada, rota sem token, id de tarefa de outro usuário. Uma API boa é aquela que **erra bem**.

:::desafio Extra
Adicione o campo `prazo` (opcional) nas tarefas e a rota `GET /tarefas/resumo` que devolve `{ total, feitas, pendentes, atrasadas }`.
:::fim
