# VS Code: seu editor de código

O **Visual Studio Code** é o editor mais usado para web. Gratuito, leve e cheio de extensões.

## Instalar

Baixe em [code.visualstudio.com](https://code.visualstudio.com) ou, no terminal do Windows:

```powershell
winget install Microsoft.VisualStudioCode
```

## Extensões essenciais

Abra a aba de extensões (`Ctrl + Shift + X`) e instale:

| Extensão | Para quê |
|---|---|
| **Prettier** | Formata o código sozinho |
| **ESLint** | Aponta erros e más práticas no JS/TS |
| **Live Server** | Abre seu HTML no navegador e atualiza ao salvar |
| **Portuguese (Brazil) Language Pack** | VS Code em português (opcional) |
| **Error Lens** | Mostra os erros na própria linha |

## Configuração recomendada

Aperte `Ctrl + Shift + P`, digite **Open User Settings (JSON)** e cole:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.tabSize": 2,
  "editor.wordWrap": "on",
  "files.autoSave": "onFocusChange"
}
```

## Atalhos que você vai usar todo dia

| Atalho | Ação |
|---|---|
| `Ctrl + P` | Abrir arquivo pelo nome |
| `Ctrl + Shift + P` | Paleta de comandos (faz tudo) |
| `Ctrl + ´` | Abrir/fechar o terminal |
| `Alt + ↑ / ↓` | Mover linha |
| `Ctrl + D` | Selecionar a próxima ocorrência da palavra |
| `Ctrl + /` | Comentar/descomentar |

> 💡 No HTML, digite `!` e aperte `Tab`: o VS Code cria a estrutura da página inteira (isso se chama **Emmet**).

:::exercicio Teste o Emmet
Crie um arquivo `teste.html`, digite `!` + `Tab`. Depois, dentro do `<body>`, digite `ul>li*3` + `Tab`. O que aconteceu?
:::solucao
O Emmet criou uma lista com 3 itens:
```html
<ul>
  <li></li>
  <li></li>
  <li></li>
</ul>
```
:::fim
