import bcrypt from "bcryptjs";
import { Router } from "express";
import jwt from "jsonwebtoken";
import { db } from "../db.ts";
import { env } from "../env.ts";
import { ErroHttp } from "../erros.ts";
import { autenticar } from "../middlewares/autenticar.ts";
import { cadastroSchema, loginSchema } from "../schemas.ts";

export const rotasAuth = Router();

const gerarToken = (usuarioId: number) => jwt.sign({}, env.JWT_SECRET, { subject: String(usuarioId), expiresIn: "7d" });

const publico = (u: { id: number; nome: string; email: string }) => ({ id: u.id, nome: u.nome, email: u.email });

// POST /auth/cadastro
rotasAuth.post("/cadastro", async (req, res) => {
  const dados = cadastroSchema.parse(req.body);

  const existe = await db.usuario.findUnique({ where: { email: dados.email } });
  if (existe) throw new ErroHttp(409, "Este e-mail já está cadastrado");

  const usuario = await db.usuario.create({
    data: { ...dados, senha: await bcrypt.hash(dados.senha, 10) },
  });

  res.status(201).json({ usuario: publico(usuario), token: gerarToken(usuario.id) });
});

// POST /auth/login
rotasAuth.post("/login", async (req, res) => {
  const { email, senha } = loginSchema.parse(req.body);

  const usuario = await db.usuario.findUnique({ where: { email } });
  // mesma mensagem para e-mail ou senha errados: não revela quais e-mails existem
  if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
    throw new ErroHttp(401, "E-mail ou senha incorretos");
  }

  res.json({ usuario: publico(usuario), token: gerarToken(usuario.id) });
});

// GET /auth/eu  (precisa de token)
rotasAuth.get("/eu", autenticar, async (_req, res) => {
  const usuario = await db.usuario.findUnique({ where: { id: res.locals.usuarioId } });
  if (!usuario) throw new ErroHttp(404, "Usuário não encontrado");
  res.json({ usuario: publico(usuario) });
});
