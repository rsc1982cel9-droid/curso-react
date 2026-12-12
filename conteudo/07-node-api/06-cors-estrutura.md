# CORS, configuração e a estrutura final da API

## CORS: por que o navegador bloqueia?

Seu front roda em `http://localhost:5173` e a API em `http://localhost:3333`. Portas diferentes = **origens diferentes**. Por segurança, o navegador só deixa o JavaScript ler a resposta se a API disser que aquela origem é permitida.

```txt
Access to fetch at 'http://localhost:3333/tarefas' from origin 'http://localhost:5173'
has been blocked by CORS policy  😱
```

A solução fica **na API**:

```powershell
npm install cors
npm install -D @types/cors
```

```ts
import cors from "cors";
app.use(cors({ origin: env.ORIGEM_FRONT })); // ex.: "http://localhost:5173"
```

> 💡 CORS é uma regra do **navegador**. O REST Client, o curl e outros servidores não são afetados — por isso a API "funciona no teste" e falha no React.

## Validando o .env na inicialização

Melhor o servidor não subir do que subir com configuração errada:

```ts src/env.ts
import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(16, "JWT_SECRET precisa ter pelo menos 16 caracteres"),
  PORT: z.coerce.number().default(3333),
  ORIGEM_FRONT: z.string().default("http://localhost:5173"),
});

export const env = schema.parse(process.env);
```

## Tipando `res.locals`

```ts src/tipos.d.ts
declare global {
  namespace Express {
    interface Locals {
      usuarioId: number;
    }
  }
}
export {};
```

## A estrutura final

```txt
api-tarefas/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── app.ts               cria o express, middlewares e rotas
│   ├── server.ts            só o app.listen (separado para facilitar testes)
│   ├── env.ts               variáveis de ambiente validadas
│   ├── db.ts                cliente do Prisma
│   ├── erros.ts             classe ErroHttp
│   ├── schemas.ts           esquemas Zod
│   ├── tipos.d.ts
│   ├── middlewares/
│   │   ├── autenticar.ts
│   │   └── erros.ts
│   └── rotas/
│       ├── auth.ts
│       └── tarefas.ts
├── .env.example
├── prisma.config.ts
├── requisicoes.http
└── package.json
```

## Checklist de segurança da sua API

- ✅ Senhas com hash (bcrypt), nunca em texto.
- ✅ Todo dado de entrada validado (Zod).
- ✅ Toda consulta filtrada pelo usuário logado.
- ✅ Segredos no `.env`, fora do Git.
- ✅ Respostas de erro que não vazam detalhes internos (o `console.error` fica só no servidor).
- ✅ CORS liberado só para o seu front.

> 💡 Próximos passos que você vai encontrar no mercado: limite de requisições (`express-rate-limit`), cabeçalhos de segurança (`helmet`), logs estruturados (`pino`) e documentação (Swagger/OpenAPI).

:::exercicio Rota de saúde
Adicione `GET /saude` que faz uma consulta simples no banco (`await db.usuario.count()`) e responde `{ status: "ok", usuarios: N, horario: "..." }`. Serviços de hospedagem usam rotas assim para saber se a API está viva.
:::solucao
```ts
app.get("/saude", async (_req, res) => {
  const usuarios = await db.usuario.count();
  res.json({ status: "ok", usuarios, horario: new Date().toISOString() });
});
```
:::fim
