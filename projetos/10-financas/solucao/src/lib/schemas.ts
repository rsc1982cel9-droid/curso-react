import { z } from "zod";
import { CATEGORIAS } from "./formato";

export const transacaoSchema = z.object({
  descricao: z.string().trim().min(2, "Escreva pelo menos 2 letras").max(80, "No máximo 80 letras"),
  valor: z
    .string()
    .transform((v) => Number(v.replace(/\./g, "").replace(",", ".")))
    .pipe(z.number({ error: "Valor inválido" }).positive("O valor precisa ser maior que zero").max(1_000_000, "Valor alto demais"))
    .transform((reais) => Math.round(reais * 100)),
  tipo: z.enum(["entrada", "saida"], { error: "Escolha entrada ou saída" }),
  categoria: z.enum(CATEGORIAS, { error: "Escolha uma categoria" }),
  data: z.iso.date("Data inválida").transform((d) => new Date(`${d}T12:00:00Z`)),
});

export type Campos = keyof z.input<typeof transacaoSchema>;
