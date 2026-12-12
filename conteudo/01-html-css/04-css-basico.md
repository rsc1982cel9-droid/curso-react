# CSS: seletores, cores e fontes

**CSS** diz *como* as coisas aparecem. Uma regra tem um **seletor** (quem) e **declarações** (o quê):

```css
h1 {
  color: tomato;      /* propriedade: valor; */
  font-size: 32px;
}
```

## Onde colocar o CSS

Em um arquivo separado, ligado no `<head>`:

```html
<link rel="stylesheet" href="estilo.css" />
```

## Seletores principais

```css
p { }              /* todas as tags <p> */
.destaque { }      /* elementos com class="destaque" */
#topo { }          /* o elemento com id="topo" */
nav a { }          /* <a> dentro de <nav> */
a:hover { }        /* <a> com o mouse em cima */
```

> 💡 Prefira **classes** para estilizar. Um elemento pode ter várias: `class="card destaque"`.

## Cores, textos e fontes

```playground
<style>
  body {
    font-family: system-ui, sans-serif;
    background: #f5f5f5;
    color: #333;
  }
  h1 {
    color: #6d28d9;
    text-align: center;
  }
  .destaque {
    background: #fef08a;
    font-weight: bold;
  }
  a {
    color: #0891b2;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
</style>

<h1>Aprendendo CSS</h1>
<p>Este parágrafo tem uma parte <span class="destaque">em destaque</span>.</p>
<p>Passe o mouse <a href="#">neste link</a>.</p>
```

Cores podem ser escritas como nome (`tomato`), hexadecimal (`#6d28d9`) ou `rgb(109 40 217)`.

## Unidades

| Unidade | Uso |
|---|---|
| `px` | Tamanho fixo (bordas, detalhes) |
| `rem` | Relativo ao tamanho da fonte da página — ótimo para textos e espaços (`1rem` ≈ 16px) |
| `%` | Relativo ao elemento pai |

:::exercicio Estilize o cartão
No playground, crie uma classe `.alerta` com fundo vermelho claro (`#fee2e2`), texto vermelho escuro (`#991b1b`) e aplique a um novo parágrafo.
:::solucao
```html
<style>
  .alerta {
    background: #fee2e2;
    color: #991b1b;
  }
</style>
<p class="alerta">Atenção: isto é um alerta!</p>
```
:::fim
