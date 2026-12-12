"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { transacaoSchema, type Campos } from "@/lib/schemas";

export type EstadoForm = {
  ok: boolean;
  mensagem?: string;
  erros?: Partial<Record<Campos, string[]>>;
};

export async function criarTransacao(_anterior: EstadoForm, formData: FormData): Promise<EstadoForm> {
  const resultado = transacaoSchema.safeParse(Object.fromEntries(formData));

  if (!resultado.success) {
    return { ok: false, erros: z.flattenError(resultado.error).fieldErrors };
  }

  await db.transacao.create({ data: resultado.data });

  revalidatePath("/");
  return { ok: true, mensagem: "Transação salva!" };
}

export async function excluirTransacao(id: number) {
  // Server Actions podem ser chamadas por qualquer um com um POST:
  // sempre valide o que chega.
  const valido = z.number().int().positive().safeParse(id);
  if (!valido.success) return;

  await db.transacao.deleteMany({ where: { id: valido.data } });
  revalidatePath("/");
}
