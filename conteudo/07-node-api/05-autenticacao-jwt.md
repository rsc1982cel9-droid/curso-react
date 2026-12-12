# Autenticação: senhas com bcrypt e login com JWT

## 1. Nunca guarde a senha, guarde o hash

Um **hash** é uma "impressão digital" irreversível. Se o banco vazar, as senhas continuam protegidas.

```ts
import bcrypt from "bcryptjs";

const hash = await bcrypt.hash("123456", 10);       // "$2b$10$Kx9..." (salva isso)
const confere = await bcrypt.compare("123456", hash); // true
```

## 2. JWT: o "crachá" do usuário

Depois do login, a API entrega um **token** assinado com um segredo que só o servidor conhece. O front envia esse token em toda requisição; o servidor confere a assinatura e sabe quem é — sem consultar sessão.

```txt
POST /auth/login  { email, senha }  ──▶  confere  ──▶  { token: "eyJhbGci..." }

GET /tarefas
Authorization: Bearer eyJhbGci...    ──▶  verifica o token  ──▶  tarefas DESTE usuário
```

```ts
import jwt from "jsonwebtoken";

const token = jwt.sign({}, process.env.JWT_SECRET!, { subject: String(usuario.id), expiresIn: "7d" });

const { sub } = jwt.verify(token, process.env.JWT_SECRET!) as { sub: string }; // lança erro se inválido/expirado
```

> ⚠️ O conteúdo do JWT é apenas codificado, **não criptografado** — qualquer um lê. Nunca coloque senha ou dados sensíveis dentro dele.

## 3. Cadastro e login

```ts src/rotas/auth.ts
rotasAuth.post("/cadastro", async (req, res) => {
  const dados = cadastroSchema.parse(req.body);

  const existe = await db.usuario.findUnique({ where: { email: dados.email } });
  if (existe) throw new ErroHttp(409, "Este e-mail já está cadastrado");

  const usuario = await db.usuario.create({
    data: { ...dados, senha: await bcrypt.hash(dados.senha, 10) },
  });

  res.status(201).json({ usuario: publico(usuario), token: gerarToken(usuario.id) });
});

rotasAuth.post("/login", async (req, res) => {
  const { email, senha } = loginSchema.parse(req.body);
  const usuario = await db.usuario.findUnique({ where: { email } });

  // mesma mensagem para e-mail OU senha errados: não revela quais e-mails existem
  if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
    throw new ErroHttp(401, "E-mail ou senha incorretos");
  }
  res.json({ usuario: publico(usuario), token: gerarToken(usuario.id) });
});
```

`publico(usuario)` devolve só `id`, `nome` e `email` — **nunca** mande o hash da senha na resposta.

## 4. Middleware que protege rotas

```ts src/middlewares/autenticar.ts
export const autenticar: RequestHandler = (req, res, next) => {
  const [tipo, token] = req.headers.authorization?.split(" ") ?? [];
  if (tipo !== "Bearer" || !token) throw new ErroHttp(401, "Token não enviado");

  try {
    const { sub } = jwt.verify(token, env.JWT_SECRET) as { sub: string };
    res.locals.usuarioId = Number(sub);
    next();
  } catch {
    throw new ErroHttp(401, "Token inválido ou expirado");
  }
};
```

```ts
rotasTarefas.use(autenticar); // tudo abaixo exige login

rotasTarefas.get("/", async (req, res) => {
  const tarefas = await db.tarefa.findMany({ where: { usuarioId: res.locals.usuarioId } });
  res.json(tarefas);
});
```

> ⚠️ Em **toda** consulta, filtre pelo `usuarioId` do token. Senão, um usuário poderia ver ou apagar a tarefa de outro só trocando o id na URL.

:::exercicio Trocar senha
Crie `PATCH /auth/senha` (protegida) que recebe `{ senhaAtual, novaSenha }`, confere a senha atual com bcrypt e salva o hash da nova. Responda 401 se a atual estiver errada.
:::solucao
```ts
const trocarSenhaSchema = z.object({ senhaAtual: z.string(), novaSenha: z.string().min(6) });

rotasAuth.patch("/senha", autenticar, async (req, res) => {
  const { senhaAtual, novaSenha } = trocarSenhaSchema.parse(req.body);
  const usuario = await db.usuario.findUniqueOrThrow({ where: { id: res.locals.usuarioId } });

  if (!(await bcrypt.compare(senhaAtual, usuario.senha))) {
    throw new ErroHttp(401, "Senha atual incorreta");
  }
  await db.usuario.update({ where: { id: usuario.id }, data: { senha: await bcrypt.hash(novaSenha, 10) } });
  res.status(204).end();
});
```
:::fim
