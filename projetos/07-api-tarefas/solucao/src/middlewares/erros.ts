import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { ErroHttp } from "../erros.ts";

export const tratarErros: ErrorRequestHandler = (erro, _req, res, _next) => {
  if (erro instanceof ZodError) {
    res.status(400).json({
      erro: "Dados inválidos",
      detalhes: erro.issues.map((i) => ({ campo: i.path.join("."), mensagem: i.message })),
    });
    return;
  }
  if (erro instanceof ErroHttp) {
    res.status(erro.status).json({ erro: erro.message });
    return;
  }
  console.error(erro);
  res.status(500).json({ erro: "Erro interno do servidor" });
};
