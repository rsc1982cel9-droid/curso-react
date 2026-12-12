# Variáveis e tipos

Você já sabe lógica. Agora é só aprender **como se escreve** em JavaScript.

```js
const nome = "Ana";      // não muda
let idade = 30;          // pode mudar
idade = 31;
```

> 💡 Regra: use `const` sempre. Troque para `let` só quando precisar reatribuir. Esqueça o `var` (é antigo).

## Tipos principais

| Tipo | Exemplo |
|---|---|
| `string` | `"texto"`, `'texto'`, `` `texto` `` |
| `number` | `42`, `3.14` (inteiro e decimal são o mesmo tipo) |
| `boolean` | `true`, `false` |
| `null` | "vazio de propósito" |
| `undefined` | "ainda não tem valor" |
| `object` / `array` | `{ nome: "Ana" }`, `[1, 2, 3]` |

## Template strings

Com crase você mistura texto e variáveis:

```js
const produto = "Café";
const preco = 7.5;
console.log(`${produto} custa R$ ${preco.toFixed(2)}`); // Café custa R$ 7.50
```

## Comparação: sempre `===`

```js
5 == "5";   // true  😱 (converte o tipo)
5 === "5";  // false ✅ (compara valor e tipo)
```

## Operadores que você vai ver muito

```js
const temNome = nome && nome.length > 0;   // E
const apelido = null ?? "Sem apelido";     // ?? = valor padrão se null/undefined
const status = idade >= 18 ? "adulto" : "menor"; // ternário (if em uma linha)
```

```playground
<script>
  const nome = "Ana";
  let pontos = 10;
  pontos = pontos + 5;

  console.log(`${nome} tem ${pontos} pontos`);
  console.log(typeof nome, typeof pontos, typeof true);
  console.log(pontos >= 15 ? "Passou de nível!" : "Continue jogando");
  console.log(10 / 3, Math.round(10 / 3), (10 / 3).toFixed(2));
</script>
```

:::exercicio Conversor de temperatura
Crie `const celsius = 25` e mostre no console: `25°C = 77°F`. Fórmula: `F = C * 9 / 5 + 32`.
:::solucao
```js
const celsius = 25;
const fahrenheit = celsius * 9 / 5 + 32;
console.log(`${celsius}°C = ${fahrenheit}°F`);
```
:::fim
