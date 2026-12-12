# Funções e arrow functions

Três jeitos de escrever a mesma função:

```js
// 1. declaração
function somar(a, b) {
  return a + b;
}

// 2. arrow function (a mais usada em React)
const somar2 = (a, b) => {
  return a + b;
};

// 3. arrow com retorno direto (uma linha, sem chaves e sem return)
const somar3 = (a, b) => a + b;
```

> 💡 Com um parâmetro só, os parênteses são opcionais: `const dobro = n => n * 2;`

## Parâmetro com valor padrão

```js
const saudar = (nome = "visitante") => `Olá, ${nome}!`;
saudar();        // "Olá, visitante!"
saudar("Ana");   // "Olá, Ana!"
```

## Funções são valores

Você pode guardar funções em variáveis e **passar funções para outras funções**. Isso se chama *callback* e é a base de arrays, eventos e React:

```js
const executarDuasVezes = (acao) => {
  acao();
  acao();
};

executarDuasVezes(() => console.log("Oi!"));
```

```playground
<script>
  const calcularDesconto = (preco, porcentagem = 10) => preco - preco * porcentagem / 100;
  const formatar = (valor) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  console.log(formatar(calcularDesconto(200)));       // 10% padrão
  console.log(formatar(calcularDesconto(200, 25)));   // 25%

  const aplicar = (valores, funcao) => {
    for (const v of valores) console.log(funcao(v));
  };
  aplicar([1, 2, 3], (n) => n * 10);
</script>
```

:::exercicio IMC
Crie a arrow function `calcularImc(peso, altura)` que retorna o IMC (`peso / altura²`) com 1 casa decimal, e uma função `classificar(imc)` que retorna `"abaixo"`, `"normal"` (18,5 a 24,9) ou `"acima"`.
:::dica
`altura ** 2` é altura ao quadrado. `Number(x.toFixed(1))` arredonda para 1 casa.
:::solucao
```js
const calcularImc = (peso, altura) => Number((peso / altura ** 2).toFixed(1));

const classificar = (imc) => {
  if (imc < 18.5) return "abaixo";
  if (imc < 25) return "normal";
  return "acima";
};

const imc = calcularImc(70, 1.75);
console.log(imc, classificar(imc)); // 22.9 normal
```
:::fim
