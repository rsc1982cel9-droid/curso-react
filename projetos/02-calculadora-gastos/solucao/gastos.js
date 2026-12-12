export const formatarMoeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const totalGasto = (lista) => lista.reduce((soma, g) => soma + g.valor, 0);

export const porCategoria = (lista, categoria) => lista.filter((g) => g.categoria === categoria);

export const maiorGasto = (lista) => lista.reduce((maior, g) => (g.valor > maior.valor ? g : maior));

export const totalPorCategoria = (lista) => {
  const categorias = [...new Set(lista.map((g) => g.categoria))];
  return categorias
    .map((categoria) => ({ categoria, total: totalGasto(porCategoria(lista, categoria)) }))
    .sort((a, b) => b.total - a.total);
};

// Extras do desafio
export const gastosDoMes = (lista, mes) => lista.filter((g) => Number(g.data.slice(5, 7)) === mes);

export const mediaDiaria = (lista) => {
  const dias = new Set(lista.map((g) => g.data)).size;
  return dias ? totalGasto(lista) / dias : 0;
};
