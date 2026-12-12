import { z } from "zod";

export const cadastroSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome"),
  email: z.email("E-mail inválido").toLowerCase(),
  senha: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres"),
});

export const loginSchema = z.object({
  email: z.email("E-mail inválido").toLowerCase(),
  senha: z.string().min(1, "Informe a senha"),
});

export const novaTarefaSchema = z.object({
  texto: z.string().trim().min(1, "A tarefa não pode ser vazia").max(200),
});

export const atualizarTarefaSchema = z
  .object({
    texto: z.string().trim().min(1).max(200).optional(),
    feita: z.boolean().optional(),
  })
  .refine((d) => d.texto !== undefined || d.feita !== undefined, "Envie texto e/ou feita");

export const idSchema = z.object({ id: z.coerce.number().int().positive() });

export const filtroSchema = z.object({
  status: z.enum(["todas", "pendentes", "feitas"]).default("todas"),
});
