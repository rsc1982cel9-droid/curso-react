# Objetos, desestruturação e spread

Objetos agrupam dados relacionados em pares **chave: valor**:

```js
const usuario = {
  nome: "Ana",
  idade: 30,
  endereco: { cidade: "Recife" },
  saudar() {
    return `Oi, eu sou ${this.nome}`;
  },
};

usuario.nome;              // "Ana"
usuario["idade"];          // 30
usuario.endereco.cidade;   // "Recife"
usuario.email?.trim();     // undefined (o ?. evita erro quando não existe)
```

## Desestruturação: tirar valores de dentro

```js
const { nome, idade } = usuario;          // de objetos
const [primeiro, segundo] = ["a", "b"];  // de arrays

// direto nos parâmetros (muito usado em React!)
const apresentar = ({ nome, idade }) => `${nome}, ${idade} anos`;
apresentar(usuario);
```

## Spread (`...`): copiar e combinar

```js
const atualizado = { ...usuario, idade: 31 };  // cópia com idade trocada
const nums = [1, 2];
const mais = [...nums, 3];                       // [1, 2, 3]
```

> 💡 Em React você **nunca altera** o estado diretamente. Você cria uma cópia com `...` e muda o que precisa. Pratique isso agora!

## Percorrer um objeto

```js
Object.keys(usuario);     // ["nome", "idade", ...]
Object.entries({ a: 1, b: 2 }).forEach(([chave, valor]) => console.log(chave, valor));
```

## JSON

O formato que APIs usam para trocar dados:

```js
const texto = JSON.stringify({ nome: "Ana" }); // '{"nome":"Ana"}'
const obj = JSON.parse(texto);                  // volta a ser objeto
```

```playground
<script>
  const tarefa = { id: 1, titulo: "Estudar JS", feita: false };

  // "marcar como feita" sem alterar o original
  const feita = { ...tarefa, feita: true };
  console.log(tarefa.feita, feita.feita); // false true

  const tarefas = [tarefa, { id: 2, titulo: "Fazer exercício", feita: false }];

  // alternar a tarefa 2 — exatamente como faremos em React
  const novas = tarefas.map((t) => (t.id === 2 ? { ...t, feita: !t.feita } : t));
  console.log(novas);

  const { titulo, ...resto } = tarefa;
  console.log(titulo, resto);
</script>
```

:::exercicio Perfil
Dado `const perfil = { nome: "Bruno", cidade: "Natal", skills: ["HTML"] }`, crie `novoPerfil` com a cidade trocada para "Fortaleza" e a skill "CSS" adicionada ao array — **sem alterar** `perfil`.
:::solucao
```js
const novoPerfil = {
  ...perfil,
  cidade: "Fortaleza",
  skills: [...perfil.skills, "CSS"],
};
```
:::fim
