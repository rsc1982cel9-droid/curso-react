# Sua primeira página HTML

**HTML** descreve *o que* é cada coisa na página: um título, um parágrafo, uma imagem. Cada coisa é uma **tag**:

```html
<p>Isto é um parágrafo.</p>
<!-- abre    conteúdo     fecha -->
```

## A estrutura de toda página

```html index.html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Minha página</title>
  </head>
  <body>
    <h1>Olá, mundo!</h1>
    <p>Minha primeira página.</p>
  </body>
</html>
```

- `<head>`: informações *sobre* a página (título da aba, acentos, ajuste para celular).
- `<body>`: tudo que aparece na tela.

> 💡 No VS Code, digite `!` + `Tab` para gerar essa estrutura.

## As tags do dia a dia

| Tag | Para quê |
|---|---|
| `<h1>` a `<h6>` | Títulos (h1 = mais importante, use um por página) |
| `<p>` | Parágrafo |
| `<a href="...">` | Link |
| `<img src="..." alt="...">` | Imagem (não fecha) |
| `<strong>` / `<em>` | Importante (negrito) / ênfase (itálico) |
| `<br>` | Quebra de linha |

**Atributos** são configurações dentro da tag: `href`, `src`, `alt`…

```playground
<h1>Ana Souza</h1>
<h2>Desenvolvedora em formação</h2>
<p>Estou aprendendo <strong>HTML</strong>, CSS e <em>React</em>.</p>
<img src="https://picsum.photos/200" alt="Foto aleatória" width="200" />
<p>Me encontre no <a href="https://github.com" target="_blank">GitHub</a>.</p>
```

> 💡 O `alt` descreve a imagem para quem usa leitor de tela e aparece se a imagem não carregar. Sempre preencha.

:::exercicio Cartão de visita
No playground acima, transforme a página no **seu** cartão: seu nome no `h1`, sua profissão atual no `h2`, um parágrafo sobre por que quer programar e um link para o seu GitHub.
:::fim
