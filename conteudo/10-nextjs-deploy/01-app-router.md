# Next.js e o App Router

Com o Vite você montou **SPAs**: o servidor entrega um HTML vazio e o React desenha tudo no navegador. O **Next.js** é um framework React que também roda **no servidor**. O HTML chega pronto (melhor para SEO e para celulares fracos), e o banco de dados pode ser acessado direto dos componentes.

| | Vite + React | Next.js |
|---|---|---|
| Onde roda | só no navegador | servidor **e** navegador |
| Rotas | React Router (código) | **pastas e arquivos** |
| Back-end | outro projeto (Express) | no mesmo projeto |
| Deploy | arquivos estáticos | servidor Node ou Vercel |

## Criando o projeto

```powershell
npx create-next-app@latest financas --ts --tailwind --app --src-dir --no-eslint --import-alias "@/*" --use-npm --yes
cd financas
npm run dev        # http://localhost:3000
```

## Rotas são pastas

Dentro de `src/app`, cada pasta vira um pedaço da URL e o arquivo `page.tsx` é a página:

```txt
src/app/
├── layout.tsx              envolve TODAS as páginas (html, body, menu)
├── page.tsx                /
├── sobre/page.tsx          /sobre
└── transacoes/
    ├── page.tsx            /transacoes
    └── [id]/page.tsx       /transacoes/42   (rota dinâmica)
```

```tsx src/app/sobre/page.tsx
export default function Sobre() {
  return <h1>Sobre o app</h1>;
}
```

## Layout: o que se repete

```tsx src/app/layout.tsx
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>
        <nav className="flex gap-4 p-4">
          <Link href="/">Início</Link>
          <Link href="/sobre">Sobre</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
```

> 💡 Use `<Link>` do `next/link` em vez de `<a>` para navegar entre páginas: a troca é instantânea, sem recarregar tudo.

## Rotas dinâmicas e searchParams

Os parâmetros chegam como **Promise**, então a página é `async`:

```tsx src/app/transacoes/[id]/page.tsx
export default async function Detalhe({ params }: PageProps<"/transacoes/[id]">) {
  const { id } = await params;
  return <h1>Transação #{id}</h1>;
}
```

```tsx src/app/page.tsx
// /?mes=2026-12
export default async function Home({ searchParams }: PageProps<"/">) {
  const { mes } = await searchParams;
  return <p>Mês escolhido: {mes ?? "atual"}</p>;
}
```

> 🎯 `PageProps` e `LayoutProps` são tipos globais que o Next gera sozinho (ao rodar `npm run dev` ou `build`) a partir das suas pastas. O TypeScript sabe que `/transacoes/[id]` tem um `id`.

## Metadados (título da aba e SEO)

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Finanças",
  description: "Controle seus gastos",
};
```

:::exercicio Página de categoria
Crie a rota `/categoria/[nome]` que mostra o título "Gastos com {nome}" e um link de volta para o início.
:::dica
Pasta `src/app/categoria/[nome]/page.tsx`. Lembre do `await params`. Os nomes com acento chegam codificados: use `decodeURIComponent`.
:::solucao
```tsx
import Link from "next/link";

export default async function Categoria({ params }: PageProps<"/categoria/[nome]">) {
  const { nome } = await params;
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Gastos com {decodeURIComponent(nome)}</h1>
      <Link href="/">← Voltar</Link>
    </main>
  );
}
```
:::fim
