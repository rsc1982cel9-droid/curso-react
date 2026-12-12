# Tipando objetos: type e interface

Dê um nome ao formato de um objeto e reutilize:

```ts
type Usuario = {
  id: number;
  nome: string;
  email?: string;          // opcional
  readonly criadoEm: Date; // não pode ser alterado depois
};

const ana: Usuario = { id: 1, nome: "Ana", criadoEm: new Date() };
ana.criadoEm = new Date(); // ❌ Cannot assign to 'criadoEm' because it is a read-only property.
```

## `interface`: quase a mesma coisa

```ts
interface Produto {
  nome: string;
  preco: number;
}

interface ProdutoDigital extends Produto {   // herda tudo de Produto
  linkDownload: string;
}
```

> 💡 `type` ou `interface`? Para o dia a dia, tanto faz. Neste curso usamos **`type`** por ser mais flexível (funciona com unions, que vêm na próxima aula). Muitos projetos usam `interface` para props de componentes — você vai ver os dois.

## Combinar tipos

```ts
type ComId = { id: number };
type Tarefa = ComId & { texto: string; feita: boolean };   // & junta os dois
```

## Objetos dentro de objetos e arrays

```ts
type Pedido = {
  id: number;
  cliente: { nome: string; telefone: string };
  itens: { produto: string; qtd: number }[];
};
```

## Dicionários (chave → valor)

```ts
const estoque: Record<string, number> = { cafe: 10, pao: 25 };
estoque["leite"] = 4;
```

:::exercicio Modele um filme
Crie um `type Filme` com: `id` (número), `titulo`, `ano`, `generos` (lista de textos), `nota` (opcional) e `diretor` (objeto com `nome` e `pais`). Depois crie um filme válido.
:::solucao
```ts
type Filme = {
  id: number;
  titulo: string;
  ano: number;
  generos: string[];
  nota?: number;
  diretor: { nome: string; pais: string };
};

const filme: Filme = {
  id: 1,
  titulo: "Central do Brasil",
  ano: 1998,
  generos: ["drama"],
  diretor: { nome: "Walter Salles", pais: "Brasil" },
};
```
:::fim
