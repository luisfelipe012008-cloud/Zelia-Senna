import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Painel privado: carregado só em /admin, em um arquivo separado
const Admin = lazy(() => import("./admin/Admin"));

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const isAdmin = path === "/admin";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isAdmin ? (
      <Suspense fallback={<div className="min-h-screen bg-mist" />}>
        <Admin />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
