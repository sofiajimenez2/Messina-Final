import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const s1 = await prisma.sucursal.upsert({
    where: { id: 1 },
    update: {},
    create: { nombre: "Casa Central" }
  });
  const s2 = await prisma.sucursal.upsert({
    where: { id: 2 },
    update: {},
    create: { nombre: "Sucursal Norte" }
  });

  const a1 = await prisma.articulo.upsert({
    where: { sku: "HAS-715" },
    update: {},
    create: {
      sku: "HAS-715",
      nombre: "Impresora Fiscal Hasar 715",
      categoria: "Fiscales",
      precio: 850000.00,
      costo: 600000.00
    }
  });

  await prisma.articuloSucursal.upsert({
    where: { articuloId_sucursalId: { articuloId: a1.id, sucursalId: s1.id } },
    update: { stock: 3 },
    create: { articuloId: a1.id, sucursalId: s1.id, stock: 3 }
  });
}

main().then(()=>process.exit()).catch((e)=>{console.error(e);process.exit(1);});
