# Terminal sem medo

Todo dev usa o terminal: para criar projetos, instalar pacotes, rodar o servidor e usar o Git. No Windows usaremos o **PowerShell** (já vem instalado — ou use o terminal do VS Code com `Ctrl + ´`).

## Os 6 comandos que resolvem 90% dos casos

```powershell
pwd                  # mostra em qual pasta você está
ls                   # lista arquivos e pastas
cd Documentos        # entra na pasta
cd ..                # volta uma pasta
mkdir projetos       # cria uma pasta
code .               # abre a pasta atual no VS Code
```

## Na prática

```powershell
cd ~                       # vai para sua pasta de usuário
mkdir estudos
cd estudos
mkdir meus-estudos-react
cd meus-estudos-react
code .
```

> 💡 Aperte `Tab` para completar nomes de pastas e `↑` para repetir comandos anteriores. Economiza muito tempo.

> ⚠️ Evite espaços e acentos em nomes de pastas de projeto: use `meu-projeto`, não `Meu Projeto`.

:::exercicio Navegue sozinho
Pelo terminal: crie a pasta `treino`, entre nela, crie as pastas `a` e `b`, liste o conteúdo e volte para a pasta anterior.
:::solucao
```powershell
mkdir treino
cd treino
mkdir a
mkdir b
ls
cd ..
```
:::fim
