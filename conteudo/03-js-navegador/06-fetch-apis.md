# fetch: buscando dados de APIs

Uma **API** é um endereço que devolve dados (geralmente em JSON) em vez de uma página. Com `fetch` você busca esses dados:

```js
async function buscarSeries(termo) {
  const resposta = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(termo)}`);

  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status}`);
  }

  const dados = await resposta.json();
  return dados;
}
```

1. `fetch(url)` → espera a resposta.
2. Confere `resposta.ok` (status 200–299). `fetch` **não** dá erro sozinho em 404/500!
3. `resposta.json()` → converte para objeto/array.

> 💡 `encodeURIComponent` prepara o texto para a URL (espaços, acentos).

## Os 3 estados de toda tela com dados

**Carregando → Sucesso → Erro**. Você vai repetir isso em React o curso todo.

```playground
<style>
  body { font-family: system-ui; padding: 16px; background: #0f172a; color: #e2e8f0; }
  input { padding: 10px; width: 65%; border-radius: 8px; border: none; }
  button { padding: 10px 14px; border-radius: 8px; border: none; background: #22c55e; font-weight: bold; }
  .grade { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px; margin-top: 16px; }
  .card { background: #1e293b; border-radius: 10px; overflow: hidden; font-size: .85rem; }
  .card img { width: 100%; aspect-ratio: 2/3; object-fit: cover; display: block; background: #334155; }
  .card p { margin: 6px 8px; }
</style>

<form id="form">
  <input id="busca" value="friends" placeholder="Nome da série" />
  <button>Buscar</button>
</form>
<p id="status"></p>
<div class="grade" id="grade"></div>

<script>
  const grade = document.querySelector("#grade");
  const status = document.querySelector("#status");

  async function buscar(termo) {
    status.textContent = "Carregando...";
    grade.innerHTML = "";
    try {
      const resp = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(termo)}`);
      if (!resp.ok) throw new Error(`Erro ${resp.status}`);
      const dados = await resp.json();

      status.textContent = dados.length ? `${dados.length} resultado(s)` : "Nada encontrado 😕";
      dados.forEach(({ show }) => {
        const card = document.createElement("div");
        card.className = "card";
        const img = document.createElement("img");
        img.src = show.image?.medium ?? "";
        img.alt = show.name;
        const nome = document.createElement("p");
        nome.textContent = `${show.name} (${show.premiered?.slice(0, 4) ?? "?"})`;
        card.append(img, nome);
        grade.append(card);
      });
    } catch (erro) {
      status.textContent = "Não foi possível buscar: " + erro.message;
    }
  }

  document.querySelector("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    buscar(document.querySelector("#busca").value);
  });
  buscar("friends");
</script>
```

> 💡 Abra **F12 → Network** e faça uma busca: você vê a requisição e o JSON que voltou.

## APIs gratuitas para praticar (sem cadastro)

| API | Endereço |
|---|---|
| Séries (TVMaze) | `https://api.tvmaze.com/search/shows?q=batman` |
| Pokémon | `https://pokeapi.co/api/v2/pokemon/pikachu` |
| Países | `https://restcountries.com/v3.1/name/brazil` |
| Usuários falsos | `https://jsonplaceholder.typicode.com/users` |

:::desafio Pokédex
Crie uma página com um campo e um botão: ao buscar um nome (ex.: `pikachu`), mostre a imagem (`sprites.front_default`), o nome, os tipos (`types`) e o peso. Trate o erro de Pokémon não encontrado.
:::solucao
```html
<input id="nome" value="pikachu" /> <button id="ir">Buscar</button>
<div id="saida"></div>
<script>
  document.querySelector("#ir").addEventListener("click", async () => {
    const saida = document.querySelector("#saida");
    const nome = document.querySelector("#nome").value.toLowerCase().trim();
    saida.textContent = "Carregando...";
    try {
      const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
      if (!resp.ok) throw new Error("Pokémon não encontrado");
      const p = await resp.json();
      saida.innerHTML = "";
      const img = document.createElement("img");
      img.src = p.sprites.front_default;
      const info = document.createElement("p");
      info.textContent = `${p.name} · tipos: ${p.types.map((t) => t.type.name).join(", ")} · ${p.weight / 10} kg`;
      saida.append(img, info);
    } catch (erro) {
      saida.textContent = erro.message;
    }
  });
</script>
```
:::fim
