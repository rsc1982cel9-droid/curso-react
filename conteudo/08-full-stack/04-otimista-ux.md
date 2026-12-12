# Atualização otimista e uma boa experiência

Marcar uma tarefa e esperar 300 ms pela API até o ✓ aparecer parece lento. **Atualização otimista**: muda a tela **na hora**, como se a API já tivesse respondido — e desfaz se der erro.

```txt
clique  →  tela muda já  →  API responde ok  →  (nada a fazer)
                         →  API falha        →  volta como estava + mensagem
```

## Com TanStack Query

```ts src/hooks/useTarefas.ts
export function useAtualizarTarefa() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...dados }: { id: number; feita?: boolean; texto?: string }) => tarefasApi.atualizar(id, dados),

    // 1. antes de chamar a API: atualiza o cache e guarda o estado anterior
    onMutate: async ({ id, ...dados }) => {
      await qc.cancelQueries({ queryKey: ["tarefas"] });
      const anterior = qc.getQueryData<Tarefa[]>(["tarefas"]);
      qc.setQueryData<Tarefa[]>(["tarefas"], (atual = []) => atual.map((t) => (t.id === id ? { ...t, ...dados } : t)));
      return { anterior };
    },

    // 2. deu erro: volta ao estado anterior
    onError: (_erro, _variaveis, contexto) => qc.setQueryData(["tarefas"], contexto?.anterior),

    // 3. sempre, no fim: sincroniza com o servidor
    onSettled: () => qc.invalidateQueries({ queryKey: ["tarefas"] }),
  });
}
```

> 💡 Teste: desligue a API (Ctrl+C no terminal dela) e marque uma tarefa. O ✓ aparece e, um instante depois, volta. Ligue a API e tudo segue normal.

## Quando ser otimista

- ✅ Ações frequentes, simples e que quase nunca falham: marcar, curtir, favoritar, remover da lista.
- ❌ Ações importantes ou que dependem de validação do servidor: pagamento, cadastro, enviar formulário.

## Checklist de UX de um app com API

| Situação | O que mostrar |
|---|---|
| Carregando a primeira vez | Esqueleto (*skeleton*) com o formato do conteúdo |
| Lista vazia | Mensagem amigável + o que fazer ("Adicione sua primeira tarefa") |
| Erro ao carregar | Mensagem clara + botão "Tentar de novo" (`refetch()`) |
| Enviando | Botão desabilitado com texto "Salvando..." |
| Erro ao enviar | Mensagem perto de onde a pessoa estava |
| API fora do ar | "Não foi possível falar com o servidor" (trate o erro de rede no cliente) |

## Esqueleto com Tailwind

```tsx
{isPending && (
  <ul className="space-y-2" aria-label="Carregando">
    {[1, 2, 3].map((i) => <li key={i} className="h-10 animate-pulse rounded-lg bg-slate-800" />)}
  </ul>
)}
```

## Erro de rede no cliente

`fetch` lança um erro genérico quando a API está desligada. Traduza para algo útil:

```ts
let resposta: Response;
try {
  resposta = await fetch(url, opcoes);
} catch {
  throw new ErroApi(0, "Não foi possível falar com o servidor. A API está rodando?");
}
```

:::exercicio Remoção otimista
Transforme o `useRemoverTarefa` em otimista: a tarefa some da lista na hora e volta se a API falhar.
:::solucao
```ts
export function useRemoverTarefa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: tarefasApi.remover,
    onMutate: async (id: number) => {
      await qc.cancelQueries({ queryKey: ["tarefas"] });
      const anterior = qc.getQueryData<Tarefa[]>(["tarefas"]);
      qc.setQueryData<Tarefa[]>(["tarefas"], (atual = []) => atual.filter((t) => t.id !== id));
      return { anterior };
    },
    onError: (_e, _id, ctx) => qc.setQueryData(["tarefas"], ctx?.anterior),
    onSettled: () => qc.invalidateQueries({ queryKey: ["tarefas"] }),
  });
}
```
:::fim
