# Arrays e os métodos que você vai usar sempre

```js
const nums = [10, 20, 30];
nums[0];          // 10 (começa em 0)
nums.length;      // 3
nums.push(40);    // adiciona no fim
nums.includes(20) // true
```

## Os 5 métodos mais importantes

Em React, você vai **transformar listas** o tempo todo. Decore estes:

```js
const produtos = [
  { nome: "Café", preco: 8, categoria: "bebida" },
  { nome: "Pão", preco: 1, categoria: "padaria" },
  { nome: "Suco", preco: 6, categoria: "bebida" },
];

// map: transforma cada item → novo array do mesmo tamanho
const nomes = produtos.map((p) => p.nome);            // ["Café", "Pão", "Suco"]

// filter: mantém só quem passa no teste
const bebidas = produtos.filter((p) => p.categoria === "bebida");

// find: o primeiro que passa no teste (ou undefined)
const pao = produtos.find((p) => p.nome === "Pão");

// reduce: reduz a lista a um valor só
const total = produtos.reduce((soma, p) => soma + p.preco, 0); // 15

// some / every: algum? todos?
const temBarato = produtos.some((p) => p.preco < 2);  // true
```

> 💡 `map`, `filter` e `reduce` **não alteram** o array original — devolvem um novo. Isso é essencial em React.

## Encadeando

```js
const totalBebidas = produtos
  .filter((p) => p.categoria === "bebida")
  .map((p) => p.preco)
  .reduce((a, b) => a + b, 0); // 14
```

## Ordenar

```js
const porPreco = [...produtos].sort((a, b) => a.preco - b.preco);
// [...produtos] faz uma cópia, porque sort altera o original
```

```playground
<script>
  const alunos = [
    { nome: "Ana", nota: 9 },
    { nome: "Bruno", nota: 5 },
    { nome: "Carla", nota: 7.5 },
    { nome: "Diego", nota: 4 },
  ];

  const aprovados = alunos.filter((a) => a.nota >= 7).map((a) => a.nome);
  const media = alunos.reduce((s, a) => s + a.nota, 0) / alunos.length;
  const melhor = [...alunos].sort((a, b) => b.nota - a.nota)[0];

  console.log("Aprovados:", aprovados);
  console.log("Média:", media.toFixed(1));
  console.log("Melhor:", melhor.nome);
</script>
```

:::exercicio Carrinho de compras
Dado `const carrinho = [{ item: "Livro", preco: 40, qtd: 2 }, { item: "Caneta", preco: 3, qtd: 10 }, { item: "Mochila", preco: 120, qtd: 1 }]`:
1. Calcule o total do carrinho.
2. Liste os nomes dos itens com subtotal acima de R$ 50.
:::solucao
```js
const total = carrinho.reduce((s, i) => s + i.preco * i.qtd, 0); // 230

const caros = carrinho
  .filter((i) => i.preco * i.qtd > 50)
  .map((i) => i.item); // ["Livro", "Mochila"]
```
:::fim
