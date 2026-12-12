# Git e GitHub

- **Git**: guarda o histórico do seu código. Cada "foto" do projeto é um **commit**. Errou? Volta.
- **GitHub**: site que guarda seus repositórios na nuvem. Também é seu **portfólio** para recrutadores.

## Instalar e configurar (uma vez só)

```powershell
winget install Git.Git
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
git config --global init.defaultBranch main
```

Crie sua conta em [github.com](https://github.com).

## O ciclo do dia a dia

```powershell
git init                       # transforma a pasta em repositório (só 1 vez)
git status                     # o que mudou?
git add .                      # prepara todas as mudanças
git commit -m "Cria página inicial"   # registra uma versão
git log --oneline              # histórico
```

Pense assim: `add` coloca na caixa, `commit` fecha e etiqueta a caixa, `push` envia a caixa para o GitHub.

## Enviar para o GitHub

1. No GitHub, clique em **New repository**, dê um nome e crie (sem README).
2. Copie os comandos que o GitHub mostra. Serão parecidos com:

```powershell
git remote add origin https://github.com/SEU-USUARIO/meus-estudos-react.git
git push -u origin main
```

Depois disso, para enviar novas versões basta `git push`.

> 💡 Mensagens de commit boas dizem **o que** mudou: "Adiciona menu responsivo" é melhor que "ajustes".

> ⚠️ Nunca faça commit de senhas ou chaves. Para isso existe o arquivo `.gitignore` (vamos usar no módulo 07).

:::exercicio Encontre o comando
Você alterou 2 arquivos. Quais 3 comandos, em ordem, levam essas mudanças até o GitHub?
:::solucao
```powershell
git add .
git commit -m "Descreve o que mudou"
git push
```
:::fim
