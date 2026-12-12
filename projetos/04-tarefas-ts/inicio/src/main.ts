import "./style.css";
import { carregar, salvar } from "./armazenamento";
import { pegar } from "./dom";
import * as T from "./tarefas";
import type { Filtro, Tarefa } from "./tipos";

const CHAVE = "tarefas-ts";
// Depois do TODO 9, troque "as Tarefa[]" por carregar<Tarefa[]>(CHAVE, [])
let tarefas = carregar(CHAVE, []) as Tarefa[];
let filtro: Filtro = "todas";

const form = pegar<HTMLFormElement>("#form");
const campo = pegar<HTMLInputElement>("#campo");
const lista = pegar<HTMLUListElement>("#lista");
const vazio = pegar<HTMLParagraphElement>("#vazio");
const contador = pegar<HTMLSpanElement>("#contador");
const filtros = pegar<HTMLDivElement>("#filtros");
const limpar = pegar<HTMLButtonElement>("#limpar");

function mudar(novas: Tarefa[]): void {
  tarefas = novas;
  salvar(CHAVE, tarefas);
  render();
}

function criarItem(t: Tarefa): HTMLLIElement {
  const li = document.createElement("li");
  li.className = "tarefa";
  // TODO 11: monte o item como no projeto 03 (checkbox, span com o texto, botão remover)
  //          lembre: dataset só aceita string → String(t.id)
  li.textContent = JSON.stringify(t);
  return li;
}

function render(): void {
  const visiveis = T.filtrar(tarefas, filtro);
  lista.replaceChildren(...visiveis.map(criarItem));
  vazio.hidden = visiveis.length > 0;
  const pendentes = T.contarPendentes(tarefas);
  contador.textContent = `${pendentes} ${pendentes === 1 ? "pendente" : "pendentes"}`;
  filtros.querySelectorAll<HTMLButtonElement>("button").forEach((b) => b.classList.toggle("ativo", b.dataset.filtro === filtro));
}

form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();
  if (!campo.value.trim()) return;
  mudar(T.adicionar(tarefas, campo.value));
  campo.value = "";
});

lista.addEventListener("click", (e) => {
  const alvo = e.target as HTMLElement;
  const id = Number(alvo.dataset.id);
  if (alvo.dataset.acao === "alternar") mudar(T.alternar(tarefas, id));
  if (alvo.dataset.acao === "remover") mudar(T.remover(tarefas, id));
});

filtros.addEventListener("click", (e) => {
  const valor = (e.target as HTMLElement).dataset.filtro;
  if (!valor) return;
  // Depois do TODO 2, o TS vai reclamar aqui: string não é Filtro.
  // Resolva criando uma função ehFiltro(valor): valor is Filtro (veja a aula de narrowing).
  filtro = valor;
  render();
});

limpar.addEventListener("click", () => mudar(T.limparFeitas(tarefas)));

render();
