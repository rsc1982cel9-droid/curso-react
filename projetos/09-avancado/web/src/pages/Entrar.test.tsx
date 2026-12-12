import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { authApi } from "../api/auth";
import { ErroApi } from "../api/cliente";
import { AuthProvider } from "../contexts/AuthContext";
import Entrar from "./Entrar";

// a API é simulada: o teste não depende do servidor estar rodando
vi.mock("../api/auth", () => ({
  authApi: { login: vi.fn(), cadastro: vi.fn(), eu: vi.fn() },
}));

function renderizar() {
  const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MemoryRouter initialEntries={["/login"]}>
          <Routes>
            <Route path="/login" element={<Entrar modo="login" />} />
            <Route path="/" element={<p>Página de tarefas</p>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    </QueryClientProvider>,
  );
  return userEvent.setup();
}

describe("tela de login", () => {
  beforeEach(() => vi.clearAllMocks());

  it("valida os campos antes de chamar a API", async () => {
    const usuario = renderizar();
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByText("E-mail inválido")).toBeInTheDocument();
    expect(screen.getByText("Informe a senha")).toBeInTheDocument();
    expect(authApi.login).not.toHaveBeenCalled();
  });

  it("mostra o erro devolvido pela API", async () => {
    vi.mocked(authApi.login).mockRejectedValue(new ErroApi(401, "E-mail ou senha incorretos"));
    const usuario = renderizar();

    await usuario.type(screen.getByLabelText("E-mail"), "ana@teste.com");
    await usuario.type(screen.getByLabelText("Senha"), "errada");
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("E-mail ou senha incorretos");
  });

  it("entra e vai para a página de tarefas", async () => {
    vi.mocked(authApi.login).mockResolvedValue({ usuario: { id: 1, nome: "Ana", email: "ana@teste.com" }, token: "abc" });
    const usuario = renderizar();

    await usuario.type(screen.getByLabelText("E-mail"), "ana@teste.com");
    await usuario.type(screen.getByLabelText("Senha"), "123456");
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByText("Página de tarefas")).toBeInTheDocument();
    expect(localStorage.getItem("tarefas-token")).toBe("abc");
  });
});
