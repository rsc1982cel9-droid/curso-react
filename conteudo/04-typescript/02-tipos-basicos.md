# Tipos básicos e funções

## Anotação de tipo: `: tipo`

```ts
let nome: string = "Ana";
let idade: number = 30;
let ativo: boolean = true;
let tags: string[] = ["react", "ts"];
let nota: number | null = null;   // pode ser número OU null
```

## Inferência: deixe o TS trabalhar

Na maioria das vezes você **não precisa** anotar — o TS deduz pelo valor:

```ts
const cidade = "Recife";      // string
const nums = [1, 2, 3];        // number[]
const dobro = nums.map((n) => n * 2); // number[]
```

> 💡 Regra prática: **anote os parâmetros das funções**; deixe o resto ser inferido.

## Funções

```ts
function somar(a: number, b: number): number {
  return a + b;
}

const saudar = (nome: string, formal = false): string =>
  formal ? `Prezado(a) ${nome}` : `Oi, ${nome}!`;

// parâmetro opcional com ?
function apresentar(nome: string, idade?: number) {
  return idade ? `${nome}, ${idade} anos` : nome;
}

// função que não retorna nada
function logar(msg: string): void {
  console.log(msg);
}
```

## `any` x `unknown`

```ts
let a: any = "qualquer coisa";    // desliga o TS. Evite!
let u: unknown = JSON.parse("{}"); // "não sei o tipo": o TS obriga você a checar antes de usar
```

> ⚠️ `any` é uma saída de emergência que esconde erros. Nos projetos do curso: **zero any**.

## Tipando funções que recebem funções

```ts
function repetir(vezes: number, acao: (i: number) => void) {
  for (let i = 0; i < vezes; i++) acao(i);
}
repetir(3, (i) => console.log(i)); // i já é number automaticamente
```

:::exercicio Tipando a calculadora
Reescreva em TS as funções do projeto 02: `formatarMoeda(valor)` e `totalGasto(lista)`, onde cada gasto tem `descricao: string`, `valor: number` e `categoria: string`.
:::solucao
```ts
type Gasto = { descricao: string; valor: number; categoria: string };

const formatarMoeda = (valor: number): string =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const totalGasto = (lista: Gasto[]): number =>
  lista.reduce((soma, g) => soma + g.valor, 0);
```
:::fim
