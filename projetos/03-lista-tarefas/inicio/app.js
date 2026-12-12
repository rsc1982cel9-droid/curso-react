// ====== 1. ESTADO ======
const CHAVE = "lista-tarefas";
let tarefas = []; // TODO 1: carregue do localStorage com JSON.parse (use ?? [] como padrão)
let filtro = "todas";

// elementos da página
const form = document.querySelector("#form");
const campo = document.querySelector("#campo");
const lista = document.querySelector("#lista");
const vazio = document.querySelector("#vazio");
const contador = document.querySelector("#contador");
const filtros = document.querySelector("#filtros");
const limpar = document.querySelector("#limpar");

// ====== 2. AÇÕES ======
function adicionar(texto) {
  // TODO 2: crie { id: Date.now(), texto, feita: false } e adicione em tarefas (use spread)
  atualizar();
}

function alternar(id) {
  // TODO 3: use map para inverter "feita" da tarefa com esse id
  atualizar();
}

function remover(id) {
  // TODO 4: use filter para tirar a tarefa com esse id
  atualizar();
}

function limparFeitas() {
  // TODO 5: mantenha só as tarefas não feitas
  atualizar();
}

// ====== 3. ATUALIZAR ======
function atualizar() {
  // TODO 6: salve no localStorage com JSON.stringify
  render();
}

// ====== 4. RENDER ======
function tarefasVisiveis() {
  // TODO 7: retorne as tarefas de acordo com o filtro ("todas", "pendentes", "feitas")
  return tarefas;
}

function render() {
  lista.innerHTML = "";

  tarefasVisiveis().forEach((t) => {
    // TODO 8: crie um <li class="tarefa"> (adicione a classe "feita" se t.feita) contendo:
    //   <input type="checkbox" data-acao="alternar" data-id="..."> (checked = t.feita)
    //   <span> com o texto (use textContent!)
    //   <button class="remover" data-acao="remover" data-id="..." aria-label="Excluir">🗑️</button>
  });

  // TODO 9: mostre a mensagem "vazio" quando não houver tarefas visíveis (vazio.hidden = ...)
  // TODO 10: atualize o contador: "1 pendente" / "3 pendentes"
  // TODO 11: marque o botão de filtro ativo com a classe "ativo"
}

// ====== EVENTOS ======
form.addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO 12: pegue o texto (trim), ignore se vazio, chame adicionar e limpe o campo
});

lista.addEventListener("click", (e) => {
  const { acao, id } = e.target.dataset;
  // TODO 13: se acao === "alternar" chame alternar(Number(id)); se "remover", remover(Number(id))
});

filtros.addEventListener("click", (e) => {
  // TODO 14: se clicou em um botão com data-filtro, troque o filtro e chame render()
});

limpar.addEventListener("click", limparFeitas);

render();
