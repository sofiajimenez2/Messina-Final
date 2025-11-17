import { z } from "zod";

export const listStockDto = z.object({
  search: z.string().optional().default(""),
  categoria: z.string().optional().default(""),
  sucursal: z.coerce.number().optional(),
  soloBajo: z.coerce.boolean().optional().default(false),
  page: z.coerce.number().optional().default(1),
  pageSize: z.coerce.number().optional().default(10)
});

export const movDto = z.object({
  sku: z.string().min(1),
  sucursal: z.coerce.number(),
  tipo: z.enum(["entrada","salida","ajuste","transferencia"]),
  cantidad: z.coerce.number().int().positive(),
  destino: z.coerce.number().optional(),
  motivo: z.string().optional()
});
