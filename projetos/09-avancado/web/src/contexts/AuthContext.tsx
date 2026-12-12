import { useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { authApi } from "../api/auth";
import { definirAoNaoAutorizado, token } from "../api/cliente";
import type { RespostaAuth, Usuario } from "../api/tipos";

type AuthContexto = {
  usuario: Usuario | null;
  carregando: boolean; // conferindo o token salvo ao abrir o app
  entrar: (resposta: RespostaAuth) => void;
  sair: () => void;
};

const AuthContext = createContext<AuthContexto | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(() => !!token.ler());
  const queryClient = useQueryClient();

  function sair() {
    token.apagar();
    setUsuario(null);
    queryClient.clear(); // apaga o cache: o próximo usuário não vê dados do anterior
  }

  function entrar({ usuario, token: t }: RespostaAuth) {
    token.salvar(t);
    setUsuario(usuario);
  }

  // ao abrir o app: se há token salvo, pergunta à API quem é o usuário
  useEffect(() => {
    definirAoNaoAutorizado(sair);
    if (!token.ler()) return;
    authApi
      .eu()
      .then(({ usuario }) => setUsuario(usuario))
      .catch(() => token.apagar())
      .finally(() => setCarregando(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <AuthContext.Provider value={{ usuario, carregando, entrar, sair }}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return ctx;
}
