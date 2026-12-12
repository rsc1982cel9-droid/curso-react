import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import { Layout } from "./components/Layout";
import { FavoritosProvider } from "./contexts/FavoritosContext";
import { Detalhes } from "./pages/Detalhes";
import { Favoritos } from "./pages/Favoritos";
import { Inicio } from "./pages/Inicio";
import { NaoEncontrada } from "./pages/NaoEncontrada";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FavoritosProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="serie/:id" element={<Detalhes />} />
            <Route path="favoritos" element={<Favoritos />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoritosProvider>
  </StrictMode>,
);
