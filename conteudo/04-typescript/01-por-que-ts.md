# Por que TypeScript?

TypeScript é **JavaScript + tipos**. Você escreve `.ts`, ele confere os tipos e gera JavaScript normal.

Veja um erro clássico de JS que só aparece quando o usuário usa:

```js
function total(itens) {
  return itens.reduce((s, i) => s + i.preco, 0);
}
total([{ nome: "Café", valor: 8 }]); // NaN 😱 (era "valor", não "preco")
```

Em TypeScript, o editor sublinha o erro **antes de rodar**:

```ts
type Item = { nome: string; preco: number };

function total(itens: Item[]): number {
  return itens.reduce((s, i) => s + i.preco, 0);
}

total([{ nome: "Café", valor: 8 }]);
// ❌ Object literal may only specify known properties, and 'valor' does not exist in type 'Item'.
```

## O que você ganha

- **Erros pegos no editor**, não em produção.
- **Autocompletar**: digite `item.` e veja tudo que existe.
- **Código que se documenta**: os tipos dizem o que cada função espera.
- É o padrão do mercado em projetos React e Node.

## Experimente sem instalar nada

Abra o [TypeScript Playground](https://www.typescriptlang.org/play), cole o exemplo acima e passe o mouse no erro.

## Rodando no seu PC

```powershell
mkdir treino-ts
cd treino-ts
npm init -y
npm install -D typescript tsx
```

```ts ola.ts
const nome: string = "Ana";
console.log(`Olá, ${nome.toUpperCase()}!`);
```

```powershell
npx tsx ola.ts      # roda direto o .ts
npx tsc --noEmit    # só confere os tipos (precisa de um tsconfig.json: npx tsc --init)
```

> 💡 O TypeScript **não roda no navegador**. Ferramentas como Vite e tsx removem os tipos e entregam JavaScript. Os tipos existem só para te ajudar enquanto programa.

:::exercicio Ache o bug
Sem rodar, que erro o TypeScript apontaria aqui?
```ts
let pontos = 10;
pontos = "dez";
```
:::solucao
`Type 'string' is not assignable to type 'number'`. O TS **inferiu** que `pontos` é `number` pelo valor inicial e não deixa trocar para texto.
:::fim
