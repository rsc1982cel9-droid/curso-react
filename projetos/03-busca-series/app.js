// Estado
const CHAVE = "series-favoritas";
let resultados = [];
let favoritos = JSON.parse(localStorage.getItem(CHAVE)) ?? [];
let aba = "busca";

const grade = document.querySelector("#grade");
const status = document.querySelector("#status");

// Busca na API do TVMaze e guarda só o que interessa
async function buscar(termo) {
  aba = "busca";
  status.textContent = "Carregando...";
  resultados = [];
  render();
  try {
    const resp = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(termo)}`);
    if (!resp.ok) throw new Error(`Erro ${resp.status}`);
    const dados = await resp.json();
    resultados = dados.map(({ show }) => ({
      id: show.id,
      nome: show.name,
      ano: show.premiered?.slice(0, 4) ?? "—",
      nota: show.rating?.average ?? null,
      imagem: show.image?.medium ?? "",
    }));
    status.textContent = resultados.length ? `${resultados.length} resultado(s) para "${termo}"` : "Nada encontrado 😕";
  } catch (erro) {
    status.textContent = `Não foi possível buscar: ${erro.message}`;
  }
  render();
}

function alternarFavorito(id) {
  const ehFavorito = favoritos.some((s) => s.id === id);
  if (ehFavorito) {
    favoritos = favoritos.filter((s) => s.id !== id);
  } else {
    const serie = resultados.find((s) => s.id === id);
    if (serie) favoritos = [...favoritos, serie];
  }
  localStorage.setItem(CHAVE, JSON.stringify(favoritos));
  render();
}

function criarCard(serie) {
  const card = document.createElement("article");
  card.className = "card";

  const img = document.createElement("img");
  img.src = serie.imagem;
  img.alt = `Pôster de ${serie.nome}`;
  img.loading = "lazy";

  const info = document.createElement("div");
  info.className = "info";
  const titulo = document.createElement("h3");
  titulo.textContent = serie.nome;
  const detalhes = document.createElement("p");
  detalhes.textContent = `${serie.ano} · ⭐ ${serie.nota ?? "sem nota"}`;
  info.append(titulo, detalhes);

  const fav = document.createElement("button");
  const ehFavorito = favoritos.some((s) => s.id === serie.id);
  fav.className = "fav";
  fav.textContent = ehFavorito ? "⭐" : "☆";
  fav.dataset.id = serie.id;
  fav.setAttribute("aria-label", ehFavorito ? "Remover dos favoritos" : "Adicionar aos favoritos");

  card.append(img, info, fav);
  return card;
}

function render() {
  const lista = aba === "busca" ? resultados : favoritos;
  grade.replaceChildren(...lista.map(criarCard));
  if (aba === "favoritos") status.textContent = favoritos.length ? `${favoritos.length} favorita(s)` : "Nenhuma favorita ainda.";
  document.querySelectorAll("#abas button").forEach((b) => b.classList.toggle("ativo", b.dataset.aba === aba));
}

// Eventos
document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const termo = document.querySelector("#busca").value.trim();
  if (termo) buscar(termo);
});

grade.addEventListener("click", (e) => {
  if (e.target.dataset.id) alternarFavorito(Number(e.target.dataset.id));
});

document.querySelector("#abas").addEventListener("click", (e) => {
  if (!e.target.dataset.aba) return;
  aba = e.target.dataset.aba;
  render();
});

buscar("star");
