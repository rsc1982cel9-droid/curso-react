import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useForm, type FieldValues, type Path, type UseFormSetError } from "react-hook-form";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { z } from "zod";
import { authApi } from "../api/auth";
import { ErroApi } from "../api/cliente";
import type { RespostaAuth } from "../api/tipos";
import { Campo } from "../components/Campo";
import { useAuth } from "../contexts/AuthContext";

const loginSchema = z.object({
  email: z.email("E-mail inválido"),
  senha: z.string().min(1, "Informe a senha"),
});

const cadastroSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome"),
  email: z.email("E-mail inválido"),
  senha: z.string().min(6, "Mínimo de 6 caracteres"),
});

type Login = z.infer<typeof loginSchema>;
type Cadastro = z.infer<typeof cadastroSchema>;

// Lógica comum aos dois formulários: chama a API, entra e volta para onde o usuário queria ir
function useEnviar<T extends FieldValues>(chamada: (dados: T) => Promise<RespostaAuth>, setError: UseFormSetError<T>) {
  const { entrar } = useAuth();
  const navigate = useNavigate();
  const destino = (useLocation().state as { de?: string } | null)?.de ?? "/";

  return useMutation({
    mutationFn: chamada,
    onSuccess: (resposta) => {
      entrar(resposta);
      navigate(destino, { replace: true });
    },
    onError: (erro) => {
      // erros de campo vindos da API aparecem embaixo do campo certo
      if (erro instanceof ErroApi) erro.detalhes.forEach((d) => setError(d.campo as Path<T>, { message: d.mensagem }));
    },
  });
}

function Moldura({ titulo, erro, rodape, children, onSubmit }: { titulo: string; erro?: string; rodape: ReactNode; children: ReactNode; onSubmit: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        noValidate
        className="w-full max-w-sm space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
      >
        <h1 className="text-2xl font-extrabold">{titulo}</h1>
        {children}
        {erro && (
          <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-300">
            {erro}
          </p>
        )}
        <p className="text-center text-sm text-slate-400">{rodape}</p>
      </form>
    </div>
  );
}

const estiloBotao = "w-full rounded-lg bg-violet-500 py-2.5 font-semibold hover:bg-violet-400 disabled:opacity-60";
const erroGeral = (erro: Error | null) => (erro && !(erro instanceof ErroApi && erro.detalhes.length) ? erro.message : undefined);

function FormLogin() {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<Login>({ resolver: zodResolver(loginSchema) });
  const mutacao = useEnviar(authApi.login, setError);

  return (
    <Moldura
      titulo="Entrar"
      erro={erroGeral(mutacao.error)}
      onSubmit={handleSubmit((d) => mutacao.mutate(d))}
      rodape={<>Não tem conta? <Link to="/cadastro" className="text-violet-400 hover:underline">Criar conta</Link></>}
    >
      <Campo id="email" type="email" rotulo="E-mail" erro={errors.email?.message} {...register("email")} />
      <Campo id="senha" type="password" rotulo="Senha" erro={errors.senha?.message} {...register("senha")} />
      <button disabled={mutacao.isPending} className={estiloBotao}>{mutacao.isPending ? "Entrando..." : "Entrar"}</button>
    </Moldura>
  );
}

function FormCadastro() {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<Cadastro>({ resolver: zodResolver(cadastroSchema) });
  const mutacao = useEnviar(authApi.cadastro, setError);

  return (
    <Moldura
      titulo="Criar conta"
      erro={erroGeral(mutacao.error)}
      onSubmit={handleSubmit((d) => mutacao.mutate(d))}
      rodape={<>Já tem conta? <Link to="/login" className="text-violet-400 hover:underline">Entrar</Link></>}
    >
      <Campo id="nome" rotulo="Nome" erro={errors.nome?.message} {...register("nome")} />
      <Campo id="email" type="email" rotulo="E-mail" erro={errors.email?.message} {...register("email")} />
      <Campo id="senha" type="password" rotulo="Senha" erro={errors.senha?.message} {...register("senha")} />
      <button disabled={mutacao.isPending} className={estiloBotao}>{mutacao.isPending ? "Criando..." : "Criar conta"}</button>
    </Moldura>
  );
}

export default function Entrar({ modo }: { modo: "login" | "cadastro" }) {
  const { usuario } = useAuth();
  if (usuario) return <Navigate to="/" replace />;
  return modo === "login" ? <FormLogin /> : <FormCadastro />;
}
