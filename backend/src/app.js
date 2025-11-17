import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import stockRoutes from "./routes/stock.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.json({ ok: true, name: "api-servidor" }));

app.use("/auth", authRoutes);
app.use("/stock", stockRoutes);

export default app;
