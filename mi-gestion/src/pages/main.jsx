// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// 👉 Usa el archivo con Tailwind y helpers (.card, .input, .btn-primary)
import "./index.css";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error('No se encontró el elemento #root en index.html');
}

createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
