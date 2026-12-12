## O desafio

Reescrever a lista de tarefas do módulo 03 em **TypeScript**, com Vite e o código separado em módulos. É o mesmo app — o objetivo é sentir como os tipos guiam você e pegam erros.

## Arquitetura

```txt
04-tarefas-ts/
├── index.html
├── package.json
├── tsconfig.json
└── src/
    ├── tipos.ts           type Tarefa, type Filtro
    ├── tarefas.ts         funções puras: adicionar, alternar, remover, filtrar...
    ├── armazenamento.ts   carregar<T>() e salvar<T>()
    ├── dom.ts             pegar<T>()
    ├── main.ts            estado + eventos + render
    └── style.css
```

## Funções puras

"Pura" = recebe dados, devolve dados novos, não mexe em nada de fora. Fáceis de testar e exatamente o estilo do React:

```ts
export function alternar(lista: Tarefa[], id: number): Tarefa[] {
  return lista.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t));
}
```

## Como começar

1. Copie `projetos/04-tarefas-ts/inicio`, rode `npm install` e `npm run dev`.
2. Complete os `TODO` de `tipos.ts`, `tarefas.ts`, `armazenamento.ts` e `main.ts`.
3. Rode `npm run build` — só termine quando passar **sem erros**.

> 💡 Escreva primeiro os tipos. Depois, ao escrever as funções, deixe o autocompletar trabalhar por você.

:::desafio Extra
Adicione edição: um duplo clique no texto troca o `<span>` por um `<input>`; Enter salva usando `atualizar(lista, id, { texto })` com `Partial<Omit<Tarefa, "id">>`.
:::fim
