# Box model: todo elemento é uma caixa

Cada elemento é uma caixa com 4 camadas, de dentro para fora:

```txt
┌─────────── margin (espaço fora) ───────────┐
│  ┌──────── border (borda) ──────────────┐  │
│  │  ┌───── padding (espaço dentro) ──┐  │  │
│  │  │         conteúdo               │  │  │
│  │  └────────────────────────────────┘  │  │
│  └──────────────────────────────────────┘  │
└────────────────────────────────────────────┘
```

```css
.card {
  padding: 16px;              /* dentro */
  border: 2px solid #ddd;     /* borda */
  margin: 24px;               /* fora */
  border-radius: 12px;        /* cantos arredondados */
}
```

Atalhos: `padding: 10px 20px` = 10px em cima/baixo e 20px nos lados.

## O ajuste que todo projeto usa

Por padrão, `width` não inclui padding e borda — o que confunde. Coloque isto no início de todo CSS:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

## Bloco x em linha

- **block** (`div`, `p`, `h1`, `section`): ocupa a linha inteira.
- **inline** (`span`, `a`, `strong`): ocupa só o tamanho do conteúdo, não aceita `width`.

```playground
<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui; background: #eef2ff; }
  .card {
    background: white;
    width: 260px;
    padding: 20px;
    margin: 20px auto;   /* auto nos lados = centraliza */
    border: 1px solid #c7d2fe;
    border-radius: 16px;
    box-shadow: 0 6px 20px rgb(0 0 0 / 0.08);
  }
  .card h2 { margin: 0 0 8px; }
  .card p { margin: 0; color: #555; }
</style>

<div class="card">
  <h2>Card</h2>
  <p>Mude padding, margin e border-radius e veja a caixa mudar.</p>
</div>
```

> 💡 No DevTools (F12 → Elements), passe o mouse num elemento: o navegador pinta margin (laranja) e padding (verde).

:::exercicio Botão bonito
Crie um link `<a class="botao">` que pareça um botão: fundo roxo, texto branco, `padding` de 12px por 24px, cantos arredondados e sem sublinhado. Use `display: inline-block`.
:::solucao
```html
<style>
  .botao {
    display: inline-block;
    background: #6d28d9;
    color: white;
    padding: 12px 24px;
    border-radius: 999px;
    text-decoration: none;
  }
  .botao:hover { background: #5b21b6; }
</style>
<a class="botao" href="#">Quero aprender</a>
```
:::fim
