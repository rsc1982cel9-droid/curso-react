# if, laços e a sintaxe que você já conhece

Se você sabe lógica, isto é só a "tradução":

```js
const nota = 7;

if (nota >= 7) {
  console.log("Aprovado");
} else if (nota >= 5) {
  console.log("Recuperação");
} else {
  console.log("Reprovado");
}
```

## Laços

```js
for (let i = 0; i < 3; i++) {
  console.log(i);              // 0, 1, 2
}

let tentativas = 0;
while (tentativas < 3) {
  tentativas++;
}

const frutas = ["maçã", "banana", "uva"];
for (const fruta of frutas) {  // percorre os valores de um array
  console.log(fruta);
}
```

## switch

```js
const dia = "sab";
switch (dia) {
  case "sab":
  case "dom":
    console.log("Fim de semana");
    break;
  default:
    console.log("Dia útil");
}
```

## Truthy e falsy

Em um `if`, estes valores contam como **falso**: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Todo o resto é verdadeiro.

```js
const nome = "";
if (!nome) console.log("Preencha o nome"); // entra, pois "" é falsy
```

```playground
<script>
  // FizzBuzz: o clássico das entrevistas
  for (let i = 1; i <= 15; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
  }
</script>
```

:::exercicio Par ou ímpar
Percorra os números de 1 a 10 e mostre `"1 é ímpar"`, `"2 é par"`… usando `for` e o operador `%`.
:::solucao
```js
for (let i = 1; i <= 10; i++) {
  const tipo = i % 2 === 0 ? "par" : "ímpar";
  console.log(`${i} é ${tipo}`);
}
```
:::fim
