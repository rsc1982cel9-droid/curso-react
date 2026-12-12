# Node.js: JavaScript fora do navegador

O **Node.js** roda JavaScript no seu computador. Vamos usá-lo o curso todo: para rodar scripts, criar projetos React e, no módulo 07, construir APIs.

Junto com ele vem o **npm**, que instala bibliotecas (pacotes) feitas por outras pessoas.

## Instalar (versão LTS)

```powershell
winget install OpenJS.NodeJS.LTS
```

Feche e abra o terminal, depois confira:

```powershell
node -v    # ex.: v24.x
npm -v     # ex.: 11.x
```

> 💡 **LTS** = versão de suporte longo. É a mais estável — sempre prefira ela.

## Seu primeiro script

Crie o arquivo `ola.js`:

```js ola.js
const nome = "Dev";
const hora = new Date().getHours();

console.log(`Olá, ${nome}!`);
console.log(hora < 12 ? "Bom dia ☀️" : "Boa tarde/noite 🌙");
```

E rode no terminal, na mesma pasta:

```powershell
node ola.js
```

`console.log` mostra algo no terminal. É a forma mais simples de ver o que seu código está fazendo.

## Teste aqui mesmo

O playground também tem console. Rode e veja a saída embaixo do resultado:

```playground
<script>
  const nome = "Dev";
  for (let i = 1; i <= 3; i++) {
    console.log(`Contando ${i}...`);
  }
  console.log(`Pronto, ${nome}!`);
</script>
```

:::exercicio Tabuada no terminal
Crie `tabuada.js` que mostra a tabuada do 7 (de 7 x 1 até 7 x 10) usando um `for`. Rode com `node tabuada.js`.
:::dica
Use um template string: `` `7 x ${i} = ${7 * i}` ``.
:::solucao
```js tabuada.js
for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}
```
:::fim
