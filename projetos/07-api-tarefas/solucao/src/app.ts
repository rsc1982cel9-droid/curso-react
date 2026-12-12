import cors from "cors";
import express from "express";
import { env } from "./env.ts";
import { tratarErros } from "./middlewares/erros.ts";
import { rotasAuth } from "./rotas/auth.ts";
import { rotasTarefas } from "./rotas/tarefas.ts";

export const app = express();

app.use(cors({ origin: env.ORIGEM_FRONT })); // só o nosso front pode chamar a API pelo navegador
app.use(express.json()); // transforma o corpo JSON em req.body

app.get("/", (_req, res) => {
  res.json({ nome: "API de tarefas", status: "ok" });
});

app.use("/auth", rotasAuth);
app.use("/tarefas", rotasTarefas);

app.use((_req, res) => {
  res.status(404).json({ erro: "Rota não encontrada" });
});

app.use(tratarErros); // sempre por último
