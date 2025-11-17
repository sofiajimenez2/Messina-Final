import { prisma } from "../prisma.js";

export async function listStock(req, res) {
  try {
    const q = (await import("../dto/stock.dto.js")).listStockDto.parse(req.query);

    const whereArticulo = {
      AND: [
        q.search ? {
          OR: [
            { sku: { contains: q.search } },
            { nombre: { contains: q.search } },
            { categoria: { contains: q.search } }
          ]
        } : {},
        q.categoria ? { categoria: { equals: q.categoria } } : {}
      ]
    };

    const whereStock = {
      ...(q.sucursal ? { sucursalId: q.sucursal } : {}),
      ...(q.soloBajo ? { stock: { lt: 5 } } : {})
    };

    const skip = (q.page - 1) * q.pageSize;

    const [items, total] = await Promise.all([
      prisma.articulo.findMany({
        where: whereArticulo,
        include: { stocks: { where: whereStock, include: { sucursal: true } } },
        orderBy: { nombre: "asc" },
        skip, take: q.pageSize
      }),
      prisma.articulo.count({ where: whereArticulo })
    ]);

    res.json({ items, total, page: q.page, pageSize: q.pageSize });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function movimientoStock(req, res) {
  try {
    const body = (await import("../dto/stock.dto.js")).movDto.parse(req.body);
    const art = await prisma.articulo.findUnique({ where: { sku: body.sku } });
    if (!art) return res.status(404).json({ error: "Artículo no encontrado" });

    const origen = await prisma.articuloSucursal.upsert({
      where: { articuloId_sucursalId: { articuloId: art.id, sucursalId: body.sucursal } },
      update: {},
      create: { articuloId: art.id, sucursalId: body.sucursal, stock: 0 }
    });

    const ops = [];
    let delta = 0;

    switch (body.tipo) {
      case "entrada": delta = body.cantidad; break;
      case "salida": delta = -body.cantidad; break;
      case "ajuste": delta = body.cantidad; break; // puedes mandar positivo/negativo según uso
      case "transferencia":
        if (!body.destino) return res.status(400).json({ error: "Destino requerido en transferencia" });
        delta = -body.cantidad;
        ops.push(
          prisma.articuloSucursal.upsert({
            where: { articuloId_sucursalId: { articuloId: art.id, sucursalId: body.destino } },
            update: { stock: { increment: body.cantidad } },
            create: { articuloId: art.id, sucursalId: body.destino, stock: body.cantidad }
          })
        );
        break;
    }

    ops.push(
      prisma.articuloSucursal.update({
        where: { id: origen.id },
        data: { stock: { increment: delta } }
      })
    );

    ops.push(
      prisma.movimientoStock.create({
        data: {
          sku: body.sku,
          sucursalId: body.sucursal,
          tipo: body.tipo.toUpperCase(),
          cantidad: body.cantidad,
          destinoId: body.destino,
          motivo: body.motivo
        }
      })
    );

    await prisma.$transaction(ops);
    res.status(201).json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
