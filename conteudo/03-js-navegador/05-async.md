# Código assíncrono: Promises e async/await

Algumas tarefas demoram: buscar dados na internet, ler um arquivo, esperar um tempo. O JavaScript **não para** esperando — ele segue e volta quando o resultado chega.

```js
console.log("1");
setTimeout(() => console.log("2 (depois de 1s)"), 1000);
console.log("3");
// saída: 1, 3, 2
```

## Promise = "promessa de um valor futuro"

Ela pode **resolver** (deu certo) ou **rejeitar** (deu erro).

```js
const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
```

## async/await: escrever assíncrono como se fosse normal

```js
async function iniciar() {
  console.log("Carregando...");
  await esperar(1000);          // pausa ESTA função até a promise resolver
  console.log("Pronto!");
}
```

- `await` só funciona dentro de função `async`.
- Uma função `async` sempre devolve uma Promise.

## Tratando erros com try/catch

```js
async function carregar() {
  try {
    const dados = await algoQuePodeFalhar();
    console.log(dados);
  } catch (erro) {
    console.error("Deu ruim:", erro.message);
  } finally {
    console.log("Sempre executa (bom para esconder o 'carregando')");
  }
}
```

```playground
<script>
  const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const sortearPedido = () =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() > 0.3 ? resolve("🍕 Pizza entregue!") : reject(new Error("Motoboy se perdeu 🛵"));
      }, 800);
    });

  async function pedir() {
    console.log("Fazendo pedido...");
    try {
      const msg = await sortearPedido();
      console.log(msg);
    } catch (erro) {
      console.error(erro.message);
    } finally {
      console.log("Fim. Clique em Restaurar para pedir de novo.");
    }
  }

  pedir();
</script>
```

## Várias ao mesmo tempo

```js
const [usuario, posts] = await Promise.all([buscarUsuario(), buscarPosts()]);
```

:::exercicio Contagem regressiva
Usando a função `esperar` e um `for` com `await`, mostre no console 3, 2, 1 (um por segundo) e depois "🚀 Decolar!".
:::solucao
```js
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function contagem() {
  for (let i = 3; i >= 1; i--) {
    console.log(i);
    await esperar(1000);
  }
  console.log("🚀 Decolar!");
}
contagem();
```
:::fim
