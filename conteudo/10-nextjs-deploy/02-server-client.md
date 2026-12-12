# Server e Client Components

No App Router, **todo componente é Server Component por padrão**. Ele roda no servidor, pode ser `async` e acessar o banco, e **não envia JavaScript** para o navegador. Só o HTML chega.

Quando precisa de interatividade (estado, eventos, efeitos), marque o arquivo com `"use client"`.

| Precisa de... | Use |
|---|---|
| buscar dados, acessar banco ou segredos | **Server** |
| `useState`, `useEffect`, `onClick`, `localStorage` | **Client** |
| só mostrar HTML com dados que recebeu | **Server** (padrão) |

## Na prática

```tsx src/app/page.tsx
// Server Component: busca no banco direto, sem API no meio
import { db } from "@/lib/db";
import { Contador } from "@/components/Contador";

export default async function Home() {
  const total = await db.transacao.count();

  return (
    <main>
      <h1>{total} transações</h1>
      <Contador inicial={total} />
    </main>
  );
}
```

```tsx src/components/Contador.tsx
"use client"; // daqui pra baixo, roda também no navegador

import { useState } from "react";

export function Contador({ inicial }: { inicial: number }) {
  const [n, setN] = useState(inicial);
  return <button onClick={() => setN(n + 1)}>Cliques: {n}</button>;
}
```

> ⚠️ O que passa de Server para Client via props precisa ser **serializável**: textos, números, arrays, objetos simples e datas. Funções comuns não passam (a exceção são as Server Actions, próxima aula).

## Coloque o "use client" o mais embaixo possível

Não transforme a página inteira em Client só por causa de um botão. Extraia o botão para um componente próprio:

```txt
page.tsx (server)          ← busca dados
├── Resumo (server)        ← só HTML
├── Lista (server)
│   └── BotaoExcluir (client)   ← só ele tem onClick
└── FormTransacao (client)      ← tem estado
```

## Protegendo código de servidor

O pacote `server-only` dá erro de build se um arquivo de servidor for importado sem querer em um Client Component:

```powershell
npm install server-only
```

```ts src/lib/db.ts
import "server-only";
// ... conexão com o banco, segredos etc.
```

> 💡 Variáveis de ambiente sem prefixo (`DATABASE_URL`) só existem no servidor. Para expor uma ao navegador, o nome precisa começar com `NEXT_PUBLIC_`, igual ao `VITE_` do Vite.

:::exercicio Server ou Client?
Para cada componente, diga se ele deve ser Server ou Client: (a) cabeçalho com o logo, (b) botão de tema claro/escuro, (c) lista de transações vinda do banco, (d) campo de busca que filtra enquanto digita.
:::solucao
(a) **Server**, só HTML. (b) **Client**, usa estado e `localStorage`. (c) **Server**, acessa o banco. (d) **Client**, usa `useState` e `onChange`. Ele pode atualizar a URL (`?busca=`) para a página Server buscar de novo.
:::fim
