# Grid: layouts em linhas e colunas

Flexbox = uma direção. **Grid** = duas (linhas **e** colunas). Perfeito para galerias, cards e o layout geral da página.

```css
.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 colunas iguais */
  gap: 16px;
}
```

`fr` = uma fração do espaço livre. `1fr 2fr` = a segunda coluna é o dobro da primeira.

## O truque mais útil do CSS

Colunas que se ajustam sozinhas ao tamanho da tela, **sem media query**:

```css
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
```

"Crie quantas colunas couberem, cada uma com no mínimo 200px."

```playground
<style>
  body { font-family: system-ui; padding: 16px; background: #f8fafc; }
  .galeria {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 16px;
  }
  .card {
    background: white; border-radius: 12px; overflow: hidden;
    box-shadow: 0 4px 12px rgb(0 0 0 / .08);
  }
  .card img { width: 100%; display: block; }
  .card p { margin: 0; padding: 10px; }
  .destaque { grid-column: span 2; }  /* ocupa 2 colunas */
</style>

<div class="galeria">
  <div class="card destaque"><img src="https://picsum.photos/400/200?1" alt=""><p>Destaque</p></div>
  <div class="card"><img src="https://picsum.photos/200/200?2" alt=""><p>Foto 2</p></div>
  <div class="card"><img src="https://picsum.photos/200/200?3" alt=""><p>Foto 3</p></div>
  <div class="card"><img src="https://picsum.photos/200/200?4" alt=""><p>Foto 4</p></div>
  <div class="card"><img src="https://picsum.photos/200/200?5" alt=""><p>Foto 5</p></div>
</div>
```

> 💡 Arraste a divisória do playground (ou redimensione a janela): as colunas se reorganizam sozinhas.

## Layout de página com áreas

```css
.pagina {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "topo   topo"
    "menu   conteudo"
    "rodape rodape";
}
header { grid-area: topo; }
aside  { grid-area: menu; }
main   { grid-area: conteudo; }
footer { grid-area: rodape; }
```

> 💡 Regra prática: **Grid para o layout da página e listas de cards; Flexbox para alinhar coisas dentro de um componente** (menu, botões, cabeçalho de card).

:::exercicio Painel
Monte um painel com 4 caixas de números ("Vendas", "Clientes"…) em grid de 4 colunas, com 12px de espaço. Depois troque para `auto-fill` com mínimo de 150px.
:::solucao
```html
<style>
  .painel { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
  .caixa { background: #ecfccb; padding: 16px; border-radius: 12px; }
  .caixa b { display: block; font-size: 1.6rem; }
</style>
<div class="painel">
  <div class="caixa"><b>128</b>Vendas</div>
  <div class="caixa"><b>54</b>Clientes</div>
  <div class="caixa"><b>R$ 9 mil</b>Receita</div>
  <div class="caixa"><b>4,8</b>Avaliação</div>
</div>
```
:::fim
