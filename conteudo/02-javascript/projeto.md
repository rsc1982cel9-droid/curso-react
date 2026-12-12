## O desafio

Criar um programa em Node.js que analisa uma lista de gastos e mostra um **relatório** no terminal. Só lógica — exatamente o tipo de código que depois vai morar dentro dos seus componentes React.

## Resultado esperado

```txt
💰 RELATÓRIO DE GASTOS — Dezembro

Total gasto: R$ 2.153,40
Maior gasto: Aluguel (R$ 1.200,00)

Por categoria:
┌─────────┬──────────────┬──────────────┐
│ (index) │ categoria    │ total        │
├─────────┼──────────────┼──────────────┤
│ 0       │ 'moradia'    │ 'R$ 1.380,00'│
│ 1       │ 'mercado'    │ 'R$ 512,90'  │
│ ...     │              │              │
└─────────┴──────────────┴──────────────┘

Gastos com lazer:
- Cinema: R$ 60,00
- Show: R$ 150,00
```

## Estrutura

```txt
02-calculadora-gastos/
├── package.json     ("type": "module")
├── dados.js         a lista de gastos
├── gastos.js        as funções (export)
└── main.js          monta o relatório (import)
```

## Como começar

1. Copie `projetos/02-calculadora-gastos/inicio` para o seu repositório.
2. Complete as funções em `gastos.js` (cada uma tem um `TODO`).
3. Rode `node main.js` até o relatório aparecer completo.

> 💡 Faça uma função por vez e teste com `console.log` antes de passar para a próxima.

:::desafio Extra
Adicione uma função `gastosDoMes(lista, mes)` que filtra pela data (`"2026-12-05"` → mês 12) e uma `mediaDiaria(lista)`. Mostre as duas no relatório.
:::fim
