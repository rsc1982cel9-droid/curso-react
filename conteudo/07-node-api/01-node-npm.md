# Node.js por dentro: módulos, npm e scripts

Você já roda scripts com `node`. Agora vamos usar o Node como **servidor**. Antes, as peças que todo projeto Node tem.

## Módulos nativos

O Node vem com módulos prontos — sem instalar nada. Importe com o prefixo `node:`:

```ts
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const caminho = join(import.meta.dirname, "dados.json");
const texto = await readFile(caminho, "utf8");
const dados = JSON.parse(texto);

dados.acessos++;
await writeFile(caminho, JSON.stringify(dados, null, 2));
```

| Módulo | Para quê |
|---|---|
| `node:fs/promises` | Ler e escrever arquivos |
| `node:path` | Montar caminhos sem se preocupar com `/` ou `\` |
| `node:http` | Servidor HTTP "cru" (o Express usa por baixo) |
| `node:crypto` | Gerar ids (`randomUUID()`), hashes |

## package.json: a identidade do projeto

```json package.json
{
  "name": "minha-api",
  "type": "module",
  "scripts": {
    "dev": "tsx watch --env-file=.env src/server.ts",
    "start": "tsx --env-file=.env src/server.ts"
  },
  "dependencies": { "express": "^5.0.0" },
  "devDependencies": { "typescript": "^5.9.0", "tsx": "^4.0.0" }
}
```

- `dependencies`: o app precisa para **rodar**.
- `devDependencies`: só para **desenvolver** (`npm install -D pacote`).
- `scripts`: atalhos — `npm run dev`.
- `^5.0.0`: aceita atualizações que não quebram (5.x).

> ⚠️ A pasta `node_modules` nunca vai para o Git (está no `.gitignore`). Quem clonar roda `npm install` e o `package-lock.json` garante as mesmas versões.

## Variáveis de ambiente

Configurações que mudam entre seu PC e o servidor (porta, senhas, endereço do banco) **não ficam no código**. Ficam no arquivo `.env`:

```txt .env
PORT=3333
JWT_SECRET="um-segredo-bem-grande"
```

O Node lê esse arquivo nativamente com `--env-file=.env`, e você acessa com `process.env`:

```ts
const porta = Number(process.env.PORT) || 3333;
```

> ⚠️ O `.env` **nunca** vai para o Git. Versione um `.env.example` com valores de exemplo, para quem clonar saber o que preencher.

## TypeScript no Node com tsx

```powershell
npm install -D typescript tsx @types/node
npx tsx watch src/server.ts   # roda e reinicia a cada alteração
```

:::exercicio Contador de visitas em arquivo
Crie `contador.ts` que lê `visitas.json` (`{ "total": 0 }`), soma 1, salva de volta e mostra `"Visita número X"`. Rode várias vezes com `npx tsx contador.ts`.
:::solucao
```ts contador.ts
import { readFile, writeFile } from "node:fs/promises";

const arquivo = "visitas.json";
let dados = { total: 0 };

try {
  dados = JSON.parse(await readFile(arquivo, "utf8"));
} catch {
  // arquivo ainda não existe: começa do zero
}

dados.total++;
await writeFile(arquivo, JSON.stringify(dados));
console.log(`Visita número ${dados.total}`);
```
:::fim
