// Complete cada função. Teste uma por vez com: node main.js

// Formata um número como moeda brasileira: 1234.5 -> "R$ 1.234,50"
export const formatarMoeda = (valor) => {
  // TODO: use valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
};

// Soma o valor de todos os gastos
export const totalGasto = (lista) => {
  // TODO: use reduce
};

// Retorna só os gastos da categoria informada
export const porCategoria = (lista, categoria) => {
  // TODO: use filter
};

// Retorna o gasto de maior valor
export const maiorGasto = (lista) => {
  // TODO: use reduce (ou sort em uma cópia)
};

// Retorna [{ categoria: "moradia", total: 1380 }, ...] ordenado do maior para o menor
export const totalPorCategoria = (lista) => {
  // TODO: 1) pegue as categorias sem repetir: [...new Set(lista.map(g => g.categoria))]
  //       2) para cada categoria, some os valores (map + porCategoria + totalGasto)
  //       3) ordene pelo total
};
