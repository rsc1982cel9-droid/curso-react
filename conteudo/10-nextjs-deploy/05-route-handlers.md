# Route Handlers e Proxy

Server Actions resolvem os formulários do **seu** app. Mas às vezes outra coisa precisa conversar com o servidor: um app de celular, um webhook de pagamento ou um script. Para isso existem os **Route Handlers**, arquivos `route.ts` que funcionam como as rotas do Express.

```txt
src/app/api/transacoes/route.ts      →  GET/POST /api/transacoes
src/app/api/transacoes/[id]/route.ts →  GET/DELETE /api/transacoes/42
```

```ts src/app/api/transacoes/route.ts
import type { NextRequest } from "next/server";
import { listarTransacoes, resumir } from "@/lib/dados";

// GET /api/transacoes?mes=2026-12
export async function GET(request: NextRequest) {
  const mes = request.nextUrl.searchParams.get("mes");

  if (!mes || !/^\d{4}-\d{2}$/.test(mes)) {
    return Response.json({ erro: "Informe ?mes=AAAA-MM" }, { status: 400 });
  }

  const transacoes = await listarTransacoes(mes);
  return Response.json({ mes, ...resumir(transacoes), transacoes });
}
```

```ts src/app/api/transacoes/[id]/route.ts
import { db } from "@/lib/db";

export async function DELETE(_req: Request, ctx: RouteContext<"/api/transacoes/[id]">) {
  const { id } = await ctx.params;
  await db.transacao.deleteMany({ where: { id: Number(id) } });
  return new Response(null, { status: 204 });
}
```

> 💡 Compare com o Express: `res.status(400).json(...)` vira `Response.json(..., { status: 400 })`. É a API **Response** padrão da web, a mesma do `fetch`.

## Quando usar cada um

| Situação | Use |
|---|---|
| Formulário ou botão do próprio app | **Server Action** |
| Mostrar dados em uma página | **Server Component** (await direto) |
| App de celular, outro site, webhook, download de CSV | **Route Handler** |

## Proxy: antes de cada requisição

O arquivo `src/proxy.ts` (antes do Next 16 se chamava *middleware*) roda **antes** das rotas. Ele serve para redirecionar ou mexer em cabeçalhos:

```ts src/proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  // sem o cookie de sessão, manda para o login
  if (!request.cookies.has("sessao")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = { matcher: ["/painel/:path*"] };
```

> ⚠️ O Proxy é só uma checagem rápida. A verificação de verdade (o usuário pode ver este dado?) continua nas Server Actions e nas buscas de dados.

:::exercicio Exportar CSV
Crie `GET /api/transacoes/csv?mes=2026-12` que responde um arquivo CSV (`data;descricao;tipo;valor`) com o cabeçalho `Content-Disposition` para o navegador baixar.
:::dica
`new Response(texto, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="transacoes.csv"' } })`. No front, use um `<a href>` normal (não `<Link>`).
:::solucao
```ts
export async function GET(request: NextRequest) {
  const mes = request.nextUrl.searchParams.get("mes") ?? "";
  if (!mesValido(mes)) return Response.json({ erro: "mês inválido" }, { status: 400 });

  const linhas = (await listarTransacoes(mes)).map((t) =>
    [t.data.toISOString().slice(0, 10), t.descricao, t.tipo, (t.valor / 100).toFixed(2).replace(".", ",")].join(";"),
  );
  const csv = ["data;descricao;tipo;valor", ...linhas].join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="transacoes-${mes}.csv"`,
    },
  });
}
```
:::fim
