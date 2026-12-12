# Union types e narrowing

## Union: "isto OU aquilo"

```ts
let id: number | string;
id = 10;      // ok
id = "abc";   // ok
id = true;    // ❌
```

## Literais: só valores específicos

O recurso mais útil do TS no dia a dia:

```ts
type Filtro = "todas" | "pendentes" | "feitas";
type Tamanho = "p" | "m" | "g";

let filtro: Filtro = "todas";
filtro = "concluidas"; // ❌ Type '"concluidas"' is not assignable to type 'Filtro'.
```

O editor ainda **autocompleta** os valores possíveis. Adeus erros de digitação!

## Narrowing: o TS "estreita" o tipo depois de um teste

```ts
function formatarId(id: number | string) {
  if (typeof id === "number") {
    return id.toFixed(0);     // aqui o TS sabe que é number
  }
  return id.toUpperCase();    // aqui, string
}
```

Outros testes que estreitam: `if (valor)`, `if (valor === null)`, `Array.isArray(x)`, `"prop" in obj`.

## Uniões discriminadas: estados de uma requisição

Lembra dos 3 estados (carregando, sucesso, erro)? Modele assim:

```ts
type Estado =
  | { status: "carregando" }
  | { status: "sucesso"; dados: string[] }
  | { status: "erro"; mensagem: string };

function mostrar(e: Estado) {
  switch (e.status) {
    case "carregando":
      return "Carregando...";
    case "sucesso":
      return e.dados.join(", ");      // só aqui "dados" existe
    case "erro":
      return `Erro: ${e.mensagem}`;   // só aqui "mensagem" existe
  }
}
```

> 💡 Impossível acessar `dados` quando está carregando: o TS não deixa. Isso elimina uma classe inteira de bugs.

## `as const`

```ts
const FILTROS = ["todas", "pendentes", "feitas"] as const;
type Filtro = (typeof FILTROS)[number]; // "todas" | "pendentes" | "feitas"
```

:::exercicio Pagamento
Crie um tipo `Pagamento` que pode ser `{ metodo: "pix"; chave: string }`, `{ metodo: "cartao"; numero: string; parcelas: number }` ou `{ metodo: "boleto" }`. Escreva `descrever(p: Pagamento): string`.
:::solucao
```ts
type Pagamento =
  | { metodo: "pix"; chave: string }
  | { metodo: "cartao"; numero: string; parcelas: number }
  | { metodo: "boleto" };

function descrever(p: Pagamento): string {
  switch (p.metodo) {
    case "pix":
      return `Pix para ${p.chave}`;
    case "cartao":
      return `Cartão final ${p.numero.slice(-4)} em ${p.parcelas}x`;
    case "boleto":
      return "Boleto bancário";
  }
}
```
:::fim
