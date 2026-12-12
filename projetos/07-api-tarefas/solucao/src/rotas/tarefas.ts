import { Router } from "express";
import { db } from "../db.ts";
import { ErroHttp } from "../erros.ts";
import { autenticar } from "../middlewares/autenticar.ts";
import { atualizarTarefaSchema, filtroSchema, idSchema, novaTarefaSchema } from "../schemas.ts";

export const rotasTarefas = Router();

rotasTarefas.use(autenticar); // todas as rotas abaixo exigem login

// busca a tarefa garantindo que ela pertence ao usuário logado
async function buscarDoUsuario(id: number, usuarioId: number) {
  const tarefa = await db.tarefa.findFirst({ where: { id, usuarioId } });
  if (!tarefa) throw new ErroHttp(404, "Tarefa não encontrada");
  return tarefa;
}

// GET /tarefas?status=pendentes
rotasTarefas.get("/", async (req, res) => {
  const { status } = filtroSchema.parse(req.query);
  const tarefas = await db.tarefa.findMany({
    where: {
      usuarioId: res.locals.usuarioId,
      ...(status === "pendentes" && { feita: false }),
      ...(status === "feitas" && { feita: true }),
    },
    orderBy: { criadaEm: "asc" },
  });
  res.json(tarefas);
});

// POST /tarefas
rotasTarefas.post("/", async (req, res) => {
  const { texto } = novaTarefaSchema.parse(req.body);
  const tarefa = await db.tarefa.create({ data: { texto, usuarioId: res.locals.usuarioId } });
  res.status(201).json(tarefa);
});

// PATCH /tarefas/:id
rotasTarefas.patch("/:id", async (req, res) => {
  const { id } = idSchema.parse(req.params);
  const dados = atualizarTarefaSchema.parse(req.body);
  await buscarDoUsuario(id, res.locals.usuarioId);
  const tarefa = await db.tarefa.update({ where: { id }, data: dados });
  res.json(tarefa);
});

// DELETE /tarefas/:id
rotasTarefas.delete("/:id", async (req, res) => {
  const { id } = idSchema.parse(req.params);
  await buscarDoUsuario(id, res.locals.usuarioId);
  await db.tarefa.delete({ where: { id } });
  res.status(204).end();
});

// DELETE /tarefas?status=feitas  → limpar feitas
rotasTarefas.delete("/", async (req, res) => {
  const { status } = filtroSchema.parse(req.query);
  if (status !== "feitas") throw new ErroHttp(400, "Use ?status=feitas para limpar as concluídas");
  const { count } = await db.tarefa.deleteMany({ where: { usuarioId: res.locals.usuarioId, feita: true } });
  res.json({ removidas: count });
});
