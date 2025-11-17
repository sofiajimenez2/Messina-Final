import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingCart, User2, MapPin, Mail } from "lucide-react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      {/* Top bar */}
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-140 text-slate-900 no-underline">
          <span className="text-[40px] font-extrabold leading-none text-[#ff6b4a]"><img src="https://messinamys.com/wp-content/uploads/2021/12/Logo-color-nuevo.png" alt="" /></span>
          <div className="-mt-1">
            {/* <strong className="tracking-[0.18em] text-[20px]">MESSINA</strong>
            <small className="block text-slate-500 -mt-1">máquinas y servicios</small> */}
          </div>
        </Link>

        {/* Search (md+) */}
        <div className="hidden md:flex items-center gap-2 flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2">
          <Search size={18} className="shrink-0 text-slate-600" />
          <input
            placeholder="Buscar producto"
            className="w-full bg-transparent outline-none text-sm placeholder:text-slate-500"
          />
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/mi-cuenta"
            title="Mi cuenta"
            className="size-10 grid place-items-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <User2 size={20} />
          </Link>
          <a
            href="#contacto"
            title="Contacto"
            className="size-10 grid place-items-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <Mail size={20} />
          </a>
          <a
            href="#ubicacion"
            title="Ubicación"
            className="size-10 grid place-items-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <MapPin size={20} />
          </a>
          <Link
            to="/carrito"
            title="Carrito"
            className="size-10 grid place-items-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <ShoppingCart size={20} />
          </Link>

          {/* Burger (mobile) */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden size-10 grid place-items-center rounded-xl border border-slate-200 text-slate-700"
            aria-label="Abrir menú"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Nav */}
      <nav className="bg-[#0a4e86]">
        <div className="max-w-6xl mx-auto px-2">
          <div className="hidden md:flex gap-2 py-2">
            <NavItem to="/" end>Inicio</NavItem>
            <NavItem to="/servicio-tecnico">Servicio Tecnico</NavItem>
            <NavItem to="/productos">Productos</NavItem>
            <NavItem to="/asesoramiento">Asesoramiento</NavItem>
            <NavItem to="/quienes-somos">Quienes somos</NavItem>
          </div>

          {/* Mobile dropdown */}
          <div className={`${open ? "flex" : "hidden"} md:hidden flex-col gap-1 py-2`}>
            <NavItem to="/" end>Inicio</NavItem>
            <NavItem to="/servicio-tecnico">Servicio Tecnico</NavItem>
            <NavItem to="/productos">Productos</NavItem>
            <NavItem to="/asesoramiento">Asesoramiento</NavItem>
            <NavItem to="/quienes-somos">Quienes somos</NavItem>
          </div>
        </div>
      </nav>
    </header>
  );
}

function NavItem({ to, end, children }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          "text-white no-underline font-semibold px-3 py-2 rounded-md",
          isActive ? "bg-[#083a62]" : "hover:bg-[#0b5ea5]"
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}
