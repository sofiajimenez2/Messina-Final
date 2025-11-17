// src/app.js
import express from "express";
import cors from "cors";

import productosRoutes from "./routes/productos.routes.js";
import servicioRoutes from "./routes/servicio.routes.js";
// luego irás agregando:
// import authRoutes from "./routes/auth.routes.js";
// import servicioRoutes from "./routes/servicio.routes.js"; etc.

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/productos", productosRoutes);
// app.use("/api/auth", authRoutes);
app.use("/api/servicio", servicioRoutes);
// app.use("/api/mesa", mesaRoutes);
// app.use("/api/ventas", ventasRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API Messina OK ✅" });
});

export default app;
