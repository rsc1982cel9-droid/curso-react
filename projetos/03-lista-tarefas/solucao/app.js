// ====== 1. ESTADO ======
const CHAVE = "lista-tarefas";
let tarefas = JSON.parse(localStorage.getItem(CHAVE)) ?? [];
let filtro = "todas";

const form = document.querySelector("#form");
const campo = document.querySelector("#campo");
const lista = document.querySelector("#lista");
const vazio = document.querySelector("#vazio");
const contador = document.querySelector("#contador");
const filtros = document.querySelector("#filtros");
const limpar = document.querySelector("#limpar");

// ====== 2. AÇÕES ======
function adicionar(texto) {
  tarefas = [...tarefas, { id: Date.now(), texto, feita: false }];
  atualizar();
}

function alternar(id) {
  tarefas = tarefas.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t));
  atualizar();
}

function remover(id) {
  tarefas = tarefas.filter((t) => t.id !== id);
  atualizar();
}

function limparFeitas() {
  tarefas = tarefas.filter((t) => !t.feita);
  atualizar();
}

// ====== 3. ATUALIZAR ======
function atualizar() {
  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
  render();
}

// ====== 4. RENDER ======
function tarefasVisiveis() {
  if (filtro === "pendentes") return tarefas.filter((t) => !t.feita);
  if (filtro === "feitas") return tarefas.filter((t) => t.feita);
  return tarefas;
}

function criarItem(t) {
  const li = document.createElement("li");
  li.className = "tarefa";
  li.classList.toggle("feita", t.feita);

  const caixa = document.createElement("input");
  caixa.type = "checkbox";
  caixa.checked = t.feita;
  caixa.dataset.acao = "alternar";
  caixa.dataset.id = t.id;
  caixa.setAttribute("aria-label", `Concluir ${t.texto}`);

  const texto = document.createElement("span");
  texto.textContent = t.texto;

  const botao = document.createElement("button");
  botao.className = "remover";
  botao.dataset.acao = "remover";
  botao.dataset.id = t.id;
  botao.setAttribute("aria-label", `Excluir ${t.texto}`);
  botao.textContent = "🗑️";

  li.append(caixa, texto, botao);
  return li;
}

function render() {
  const visiveis = tarefasVisiveis();
  lista.replaceChildren(...visiveis.map(criarItem));
  vazio.hidden = visiveis.length > 0;

  const pendentes = tarefas.filter((t) => !t.feita).length;
  contador.textContent = `${pendentes} ${pendentes === 1 ? "pendente" : "pendentes"}`;

  filtros.querySelectorAll("button").forEach((b) => b.classList.toggle("ativo", b.dataset.filtro === filtro));
  limpar.hidden = !tarefas.some((t) => t.feita);
}

// ====== EVENTOS ======
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = campo.value.trim();
  if (!texto) return;
  adicionar(texto);
  campo.value = "";
  campo.focus();
});

lista.addEventListener("click", (e) => {
  const { acao, id } = e.target.dataset;
  if (acao === "alternar") alternar(Number(id));
  if (acao === "remover") remover(Number(id));
});

filtros.addEventListener("click", (e) => {
  const novo = e.target.dataset.filtro;
  if (!novo) return;
  filtro = novo;
  render();
});

limpar.addEventListener("click", limparFeitas);

render();
