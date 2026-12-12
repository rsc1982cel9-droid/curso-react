# TanStack Query: dados do servidor sem dor de cabeça

No módulo 06 você fez `useEffect` + 3 estados (dados, carregando, erro) para cada busca. Funciona, mas falta muito: cache, recarregar quando volta para a aba, evitar buscas duplicadas, atualizar a lista depois de criar um item... O **TanStack Query** faz tudo isso.

```powershell
npm install @tanstack/react-query
```

```tsx main.tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

## Ler: `useQuery`

```tsx
import { useQuery } from "@tanstack/react-query";

function Lista() {
  const { data: tarefas = [], isPending, isError, error } = useQuery({
    queryKey: ["tarefas"],          // nome do dado no cache
    queryFn: () => tarefasApi.listar(),
  });

  if (isPending) return <p>Carregando...</p>;
  if (isError) return <p>Erro: {error.message}</p>;
  return <ul>{tarefas.map((t) => <li key={t.id}>{t.texto}</li>)}</ul>;
}
```

Compare com o `useEffect` manual: sem estados, sem `AbortController`, sem limpeza. E se dois componentes usarem `["tarefas"]`, a API é chamada **uma vez só**.

> 💡 A `queryKey` funciona como as dependências do `useEffect`: `["tarefa", id]` busca de novo quando o `id` muda.

## Escrever: `useMutation`

```tsx
import { useMutation, useQueryClient } from "@tanstack/react-query";

function NovaTarefa() {
  const queryClient = useQueryClient();

  const criar = useMutation({
    mutationFn: (texto: string) => tarefasApi.criar(texto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tarefas"] }); // "a lista mudou, busque de novo"
    },
  });

  return (
    <>
      <button onClick={() => criar.mutate("Nova tarefa")} disabled={criar.isPending}>
        {criar.isPending ? "Salvando..." : "Adicionar"}
      </button>
      {criar.isError && <p>{criar.error.message}</p>}
    </>
  );
}
```

## Organize em hooks

```ts src/hooks/useTarefas.ts
export function useTarefas() {
  return useQuery({ queryKey: ["tarefas"], queryFn: () => tarefasApi.listar() });
}

export function useCriarTarefa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: tarefasApi.criar,
    // em vez de buscar tudo de novo, coloca a tarefa nova direto no cache
    onSuccess: (nova) => qc.setQueryData<Tarefa[]>(["tarefas"], (atual = []) => [...atual, nova]),
  });
}
```

Os componentes ficam limpíssimos:

```tsx
const { data: tarefas = [] } = useTarefas();
const criar = useCriarTarefa();
```

## Filtrar sem nova requisição: `select`

```ts
useQuery({
  queryKey: ["tarefas"],
  queryFn: () => tarefasApi.listar(),
  select: (lista) => lista.filter((t) => !t.feita), // transforma o que o componente recebe
});
```

> 💡 Instale o `@tanstack/react-query-devtools` para ver o cache em tempo real — ajuda muito a entender o que está acontecendo.

:::exercicio useRemoverTarefa
Crie o hook `useRemoverTarefa()` com `useMutation` que chama `tarefasApi.remover(id)` e invalida `["tarefas"]` no sucesso. Use num botão 🗑️.
:::solucao
```ts
export function useRemoverTarefa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => tarefasApi.remover(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tarefas"] }),
  });
}

// no componente
const remover = useRemoverTarefa();
<button onClick={() => remover.mutate(t.id)}>🗑️</button>
```
:::fim
