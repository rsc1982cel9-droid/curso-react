# Formulários de verdade: React Hook Form + Zod

Com `useState` você precisa de um estado por campo, validação manual e mensagens de erro na mão. Em formulários grandes, isso vira bagunça. A dupla do mercado:

- **Zod**: descreve as regras dos dados (e gera o tipo TypeScript de graça).
- **React Hook Form**: cuida dos campos, do envio e dos erros, com ótimo desempenho.

```powershell
npm install react-hook-form zod @hookform/resolvers
```

## 1. O esquema com Zod

```ts
import { z } from "zod";

export const cadastroSchema = z
  .object({
    nome: z.string().min(2, "Informe seu nome"),
    email: z.email("E-mail inválido"),
    idade: z.coerce.number().int().min(16, "Precisa ter 16 anos ou mais"),
    senha: z.string().min(6, "Mínimo de 6 caracteres"),
    confirmar: z.string(),
  })
  .refine((d) => d.senha === d.confirmar, { message: "As senhas não conferem", path: ["confirmar"] });

export type Cadastro = z.infer<typeof cadastroSchema>; // o tipo sai do esquema!
```

## 2. O formulário

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export function FormCadastro() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(cadastroSchema) });

  async function enviar(dados: Cadastro) {
    await new Promise((r) => setTimeout(r, 1000)); // simula a API
    alert(`Bem-vindo(a), ${dados.nome}!`);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate>
      <label htmlFor="nome">Nome</label>
      <input id="nome" {...register("nome")} />
      {errors.nome && <p className="erro">{errors.nome.message}</p>}

      <label htmlFor="email">E-mail</label>
      <input id="email" type="email" {...register("email")} />
      {errors.email && <p className="erro">{errors.email.message}</p>}

      <label htmlFor="idade">Idade</label>
      <input id="idade" type="number" {...register("idade")} />
      {errors.idade && <p className="erro">{errors.idade.message}</p>}

      <label htmlFor="senha">Senha</label>
      <input id="senha" type="password" {...register("senha")} />
      {errors.senha && <p className="erro">{errors.senha.message}</p>}

      <label htmlFor="confirmar">Confirmar senha</label>
      <input id="confirmar" type="password" {...register("confirmar")} />
      {errors.confirmar && <p className="erro">{errors.confirmar.message}</p>}

      <button disabled={isSubmitting}>{isSubmitting ? "Enviando..." : "Criar conta"}</button>
    </form>
  );
}
```

- `{...register("nome")}` conecta o input (value, onChange, ref, name) de uma vez.
- `handleSubmit(enviar)` só chama `enviar` se tudo for válido — e com os dados já tipados.
- `isSubmitting` fica `true` enquanto a função `async` roda: perfeito para desabilitar o botão.

> 💡 O mesmo esquema Zod vai ser usado **no back-end** (módulo 07) para validar o que chega na API. Uma regra, dois lugares, zero divergência.

## Zod sozinho também é útil

Validar dados de uma API externa antes de confiar neles:

```ts
const SerieSchema = z.object({ id: z.number(), name: z.string(), rating: z.object({ average: z.number().nullable() }) });

const resultado = SerieSchema.safeParse(await resp.json());
if (!resultado.success) console.error(resultado.error.issues);
else usar(resultado.data); // tipado!
```

:::exercicio Formulário de contato
Crie o esquema e o formulário de contato do seu portfólio: `nome` (mín. 2), `email` válido, `assunto` (um de "trabalho", "duvida" ou "outro" — use `z.enum`) e `mensagem` (10 a 500 caracteres).
:::solucao
```ts
const contatoSchema = z.object({
  nome: z.string().min(2, "Informe seu nome"),
  email: z.email("E-mail inválido"),
  assunto: z.enum(["trabalho", "duvida", "outro"]),
  mensagem: z.string().min(10, "Escreva pelo menos 10 caracteres").max(500, "Máximo de 500 caracteres"),
});
```
```tsx
<select {...register("assunto")}>
  <option value="trabalho">Proposta de trabalho</option>
  <option value="duvida">Dúvida</option>
  <option value="outro">Outro</option>
</select>
<textarea {...register("mensagem")} />
{errors.mensagem && <p>{errors.mensagem.message}</p>}
```
:::fim
