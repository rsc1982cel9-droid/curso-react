## O desafio

Construir o **Maratona**, um catálogo de séries usando a API pública do [TVMaze](https://www.tvmaze.com/api) (sem cadastro). É o primeiro app React "de verdade" do curso: várias páginas, estado global e formulários.

## Telas

```txt
/                       /serie/169                       /favoritos
┌───────────────────┐   ┌─────────────────────────────┐   ┌───────────────────┐
│ Maratona  ⭐ 3     │   │ ← Voltar                    │   │ ⭐ Seus favoritos  │
│ [ buscar...     ] │   │ ┌──────┐ Breaking Bad       │   │ ┌──┐ ┌──┐ ┌──┐    │
│ ┌──┐ ┌──┐ ┌──┐    │   │ │ img  │ Drama · Crime      │   │ └──┘ └──┘ └──┘    │
│ │  │ │  │ │  │ ...│   │ └──────┘ ⭐ 9.2   [☆ Favoritar]│   │                   │
│ └──┘ └──┘ └──┘    │   │ Resumo...                   │   │                   │
└───────────────────┘   │ Sua avaliação: [nota][texto]│   └───────────────────┘
                        └─────────────────────────────┘
```

## Endpoints da API

| Para quê | URL |
|---|---|
| Séries populares (página inicial) | `https://api.tvmaze.com/shows?page=1` |
| Busca | `https://api.tvmaze.com/search/shows?q=termo` |
| Detalhes | `https://api.tvmaze.com/shows/ID` |

## Estrutura sugerida

```txt
src/
├── api.ts                    tipos da API + funções que montam URLs
├── hooks/
│   ├── useFetch.ts
│   ├── useDebounce.ts
│   └── useLocalStorage.ts
├── contexts/FavoritosContext.tsx
├── components/               Layout, CardSerie, Estado (carregando/erro)
└── pages/                    Inicio, Detalhes, Favoritos, NaoEncontrada
```

## Como começar

```powershell
npm create vite@latest maratona -- --template react-ts
cd maratona
npm install react-router react-hook-form zod @hookform/resolvers tailwindcss @tailwindcss/vite
```

Configure o Tailwind como na aula 06 do módulo 05. A solução completa está em `projetos/06-catalogo-series/solucao`.

> 💡 O resumo das séries vem com HTML (`<p>`, `<b>`). Remova as tags com `resumo.replace(/<[^>]+>/g, "")` em vez de usar `dangerouslySetInnerHTML`.

:::desafio Extra
Na página de detalhes, busque o elenco (`/shows/ID/cast`) e as temporadas (`/shows/ID/seasons`) e mostre em abas.
:::fim
