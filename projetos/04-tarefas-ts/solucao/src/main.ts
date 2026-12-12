import "./style.css";
import { carregar, salvar } from "./armazenamento";
import { pegar } from "./dom";
import * as T from "./tarefas";
import { ehFiltro, type Filtro, type Tarefa } from "./tipos";

// ====== estado ======
const CHAVE = "tarefas-ts";
let tarefas = carregar<Tarefa[]>(CHAVE, []);
let filtro: Filtro = "todas";
let editando: number | null = null;

// ====== elementos ======
const form = pegar<HTMLFormElement>("#form");
const campo = pegar<HTMLInputElement>("#campo");
const lista = pegar<HTMLUListElement>("#lista");
const vazio = pegar<HTMLParagraphElement>("#vazio");
const contador = pegar<HTMLSpanElement>("#contador");
const filtros = pegar<HTMLDivElement>("#filtros");
const limpar = pegar<HTMLButtonElement>("#limpar");

// ====== atualizar = salvar + render ======
function mudar(novas: Tarefa[]): void {
  tarefas = novas;
  salvar(CHAVE, tarefas);
  render();
}

// ====== render ======
function criarItem(t: Tarefa): HTMLLIElement {
  const li = document.createElement("li");
  li.className = "tarefa";
  li.classList.toggle("feita", t.feita);

  const caixa = document.createElement("input");
  caixa.type = "checkbox";
  caixa.checked = t.feita;
  caixa.dataset.acao = "alternar";
  caixa.dataset.id = String(t.id);
  caixa.setAttribute("aria-label", `Concluir ${t.texto}`);

  let texto: HTMLElement;
  if (editando === t.id) {
    const input = document.createElement("input");
    input.type = "text";
    input.value = t.texto;
    input.dataset.id = String(t.id);
    input.className = "editar";
    texto = input;
  } else {
    texto = document.createElement("span");
    texto.textContent = t.texto;
    texto.dataset.acao = "editar";
    texto.dataset.id = String(t.id);
    texto.title = "Duplo clique para editar";
  }

  const botao = document.createElement("button");
  botao.className = "remover";
  botao.dataset.acao = "remover";
  botao.dataset.id = String(t.id);
  botao.setAttribute("aria-label", `Excluir ${t.texto}`);
  botao.textContent = "🗑️";

  li.append(caixa, texto, botao);
  return li;
}

function render(): void {
  const visiveis = T.filtrar(tarefas, filtro);
  lista.replaceChildren(...visiveis.map(criarItem));
  vazio.hidden = visiveis.length > 0;

  const pendentes = T.contarPendentes(tarefas);
  contador.textContent = `${pendentes} ${pendentes === 1 ? "pendente" : "pendentes"}`;

  filtros.querySelectorAll<HTMLButtonElement>("button").forEach((b) => b.classList.toggle("ativo", b.dataset.filtro === filtro));
  limpar.hidden = !tarefas.some((t) => t.feita);

  lista.querySelector<HTMLInputElement>(".editar")?.focus();
}

// ====== eventos ======
form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();
  if (!campo.value.trim()) return;
  mudar(T.adicionar(tarefas, campo.value));
  campo.value = "";
  campo.focus();
});

lista.addEventListener("click", (e) => {
  const alvo = e.target as HTMLElement;
  const id = Number(alvo.dataset.id);
  if (alvo.dataset.acao === "alternar") mudar(T.alternar(tarefas, id));
  if (alvo.dataset.acao === "remover") mudar(T.remover(tarefas, id));
});

lista.addEventListener("dblclick", (e) => {
  const alvo = e.target as HTMLElement;
  if (alvo.dataset.acao !== "editar") return;
  editando = Number(alvo.dataset.id);
  render();
});

function terminarEdicao(input: HTMLInputElement, salvarTexto: boolean): void {
  const id = Number(input.dataset.id);
  editando = null;
  const texto = input.value.trim();
  if (salvarTexto && texto) mudar(T.atualizar(tarefas, id, { texto }));
  else render();
}

lista.addEventListener("keydown", (e: KeyboardEvent) => {
  const alvo = e.target as HTMLElement;
  if (!(alvo instanceof HTMLInputElement) || !alvo.classList.contains("editar")) return;
  if (e.key === "Enter") terminarEdicao(alvo, true);
  if (e.key === "Escape") terminarEdicao(alvo, false);
});

lista.addEventListener("focusout", (e) => {
  const alvo = e.target;
  if (alvo instanceof HTMLInputElement && alvo.classList.contains("editar") && editando !== null) terminarEdicao(alvo, true);
});

filtros.addEventListener("click", (e) => {
  const valor = (e.target as HTMLElement).dataset.filtro;
  if (!ehFiltro(valor)) return;
  filtro = valor;
  render();
});

limpar.addEventListener("click", () => mudar(T.limparFeitas(tarefas)));

render();
