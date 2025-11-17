-- CreateTable
CREATE TABLE `Usuarios` (
    `id_usuario` INTEGER NOT NULL AUTO_INCREMENT,
    `Nombre` VARCHAR(50) NOT NULL,
    `Apellido` VARCHAR(50) NOT NULL,
    `Email` VARCHAR(100) NOT NULL,
    `Telefono` VARCHAR(20) NULL,
    `Direccion` VARCHAR(100) NULL,
    `Contrasenia` VARCHAR(100) NOT NULL,

    UNIQUE INDEX `Usuarios_Email_key`(`Email`),
    PRIMARY KEY (`id_usuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Categoria_productos` (
    `id_categoria` INTEGER NOT NULL AUTO_INCREMENT,
    `Nombre_categoria` VARCHAR(50) NOT NULL,

    PRIMARY KEY (`id_categoria`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Stock_productos` (
    `id_stock` INTEGER NOT NULL AUTO_INCREMENT,
    `Cantidad_producto` INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY (`id_stock`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Productos` (
    `id_producto` INTEGER NOT NULL AUTO_INCREMENT,
    `Nombre_producto` VARCHAR(100) NOT NULL,
    `Descripcion` TEXT NULL,
    `Marca` VARCHAR(50) NULL,
    `Modelo` VARCHAR(50) NULL,
    `Imagen` VARCHAR(255) NULL,
    `N_serie` VARCHAR(50) NULL,
    `Estado` BOOLEAN NOT NULL DEFAULT true,
    `Precio` DECIMAL(10, 2) NOT NULL,
    `id_categoria` INTEGER NULL,
    `id_stock` INTEGER NULL,

    PRIMARY KEY (`id_producto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Sucursales` (
    `id_sucursal` INTEGER NOT NULL AUTO_INCREMENT,
    `Nombre` VARCHAR(100) NOT NULL,
    `Direccion` VARCHAR(150) NULL,

    PRIMARY KEY (`id_sucursal`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `OrdenServicio` (
    `id_orden` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo` VARCHAR(20) NOT NULL,
    `fechaIngreso` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fechaEntregaEstimada` DATETIME(3) NULL,
    `fechaEntregaReal` DATETIME(3) NULL,
    `clienteNombre` VARCHAR(100) NOT NULL,
    `clienteTelefono` VARCHAR(30) NULL,
    `clienteEmail` VARCHAR(100) NULL,
    `equipoTipo` VARCHAR(100) NULL,
    `marca` VARCHAR(50) NULL,
    `modelo` VARCHAR(50) NULL,
    `n_serie` VARCHAR(50) NULL,
    `fallaReportada` TEXT NULL,
    `diagnostico` TEXT NULL,
    `trabajoRealizado` TEXT NULL,
    `presupuestoMonto` DECIMAL(10, 2) NULL,
    `presupuestoAprobado` BOOLEAN NULL DEFAULT false,
    `estado` VARCHAR(30) NOT NULL DEFAULT 'Recibido',
    `prioridad` VARCHAR(20) NULL,
    `sucursalId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `OrdenServicio_codigo_key`(`codigo`),
    PRIMARY KEY (`id_orden`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `OrdenComentario` (
    `id_comentario` INTEGER NOT NULL AUTO_INCREMENT,
    `id_orden` INTEGER NOT NULL,
    `texto` TEXT NOT NULL,
    `creadoPor` VARCHAR(100) NULL,
    `creadoEn` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id_comentario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Productos` ADD CONSTRAINT `Productos_id_categoria_fkey` FOREIGN KEY (`id_categoria`) REFERENCES `Categoria_productos`(`id_categoria`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Productos` ADD CONSTRAINT `Productos_id_stock_fkey` FOREIGN KEY (`id_stock`) REFERENCES `Stock_productos`(`id_stock`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `OrdenServicio` ADD CONSTRAINT `OrdenServicio_sucursalId_fkey` FOREIGN KEY (`sucursalId`) REFERENCES `Sucursales`(`id_sucursal`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `OrdenComentario` ADD CONSTRAINT `OrdenComentario_id_orden_fkey` FOREIGN KEY (`id_orden`) REFERENCES `OrdenServicio`(`id_orden`) ON DELETE RESTRICT ON UPDATE CASCADE;
