# Generics e tipos utilitários

## Generics: funções que funcionam com qualquer tipo, sem perder o tipo

Sem generics, você perde a informação:

```ts
function primeiro(lista: any[]): any {
  return lista[0];
}
const x = primeiro([1, 2]); // any 😕
```

Com generics, `T` é um "tipo variável", descoberto na hora de usar:

```ts
function primeiro<T>(lista: T[]): T | undefined {
  return lista[0];
}
const n = primeiro([1, 2]);       // number | undefined
const s = primeiro(["a", "b"]);   // string | undefined
```

Você já usa generics sem perceber: `Array<number>`, `Promise<string>`, `Record<string, number>`. E em React: `useState<Tarefa[]>([])`.

## Um exemplo real: localStorage tipado

```ts
function carregar<T>(chave: string, padrao: T): T {
  const texto = localStorage.getItem(chave);
  return texto ? (JSON.parse(texto) as T) : padrao;
}

const tarefas = carregar<Tarefa[]>("tarefas", []);  // Tarefa[]
const tema = carregar("tema", "escuro");            // string (inferido)
```

> 💡 `as T` é uma **afirmação de tipo**: você garante ao TS que sabe o formato. Use com cuidado — o TS confia em você.

## Tipos utilitários: derive tipos de outros tipos

```ts
type Tarefa = { id: number; texto: string; feita: boolean };

type NovaTarefa = Omit<Tarefa, "id">;           // { texto; feita }
type ResumoTarefa = Pick<Tarefa, "id" | "texto">; // { id; texto }
type AtualizarTarefa = Partial<Tarefa>;          // tudo opcional
type TarefaFixa = Readonly<Tarefa>;              // nada pode mudar
type PorFiltro = Record<"todas" | "feitas", Tarefa[]>;
```

Uso típico:

```ts
function atualizar(lista: Tarefa[], id: number, mudancas: Partial<Omit<Tarefa, "id">>): Tarefa[] {
  return lista.map((t) => (t.id === id ? { ...t, ...mudancas } : t));
}

atualizar(tarefas, 1, { feita: true });
atualizar(tarefas, 1, { id: 5 }); // ❌ não pode mudar o id
```

## Tipando respostas de API

```ts
type Serie = { id: number; name: string };

async function buscar(termo: string): Promise<Serie[]> {
  const resp = await fetch(`https://api.tvmaze.com/search/shows?q=${termo}`);
  const dados: { show: Serie }[] = await resp.json();
  return dados.map((d) => d.show);
}
```

:::exercicio Último item
Escreva `ultimo<T>(lista: T[]): T | undefined` e `agrupar<T>(lista: T[], chave: (item: T) => string): Record<string, T[]>`.
:::solucao
```ts
function ultimo<T>(lista: T[]): T | undefined {
  return lista[lista.length - 1];
}

function agrupar<T>(lista: T[], chave: (item: T) => string): Record<string, T[]> {
  const grupos: Record<string, T[]> = {};
  for (const item of lista) {
    const k = chave(item);
    (grupos[k] ??= []).push(item);
  }
  return grupos;
}

agrupar([{ n: "a", tipo: "x" }, { n: "b", tipo: "y" }], (i) => i.tipo);
```
:::fim
