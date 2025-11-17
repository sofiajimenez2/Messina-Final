import { prisma } from "../prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { registerDto, loginDto } from "../dto/auth.dto.js";

export async function register(req, res) {
  try {
    const data = registerDto.parse(req.body);
    const exists = await prisma.usuario.findUnique({ where: { email: data.email }});
    if (exists) return res.status(409).json({ error: "Email ya registrado" });

    const hash = await bcrypt.hash(data.password, 10);
    const user = await prisma.usuario.create({
      data: { email: data.email, nombre: data.nombre, hash, rol: data.rol ?? "EMPLEADO" }
    });
    res.status(201).json({ id: user.id, email: user.email, rol: user.rol });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = loginDto.parse(req.body);
    const user = await prisma.usuario.findUnique({ where: { email }});
    if (!user) return res.status(401).json({ error: "Credenciales inválidas" });

    const ok = await bcrypt.compare(password, user.hash);
    if (!ok) return res.status(401).json({ error: "Credenciales inválidas" });

    const token = jwt.sign({ sub: user.id, rol: user.rol }, process.env.JWT_SECRET, { expiresIn: "8h" });
    res.json({ token, user: { id: user.id, email: user.email, rol: user.rol, nombre: user.nombre } });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
