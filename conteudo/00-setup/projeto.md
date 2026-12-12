## O desafio

Criar do zero, **só pelo terminal e pelo VS Code**, a pasta onde você vai guardar seus estudos, e publicá-la no GitHub. Esse repositório vai acompanhar você pelo curso inteiro.

## Passo a passo

1. Crie a pasta `meus-estudos-react` e abra no VS Code (`code .`).
2. Crie um `README.md` contando quem você é e o que quer construir.
3. Crie `ola.js` que mostra no terminal seu nome e a data de hoje. Rode com `node ola.js`.
4. `git init`, `git add .` e o primeiro commit.
5. Melhore o README (adicione uma lista de metas) e faça o segundo commit.
6. Crie o repositório no GitHub e faça o `git push`.

## Resultado esperado

```txt
meus-estudos-react/
├── README.md
└── ola.js
```

```powershell
node ola.js
# Olá! Eu sou Ana e hoje é 12/12/2026. Bora aprender React! 🚀
```

> 💡 O `README.md` usa **Markdown**: `#` para título, `-` para listas e `**texto**` para negrito. O GitHub mostra ele formatado na página do repositório.

:::desafio Extra
Use `new Date().toLocaleDateString("pt-BR")` para mostrar a data no formato brasileiro e adicione ao README uma tabela com os 11 módulos do curso para marcar o seu progresso.
:::fim
