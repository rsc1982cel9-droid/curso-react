# React Router: várias páginas

Um app React é uma página só (SPA), mas o usuário espera URLs: `/`, `/serie/42`, `/favoritos`. O **React Router** troca o componente mostrado conforme a URL, sem recarregar.

```powershell
npm install react-router
```

## Definindo as rotas

```tsx main.tsx
import { BrowserRouter, Routes, Route } from "react-router";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>              {/* layout comum a todas */}
        <Route index element={<Inicio />} />     {/* "/" */}
        <Route path="serie/:id" element={<Detalhes />} />
        <Route path="favoritos" element={<Favoritos />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
```

## Layout com `<Outlet />`

```tsx Layout.tsx
import { NavLink, Outlet } from "react-router";

export function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/">Início</NavLink>
        <NavLink to="/favoritos">Favoritos</NavLink>
      </nav>
      <main>
        <Outlet /> {/* aqui entra a página da rota atual */}
      </main>
    </>
  );
}
```

> 💡 `NavLink` é um `Link` que recebe a classe `active` quando a rota é a atual — ótimo para destacar o menu.

## Navegar

```tsx
import { Link, useNavigate } from "react-router";

<Link to={`/serie/${serie.id}`}>{serie.nome}</Link>   // em vez de <a href>

const navigate = useNavigate();
navigate("/favoritos");                                // por código (ex.: após salvar)
navigate(-1);                                          // voltar
```

> ⚠️ Use `Link`, não `<a href>`, para links internos. O `<a>` recarrega a página inteira e perde o estado.

## Ler parâmetros da URL

```tsx Detalhes.tsx
import { useParams } from "react-router";

export function Detalhes() {
  const { id } = useParams();          // "/serie/42" → id = "42" (sempre string!)
  const { dados } = useFetch<Serie>(`https://api.tvmaze.com/shows/${id}`);
  // ...
}
```

## Query string: `?busca=batman`

Guarde a busca na URL — assim dá para compartilhar o link e o botão voltar funciona:

```tsx
import { useSearchParams } from "react-router";

const [params, setParams] = useSearchParams();
const busca = params.get("busca") ?? "";

<input value={busca} onChange={(e) => setParams({ busca: e.target.value })} />
```

## Publicar SPA com rotas

Servidores comuns não conhecem `/serie/42` e dão 404 ao recarregar. Na Vercel/Netlify isso é configurado com um "rewrite" para `index.html` (veremos no módulo 10). No GitHub Pages, use `HashRouter` no lugar de `BrowserRouter` (URLs com `#/`, como este curso!).

:::exercicio Mapa do app
Desenhe (no papel ou em comentários) as rotas de um e-commerce: início, lista de produtos por categoria, detalhes do produto, carrinho e checkout. Quais rotas têm parâmetros?
:::solucao
```tsx
<Route element={<Layout />}>
  <Route index element={<Inicio />} />
  <Route path="categoria/:slug" element={<Categoria />} />   {/* parâmetro */}
  <Route path="produto/:id" element={<Produto />} />          {/* parâmetro */}
  <Route path="carrinho" element={<Carrinho />} />
  <Route path="checkout" element={<Checkout />} />
  <Route path="*" element={<NaoEncontrada />} />
</Route>
```
A ordenação/filtros da categoria cabem bem em query string: `/categoria/livros?ordem=preco`.
:::fim
