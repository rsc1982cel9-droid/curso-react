# Dados, streaming e erros

Em um Server Component, buscar dados é só `await`. Sem `useEffect` e sem estados de carregando na mão:

```tsx
import { db } from "@/lib/db";

async function Lista() {
  const transacoes = await db.transacao.findMany({ orderBy: { data: "desc" } });
  return (
    <ul>
      {transacoes.map((t) => <li key={t.id}>{t.descricao}</li>)}
    </ul>
  );
}
```

## O banco no Next com Prisma

É o mesmo Prisma do módulo 07. Só um detalhe: em desenvolvimento o Next recarrega os arquivos a cada mudança, então guardamos o cliente no `globalThis`:

```ts src/lib/db.ts
import "server-only";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "@/generated/prisma/client";

const global = globalThis as unknown as { db?: PrismaClient };

export const db =
  global.db ??
  new PrismaClient({
    adapter: new PrismaLibSql({
      url: process.env.DATABASE_URL!,
      authToken: process.env.DATABASE_AUTH_TOKEN,
    }),
  });

if (process.env.NODE_ENV !== "production") global.db = db;
```

> 💡 Usamos o adaptador **libSQL**: em casa ele lê o arquivo `file:./dev.db`, e em produção conecta no **Turso** (SQLite na nuvem) só trocando a URL. O código não muda.

## Streaming com Suspense

O Next 16 vem com **Cache Components** ligado. A página é dividida em uma **casca estática**, gerada no build e entregue na hora, e em partes **dinâmicas** que chegam por streaming.

Tudo que lê o banco ou a URL (`searchParams`, `cookies`) precisa ficar dentro de um `<Suspense>`:

```tsx src/app/page.tsx
import { Suspense } from "react";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main>
      <h1>Finanças</h1>                         {/* estático */}
      <Suspense fallback={<p>Carregando...</p>}>
        <Painel searchParams={searchParams} />  {/* dinâmico */}
      </Suspense>
    </main>
  );
}

async function Painel({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const { mes } = await searchParams;
  const transacoes = await listarTransacoes(mes ?? "2026-12");
  return <Lista transacoes={transacoes} />;
}
```

> ⚠️ Se esquecer o `Suspense`, o Next avisa com o erro **blocking route** e mostra a correção. Ele é um bom professor: leia a mensagem.

Rode `npm run build` e veja a legenda: `◐ /` significa **Partial Prerender** (casca estática + conteúdo dinâmico).

Outra opção é um arquivo `loading.tsx` na pasta da rota, que vira o `fallback` da página inteira.

## Guardando em cache com "use cache"

Dados que mudam pouco (cotação do dólar, lista de categorias) podem ficar em cache:

```ts
import { cacheLife } from "next/cache";

export async function cotacaoDolar() {
  "use cache";
  cacheLife("hours");
  const r = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
  return (await r.json()).USDBRL.bid as string;
}
```

## Erros e página 404

```tsx src/app/error.tsx
"use client";

export default function Erro({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div>
      <h1>Algo deu errado</h1>
      <button onClick={() => retry()}>Tentar de novo</button>
    </div>
  );
}
```

```tsx src/app/transacoes/[id]/page.tsx
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

export default async function Detalhe({ params }: PageProps<"/transacoes/[id]">) {
  const { id } = await params;
  const t = await db.transacao.findUnique({ where: { id: Number(id) } });
  if (!t) notFound(); // mostra o app/not-found.tsx

  return <h1>{t.descricao}</h1>;
}
```

:::exercicio Esqueleto bonito
Troque o `fallback` de texto por um componente `Esqueleto` com 3 caixas cinzas piscando (`animate-pulse` do Tailwind) no lugar dos cartões de resumo.
:::solucao
```tsx
function Esqueleto() {
  return (
    <div aria-busy className="grid animate-pulse gap-3 sm:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-24 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      ))}
    </div>
  );
}

<Suspense fallback={<Esqueleto />}>...</Suspense>
```
:::fim
