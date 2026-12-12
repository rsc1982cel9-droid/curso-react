# Banco de dados com Prisma e SQLite

Dados em uma variável somem quando o servidor reinicia. Precisamos de um **banco de dados**.

- **SQLite**: banco em um único arquivo (`dev.db`). Zero instalação — perfeito para aprender. Em produção você troca por PostgreSQL mudando poucas linhas.
- **Prisma**: um **ORM** — você descreve as tabelas em um arquivo e usa o banco com funções TypeScript tipadas, sem escrever SQL na mão.

## Instalar

```powershell
npm install @prisma/client @prisma/adapter-better-sqlite3
npm install -D prisma
```

## 1. Configuração

```ts prisma.config.ts
import { defineConfig, env } from "prisma/config";

process.loadEnvFile(); // lê o .env

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: env("DATABASE_URL") },
});
```

```txt .env
DATABASE_URL="file:./dev.db"
```

## 2. O schema: suas tabelas

```txt prisma/schema.prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "sqlite"
}

model Usuario {
  id       Int      @id @default(autoincrement())
  nome     String
  email    String   @unique
  senha    String
  criadoEm DateTime @default(now())
  tarefas  Tarefa[]                 // um usuário tem várias tarefas
}

model Tarefa {
  id        Int      @id @default(autoincrement())
  texto     String
  feita     Boolean  @default(false)
  criadaEm  DateTime @default(now())
  usuarioId Int
  usuario   Usuario  @relation(fields: [usuarioId], references: [id], onDelete: Cascade)
}
```

## 3. Criar o banco (migração)

```powershell
npx prisma migrate dev --name inicio
npx prisma generate
```

A **migração** cria as tabelas e guarda o SQL em `prisma/migrations` (versionado no Git). Mudou o schema? Rode `migrate dev` de novo com outro nome.

> 💡 `npx prisma studio` abre uma interface no navegador para ver e editar os dados.

## 4. Usar no código

```ts src/db.ts
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma/client.ts";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
export const db = new PrismaClient({ adapter });
```

O CRUD fica assim — tudo com autocompletar:

```ts
// criar
const tarefa = await db.tarefa.create({ data: { texto: "Estudar Prisma", usuarioId: 1 } });

// listar com filtro e ordem
const pendentes = await db.tarefa.findMany({
  where: { usuarioId: 1, feita: false },
  orderBy: { criadaEm: "desc" },
});

// buscar um
const uma = await db.tarefa.findUnique({ where: { id: 7 } });   // ou null

// atualizar
await db.tarefa.update({ where: { id: 7 }, data: { feita: true } });

// excluir
await db.tarefa.delete({ where: { id: 7 } });
await db.tarefa.deleteMany({ where: { feita: true } });

// com relação
const usuarioComTarefas = await db.usuario.findUnique({ where: { id: 1 }, include: { tarefas: true } });
```

> ⚠️ Adicione `src/generated/` e `*.db` ao `.gitignore`. O cliente é gerado no `npm install` (script `"postinstall": "prisma generate"`) e cada pessoa tem o seu banco local.

:::exercicio Campo novo
Adicione ao model `Tarefa` um campo opcional `prazo DateTime?`. Rode a migração com o nome `prazo` e escreva a consulta que lista as tarefas pendentes com prazo vencido.
:::solucao
```txt
model Tarefa {
  // ...
  prazo     DateTime?
}
```
```powershell
npx prisma migrate dev --name prazo
```
```ts
const atrasadas = await db.tarefa.findMany({
  where: { feita: false, prazo: { lt: new Date() } },  // lt = "less than" (menor que)
});
```
:::fim
