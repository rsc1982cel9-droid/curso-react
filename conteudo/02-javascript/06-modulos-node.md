# Módulos: dividir o código em arquivos

Projetos reais têm dezenas de arquivos. Cada arquivo é um **módulo** que exporta o que outros podem usar.

```js utils.js
export const formatarMoeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const somar = (lista) => lista.reduce((a, b) => a + b, 0);

export default function saudacao(nome) {
  return `Olá, ${nome}!`;
}
```

```js main.js
import saudacao, { formatarMoeda, somar } from "./utils.js";

console.log(saudacao("Ana"));
console.log(formatarMoeda(somar([10, 20.5])));  // R$ 30,50
```

- `export` nomeado → importa com chaves `{ }`, com o mesmo nome.
- `export default` → um por arquivo, importa sem chaves e com o nome que quiser.

## Rodando no Node

Para usar `import` no Node, crie um `package.json` na pasta:

```powershell
npm init -y
```

E adicione `"type": "module"` nele:

```json package.json
{
  "name": "meu-projeto",
  "type": "module"
}
```

Agora é só rodar:

```powershell
node main.js
```

> 💡 Em React vai ser igual: cada componente em um arquivo, com `export default`.

## Bônus: mostrando tabelas

```js
console.table([
  { item: "Café", preco: 8 },
  { item: "Pão", preco: 1 },
]);
```

:::exercicio Calculadora modular
Crie `matematica.js` exportando `somar`, `subtrair`, `multiplicar` e `dividir` (que retorna `"Erro: divisão por zero"` quando o divisor é 0). Importe em `main.js` e teste todas.
:::solucao
```js matematica.js
export const somar = (a, b) => a + b;
export const subtrair = (a, b) => a - b;
export const multiplicar = (a, b) => a * b;
export const dividir = (a, b) => (b === 0 ? "Erro: divisão por zero" : a / b);
```
```js main.js
import { somar, subtrair, multiplicar, dividir } from "./matematica.js";

console.log(somar(2, 3), subtrair(10, 4), multiplicar(3, 3), dividir(9, 0));
```
:::fim
