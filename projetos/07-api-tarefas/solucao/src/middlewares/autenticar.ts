import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../env.ts";
import { ErroHttp } from "../erros.ts";

type Payload = { sub: string };

// Lê "Authorization: Bearer <token>", valida e guarda o id do usuário em res.locals
export const autenticar: RequestHandler = (req, res, next) => {
  const [tipo, token] = req.headers.authorization?.split(" ") ?? [];
  if (tipo !== "Bearer" || !token) throw new ErroHttp(401, "Token não enviado");

  try {
    const { sub } = jwt.verify(token, env.JWT_SECRET) as Payload;
    res.locals.usuarioId = Number(sub);
    next();
  } catch {
    throw new ErroHttp(401, "Token inválido ou expirado");
  }
};
