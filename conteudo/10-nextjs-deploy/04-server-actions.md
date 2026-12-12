# Server Actions: formulários sem API

Para **salvar** dados, o Next tem as **Server Actions**: funções `async` que rodam no servidor e podem ser chamadas direto de um `<form>`. Você não precisa de rota de API, `fetch` nem `JSON.stringify`.

```ts src/app/actions.ts
"use server"; // todas as funções exportadas daqui são Server Actions

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

export async function criarTransacao(formData: FormData) {
  await db.transacao.create({
    data: {
      descricao: String(formData.get("descricao")),
      valor: Math.round(Number(formData.get("valor")) * 100),
      tipo: "saida",
      categoria: "Outros",
      data: new Date(),
    },
  });

  revalidatePath("/"); // a página "/" busca os dados de novo
}
```

```tsx
import { criarTransacao } from "@/app/actions";

<form action={criarTransacao}>
  <input name="descricao" />
  <input name="valor" />
  <button>Salvar</button>
</form>
```

> 💡 Esse formulário funciona **até sem JavaScript** no navegador: é um `<form>` de verdade fazendo POST.

## Validando com Zod e mostrando erros

Com `useActionState`, a action recebe o estado anterior e devolve o novo estado, com erros, mensagem e o `pending` de graça:

```ts src/app/actions.ts
export type EstadoForm = { ok: boolean; erros?: Record<string, string[]> };

export async function criarTransacao(_anterior: EstadoForm, formData: FormData): Promise<EstadoForm> {
  const r = transacaoSchema.safeParse(Object.fromEntries(formData));
  if (!r.success) return { ok: false, erros: z.flattenError(r.error).fieldErrors };

  await db.transacao.create({ data: r.data });
  revalidatePath("/");
  return { ok: true };
}
```

```tsx src/components/FormTransacao.tsx
"use client";

import { useActionState } from "react";
import { criarTransacao } from "@/app/actions";

export function FormTransacao() {
  const [estado, enviar, enviando] = useActionState(criarTransacao, { ok: false });

  return (
    <form action={enviar}>
      <input name="descricao" aria-invalid={!!estado.erros?.descricao} />
      {estado.erros?.descricao && <p>{estado.erros.descricao[0]}</p>}

      <button disabled={enviando}>{enviando ? "Salvando..." : "Salvar"}</button>
    </form>
  );
}
```

## Chamando fora de um formulário

Para um botão de excluir, chame a action dentro de uma **transição**, que te dá o estado de pendente:

```tsx src/components/BotaoExcluir.tsx
"use client";

import { useTransition } from "react";
import { excluirTransacao } from "@/app/actions";

export function BotaoExcluir({ id }: { id: number }) {
  const [pendente, iniciar] = useTransition();
  return (
    <button disabled={pendente} onClick={() => iniciar(() => excluirTransacao(id))}>
      {pendente ? "…" : "Excluir"}
    </button>
  );
}
```

> ⚠️ Uma Server Action é um endpoint público: qualquer pessoa pode chamá-la com um POST. **Sempre valide** os dados com Zod e, em apps com login, confira se o usuário pode fazer aquilo.

:::exercicio Editar a descrição
Crie a action `renomearTransacao(id: number, descricao: string)` que valida a descrição (2 a 80 letras), atualiza no banco e revalida `/`.
:::solucao
```ts
export async function renomearTransacao(id: number, descricao: string) {
  const r = z
    .object({ id: z.number().int().positive(), descricao: z.string().trim().min(2).max(80) })
    .safeParse({ id, descricao });
  if (!r.success) return { ok: false };

  await db.transacao.update({ where: { id: r.data.id }, data: { descricao: r.data.descricao } });
  revalidatePath("/");
  return { ok: true };
}
```
:::fim
