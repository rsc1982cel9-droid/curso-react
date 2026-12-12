export const CATEGORIAS = ["Salário", "Moradia", "Alimentação", "Transporte", "Lazer", "Saúde", "Outros"] as const;

export type Tipo = "entrada" | "saida";

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatarReais(centavos: number) {
  return reais.format(centavos / 100);
}

/** "2026-12" → "dezembro de 2026" */
export function nomeDoMes(mes: string) {
  const [ano, m] = mes.split("-").map(Number);
  return new Date(ano, m - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

/** "2026-12" + 1 → "2027-01" */
export function somarMes(mes: string, quantos: number) {
  const [ano, m] = mes.split("-").map(Number);
  const d = new Date(ano, m - 1 + quantos, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function mesValido(mes: unknown): mes is string {
  return typeof mes === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(mes);
}
