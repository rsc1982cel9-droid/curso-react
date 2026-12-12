# Validação, middlewares e erros

> ⚠️ **Regra nº 1 do back-end: nunca confie no que chega.** Qualquer pessoa pode mandar qualquer JSON para sua API, não só o seu front-end.

## Validando com Zod (o mesmo do módulo 06!)

```ts src/schemas.ts
import { z } from "zod";

export const novaTarefaSchema = z.object({
  texto: z.string().trim().min(1, "A tarefa não pode ser vazia").max(200),
});

export const atualizarTarefaSchema = z.object({
  texto: z.string().trim().min(1).max(200).optional(),
  feita: z.boolean().optional(),
});

export const idSchema = z.object({ id: z.coerce.number().int().positive() });
```

```ts
app.post("/tarefas", (req, res) => {
  const { texto } = novaTarefaSchema.parse(req.body); // lança ZodError se inválido
  // daqui pra baixo, "texto" é garantidamente uma string válida
});
```

## Middlewares: funções no meio do caminho

Toda requisição passa por uma fila de funções antes de chegar à rota. Cada uma pode responder ou chamar `next()`:

```txt
requisição → cors → express.json → autenticar → rota → resposta
```

```ts
// um middleware simples de log
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
```

## Tratando erros em um lugar só

No **Express 5**, se uma rota `async` lançar um erro, ele vai direto para o middleware de erros (aquele com **4 parâmetros**). Assim as rotas ficam limpas:

```ts src/erros.ts
export class ErroHttp extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}
```

```ts src/middlewares/erros.ts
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
```

```ts src/app.ts
app.use("/tarefas", rotasTarefas);
app.use(tratarErros); // sempre por ÚLTIMO
```

Agora qualquer rota só precisa **lançar**:

```ts
if (!tarefa) throw new ErroHttp(404, "Tarefa não encontrada");
```

## Organizando rotas com Router

```ts src/rotas/tarefas.ts
import { Router } from "express";

export const rotasTarefas = Router();

rotasTarefas.get("/", async (req, res) => { /* GET /tarefas */ });
rotasTarefas.post("/", async (req, res) => { /* POST /tarefas */ });
rotasTarefas.patch("/:id", async (req, res) => { /* PATCH /tarefas/:id */ });
```

> 💡 Mande erros **claros e úteis** para o front: `{ campo: "email", mensagem: "E-mail inválido" }` permite mostrar a mensagem embaixo do campo certo.

:::exercicio Validar a query
Crie `filtroSchema` que aceita `status` = `"todas"`, `"pendentes"` ou `"feitas"` (padrão `"todas"`) e use em `GET /tarefas` para filtrar a lista.
:::solucao
```ts
export const filtroSchema = z.object({
  status: z.enum(["todas", "pendentes", "feitas"]).default("todas"),
});

rotasTarefas.get("/", (req, res) => {
  const { status } = filtroSchema.parse(req.query);
  const lista = tarefas.filter((t) => (status === "pendentes" ? !t.feita : status === "feitas" ? t.feita : true));
  res.json(lista);
});
```
:::fim
