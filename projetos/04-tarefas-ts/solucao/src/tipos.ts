export type Tarefa = {
  id: number;
  texto: string;
  feita: boolean;
};

export const FILTROS = ["todas", "pendentes", "feitas"] as const;
export type Filtro = (typeof FILTROS)[number];

export function ehFiltro(valor: unknown): valor is Filtro {
  return typeof valor === "string" && (FILTROS as readonly string[]).includes(valor);
}
