import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import { listStock, movimientoStock } from "../controllers/stock.controller.js";

const r = Router();
r.get("/", requireAuth(["ADMIN","EMPLEADO"]), listStock);
r.post("/movimiento", requireAuth(["ADMIN","EMPLEADO"]), movimientoStock);
export default r;
