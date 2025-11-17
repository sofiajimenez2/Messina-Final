import jwt from "jsonwebtoken";

export function requireAuth(roles = ["ADMIN","EMPLEADO"]) {
  return (req, res, next) => {
    try {
      const hdr = req.headers.authorization || "";
      const token = hdr.startsWith("Bearer ") ? hdr.slice(7) : null;
      if (!token) return res.status(401).json({ error: "Token requerido" });

      const payload = jwt.verify(token, process.env.JWT_SECRET);
      if (!roles.includes(payload.rol)) return res.status(403).json({ error: "Sin permisos" });
      req.user = payload;
      next();
    } catch {
      res.status(401).json({ error: "Token inválido" });
    }
  };
}
