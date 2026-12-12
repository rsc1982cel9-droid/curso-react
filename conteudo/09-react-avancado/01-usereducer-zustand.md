# Estado complexo: useReducer e Zustand

## useReducer: quando o estado tem regras

Muitos `useState` que mudam juntos, ou muitas formas de alterar o mesmo estado? Junte tudo num **reducer**: uma função pura que recebe o estado atual e uma **ação** e devolve o novo estado.

```tsx
type Estado = { itens: Item[]; cupom: string | null };

type Acao =
  | { tipo: "adicionar"; item: Item }
  | { tipo: "remover"; id: number }
  | { tipo: "aplicarCupom"; codigo: string }
  | { tipo: "limpar" };

function carrinhoReducer(estado: Estado, acao: Acao): Estado {
  switch (acao.tipo) {
    case "adicionar":
      return { ...estado, itens: [...estado.itens, acao.item] };
    case "remover":
      return { ...estado, itens: estado.itens.filter((i) => i.id !== acao.id) };
    case "aplicarCupom":
      return { ...estado, cupom: acao.codigo.toUpperCase() };
    case "limpar":
      return { itens: [], cupom: null };
  }
}

// no componente
const [estado, dispatch] = useReducer(carrinhoReducer, { itens: [], cupom: null });
dispatch({ tipo: "remover", id: 3 });
```

Vantagens: todas as regras num lugar só, fácil de testar (é uma função pura!) e o TS garante que cada ação tem os dados certos.

```playground-react
import { useReducer } from "react";

type Estado = { contagem: number; historico: number[] };
type Acao = { tipo: "somar"; valor: number } | { tipo: "desfazer" } | { tipo: "zerar" };

function reducer(estado: Estado, acao: Acao): Estado {
  switch (acao.tipo) {
    case "somar":
      return { contagem: estado.contagem + acao.valor, historico: [...estado.historico, estado.contagem] };
    case "desfazer":
      return estado.historico.length
        ? { contagem: estado.historico.at(-1)!, historico: estado.historico.slice(0, -1) }
        : estado;
    case "zerar":
      return { contagem: 0, historico: [] };
  }
}

function App() {
  const [estado, dispatch] = useReducer(reducer, { contagem: 0, historico: [] });
  return (
    <div style={{ padding: 16 }}>
      <h1>{estado.contagem}</h1>
      <button onClick={() => dispatch({ tipo: "somar", valor: 1 })}>+1</button>{" "}
      <button onClick={() => dispatch({ tipo: "somar", valor: 10 })}>+10</button>{" "}
      <button onClick={() => dispatch({ tipo: "desfazer" })} disabled={!estado.historico.length}>↩ Desfazer</button>{" "}
      <button onClick={() => dispatch({ tipo: "zerar" })}>Zerar</button>
    </div>
  );
}
```

## Zustand: estado global simples

Context serve para dados que mudam pouco (usuário, tema). Para estado global que muda muito, o **Zustand** é a escolha mais popular: pequeno, sem Provider e só redesenha quem usa a parte que mudou.

```powershell
npm install zustand
```

```ts src/stores/preferencias.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Filtro = "todas" | "pendentes" | "feitas";

type Preferencias = {
  filtro: Filtro;
  tema: "claro" | "escuro";
  setFiltro: (filtro: Filtro) => void;
  alternarTema: () => void;
};

export const usePreferencias = create<Preferencias>()(
  persist(
    (set) => ({
      filtro: "todas",
      tema: "escuro",
      setFiltro: (filtro) => set({ filtro }),
      alternarTema: () => set((s) => ({ tema: s.tema === "escuro" ? "claro" : "escuro" })),
    }),
    { name: "preferencias" }, // salva no localStorage automaticamente
  ),
);
```

```tsx
// qualquer componente, sem Provider:
const filtro = usePreferencias((s) => s.filtro);          // só redesenha se o filtro mudar
const setFiltro = usePreferencias((s) => s.setFiltro);
```

## Qual usar?

| Tipo de estado | Ferramenta |
|---|---|
| Local de um componente | `useState` / `useReducer` |
| Dados do servidor | **TanStack Query** (não coloque em store!) |
| Global que muda pouco (usuário, tema) | Context |
| Global de interface que muda muito (filtros, carrinho, modais) | **Zustand** |
| Compartilhável por link (busca, página) | URL (`useSearchParams`) |

:::exercicio Carrinho com Zustand
Crie `useCarrinho` com `itens: { id: number; nome: string; qtd: number }[]`, `adicionar(item)` (se já existe, soma 1 na qtd), `remover(id)` e um valor calculado fora da store: `total = itens.reduce(...)`.
:::solucao
```ts
type ItemCarrinho = { id: number; nome: string; qtd: number };

export const useCarrinho = create<{
  itens: ItemCarrinho[];
  adicionar: (item: Omit<ItemCarrinho, "qtd">) => void;
  remover: (id: number) => void;
}>()((set) => ({
  itens: [],
  adicionar: (item) =>
    set((s) =>
      s.itens.some((i) => i.id === item.id)
        ? { itens: s.itens.map((i) => (i.id === item.id ? { ...i, qtd: i.qtd + 1 } : i)) }
        : { itens: [...s.itens, { ...item, qtd: 1 }] },
    ),
  remover: (id) => set((s) => ({ itens: s.itens.filter((i) => i.id !== id) })),
}));

// no componente
const total = useCarrinho((s) => s.itens.reduce((soma, i) => soma + i.qtd, 0));
```
:::fim
