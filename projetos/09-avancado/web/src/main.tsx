import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./index.css";
import { ErroInesperado } from "./components/ErroInesperado";
import { RotaProtegida } from "./components/RotaProtegida";
import { AuthProvider } from "./contexts/AuthContext";

// code splitting: cada página vira um arquivo JS separado, baixado só quando necessário
const Entrar = lazy(() => import("./pages/Entrar"));
const Tarefas = lazy(() => import("./pages/Tarefas"));

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={ErroInesperado}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <BrowserRouter>
            <Suspense fallback={<p className="p-8 text-center text-slate-400">Carregando...</p>}>
              <Routes>
                <Route path="/login" element={<Entrar modo="login" />} />
                <Route path="/cadastro" element={<Entrar modo="cadastro" />} />
                <Route element={<RotaProtegida />}>
                  <Route index element={<Tarefas />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>,
);
