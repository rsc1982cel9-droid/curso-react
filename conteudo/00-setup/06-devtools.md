# DevTools: o raio-x do navegador

Aperte **F12** em qualquer site. Você vai usar estas abas o tempo todo:

| Aba | Para quê |
|---|---|
| **Elements** | Ver e editar o HTML e o CSS ao vivo |
| **Console** | Ver erros e testar JavaScript |
| **Network** | Ver as requisições (útil quando usarmos APIs) |
| **Application** | Ver dados salvos, como o `localStorage` |

## Experimente agora

1. Aperte F12 nesta página e vá na aba **Elements**.
2. Clique na setinha (canto superior esquerdo) e depois em um título da página.
3. Mude o texto ou a cor no painel. Nada é salvo — é só um teste seguro.

## Console = calculadora JavaScript

Na aba **Console**, digite e aperte Enter:

```js
2 + 2
"react".toUpperCase()
document.title
```

> 💡 O progresso deste curso fica salvo no navegador. Veja em **Application → Local Storage → cr-progresso**.

## Celular no computador

Aperte `Ctrl + Shift + M` com o DevTools aberto: você vê o site como no celular. Vamos usar muito no módulo de CSS responsivo.

:::exercicio Mude o mundo (só no seu navegador)
Abra um site de notícias, use o Elements para trocar uma manchete por "Estou aprendendo React!" e tire um print. Recarregue a página: o que acontece?
:::solucao
A manchete volta ao normal. O DevTools altera só a cópia da página que está no seu navegador — ótimo para testar ideias sem quebrar nada.
:::fim
