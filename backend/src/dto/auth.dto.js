import { z } from "zod";

export const registerDto = z.object({
  email: z.string().email(),
  nombre: z.string().min(2),
  password: z.string().min(6),
  rol: z.enum(["ADMIN", "EMPLEADO"]).optional()
});

export const loginDto = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});
