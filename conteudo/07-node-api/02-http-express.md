# HTTP, REST e seu primeiro servidor Express

## Como o front conversa com o back

```txt
React (navegador)                         API (Node)
      │  GET /tarefas                         │
      │ ─────────────────────────────────────▶│  busca no banco
      │                200 OK [ {...}, ... ]  │
      │ ◀─────────────────────────────────────│
```

Uma requisição tem **método**, **rota**, **cabeçalhos** e às vezes um **corpo** (JSON). A resposta tem **status** e corpo.

## REST: convenção de rotas

| Ação | Método | Rota | Status de sucesso |
|---|---|---|---|
| Listar | `GET` | `/tarefas` | 200 |
| Ver uma | `GET` | `/tarefas/7` | 200 |
| Criar | `POST` | `/tarefas` | 201 |
| Atualizar | `PATCH` | `/tarefas/7` | 200 |
| Excluir | `DELETE` | `/tarefas/7` | 204 (sem corpo) |

Status de erro que você vai usar: **400** dados inválidos, **401** não logado, **403** sem permissão, **404** não existe, **409** conflito (ex.: e-mail já usado), **500** erro no servidor.

## Express

O framework web mais usado do Node.

```powershell
mkdir minha-api
cd minha-api
npm init -y
npm install express
npm install -D typescript tsx @types/node @types/express
```

Adicione `"type": "module"` no `package.json`.

```ts src/server.ts
import express from "express";

const app = express();
app.use(express.json()); // lê o corpo JSON das requisições → req.body

type Tarefa = { id: number; texto: string; feita: boolean };
let tarefas: Tarefa[] = [{ id: 1, texto: "Aprender Express", feita: false }];

app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

app.get("/tarefas/:id", (req, res) => {
  const tarefa = tarefas.find((t) => t.id === Number(req.params.id));
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa não encontrada" });
    return;
  }
  res.json(tarefa);
});

app.post("/tarefas", (req, res) => {
  const nova: Tarefa = { id: Date.now(), texto: req.body.texto, feita: false };
  tarefas = [...tarefas, nova];
  res.status(201).json(nova);
});

app.listen(3333, () => console.log("🚀 http://localhost:3333"));
```

```powershell
npx tsx watch src/server.ts
```

Abra `http://localhost:3333/tarefas` no navegador: você verá o JSON.

## Testando POST, PATCH e DELETE

O navegador só faz `GET` pela barra de endereço. Para o resto, use a extensão **REST Client** do VS Code e um arquivo `.http`:

```txt requisicoes.http
### Listar
GET http://localhost:3333/tarefas

### Criar
POST http://localhost:3333/tarefas
Content-Type: application/json

{ "texto": "Testar a API" }
```

Clique em **Send Request** acima de cada bloco.

> 💡 `req.params` = partes da rota (`/tarefas/:id`). `req.query` = depois do `?` (`/tarefas?status=feitas`). `req.body` = o JSON enviado.

:::exercicio Complete o CRUD
Adicione ao servidor as rotas `PATCH /tarefas/:id` (atualiza `texto` e/ou `feita`) e `DELETE /tarefas/:id`, respondendo 404 quando a tarefa não existir.
:::solucao
```ts
app.patch("/tarefas/:id", (req, res) => {
  const id = Number(req.params.id);
  const existe = tarefas.some((t) => t.id === id);
  if (!existe) {
    res.status(404).json({ erro: "Tarefa não encontrada" });
    return;
  }
  tarefas = tarefas.map((t) => (t.id === id ? { ...t, ...req.body, id } : t));
  res.json(tarefas.find((t) => t.id === id));
});

app.delete("/tarefas/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!tarefas.some((t) => t.id === id)) {
    res.status(404).json({ erro: "Tarefa não encontrada" });
    return;
  }
  tarefas = tarefas.filter((t) => t.id !== id);
  res.status(204).end();
});
```
Repare no `{ ...t, ...req.body, id }`: aceitamos qualquer coisa do corpo! Na próxima aula, o **Zod** resolve isso.
:::fim
