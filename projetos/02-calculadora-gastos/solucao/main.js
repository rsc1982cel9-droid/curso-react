import { gastos } from "./dados.js";
import {
  formatarMoeda,
  totalGasto,
  porCategoria,
  maiorGasto,
  totalPorCategoria,
  gastosDoMes,
  mediaDiaria,
} from "./gastos.js";

console.log("\n💰 RELATÓRIO DE GASTOS — Dezembro\n");

console.log(`Total gasto: ${formatarMoeda(totalGasto(gastos))}`);

const maior = maiorGasto(gastos);
console.log(`Maior gasto: ${maior.descricao} (${formatarMoeda(maior.valor)})`);

console.log("\nPor categoria:");
console.table(totalPorCategoria(gastos).map(({ categoria, total }) => ({ categoria, total: formatarMoeda(total) })));

console.log("Gastos com lazer:");
porCategoria(gastos, "lazer").forEach((g) => console.log(`- ${g.descricao}: ${formatarMoeda(g.valor)}`));

const dezembro = gastosDoMes(gastos, 12);
console.log(`\nMédia por dia com gastos em dezembro: ${formatarMoeda(mediaDiaria(dezembro))}`);
