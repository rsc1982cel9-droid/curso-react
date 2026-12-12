import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./index.css";
import { RotaProtegida } from "./components/RotaProtegida";
import { AuthProvider } from "./contexts/AuthContext";
import { Entrar } from "./pages/Entrar";
import { Tarefas } from "./pages/Tarefas";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Entrar modo="login" />} />
            <Route path="/cadastro" element={<Entrar modo="cadastro" />} />
            <Route element={<RotaProtegida />}>
              <Route index element={<Tarefas />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
);
