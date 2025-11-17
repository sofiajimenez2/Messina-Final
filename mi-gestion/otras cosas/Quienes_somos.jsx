import React from "react";
import { ShieldCheck, Wrench, Clock3, ThumbsUp, Users2, Trophy } from "lucide-react";
// Si ya tenés un header global, quitá la línea de abajo:
import SiteHeader from "./Header";

export default function QuienesSomos() {
  return (
    <>
      {/* Quitá este header si tu layout ya lo trae */}
      <SiteHeader />

      <main className="bg-slate-50 text-slate-900">
        {/* HERO */}
        <section className="max-w-6xl mx-auto px-4 py-8 min-h-[60vh] grid md:grid-cols-2 gap-7 items-center">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Quiénes somos</h1>
            <p className="text-slate-600 text-lg leading-relaxed max-w-prose">
              En <strong>MESSINA</strong> acompañamos a comercios y profesionales con soluciones confiables en
              <em> máquinas fiscales, balanzas y servicio técnico</em>. Unimos experiencia, procesos claros y
              soporte cercano para que tu negocio nunca se detenga.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="#valores"
                className="inline-flex items-center justify-center font-bold px-4 py-2 rounded-xl bg-[#ff6b4a] text-white border border-[#ff6b4a] hover:brightness-95"
              >
                Nuestros valores
              </a>
              <a
                href="#proceso"
                className="inline-flex items-center justify-center font-bold px-4 py-2 rounded-xl bg-white text-slate-900 border border-slate-200"
              >
                Cómo trabajamos
              </a>
            </div>
          </div>

          {/* Arte/feature cards */}
          <div className="relative h-[360px]">
            <div className="absolute inset-0 rounded-2xl border border-slate-200
                            bg-[radial-gradient(120%_100%_at_100%_0%,#b6dcff_0%,transparent_60%),linear-gradient(135deg,#eaf3ff,#ffffff)]" />
            <div className="relative flex flex-col gap-3 p-3">
              <div className="flex gap-3 items-start bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <ShieldCheck className="text-[#0a4e86]" size={32} />
                <div>
                  <h4 className="m-0 font-semibold">Garantía & Transparencia</h4>
                  <p className="m-0 text-slate-600 text-sm">
                    Diagnóstico claro y presupuestos aprobados antes de reparar.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 items-start bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <Wrench className="text-[#0a4e86]" size={32} />
                <div>
                  <h4 className="m-0 font-semibold">Técnicos certificados</h4>
                  <p className="m-0 text-slate-600 text-sm">
                    Reparaciones y mantenimiento con repuestos originales.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KPIs */}
        <section aria-label="Indicadores" className="max-w-6xl mx-auto px-4 pb-2 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Kpi icon={<Trophy />} title="Calidad comprobada" desc="Procesos estandarizados y trazables" />
          <Kpi icon={<Users2 />} title="Atención cercana" desc="Soporte humano y rápido" />
          <Kpi icon={<Clock3 />} title="Respuesta ágil" desc="Prioridades y SLA claros" />
          <Kpi icon={<ThumbsUp />} title="Experiencia" desc="Mejores prácticas del rubro" />
        </section>

        {/* VALORES */}
        <section id="valores" className="max-w-6xl mx-auto px-4 py-6">
          <h2 className="text-2xl font-semibold mb-4">Nuestros valores</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card title="Confianza">
              Nos comprometemos con la transparencia en cada paso: diagnóstico, presupuesto, repuestos y garantías.
            </Card>
            <Card title="Excelencia técnica">
              Capacitación continua y controles de calidad para asegurar reparaciones duraderas.
            </Card>
            <Card title="Servicio integral">
              Venta, asesoramiento y soporte post-venta para que tengas un solo aliado tecnológico.
            </Card>
          </div>
        </section>

        {/* PROCESO */}
        <section id="proceso" className="max-w-6xl mx-auto px-4 py-6">
          <h2 className="text-2xl font-semibold mb-4">Cómo trabajamos</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Step n="1" title="Recepción & registro">
              Tomamos tus datos y el estado del equipo en mesa de entrada.
            </Step>
            <Step n="2" title="Diagnóstico">
              Informe técnico y presupuesto sin sorpresas.
            </Step>
            <Step n="3" title="Reparación">
              Trabajo por técnicos certificados y pruebas de funcionamiento.
            </Step>
            <Step n="4" title="Entrega & garantía">
              Explicación de uso, recomendaciones y cobertura de garantía.
            </Step>
          </ol>
        </section>

        {/* CTA FINAL */}
        <section className="max-w-6xl mx-auto px-4 pb-10 text-center">
          <h2 className="text-2xl font-semibold">¿Querés asesoramiento?</h2>
          <p className="text-slate-600">
            Te ayudamos a elegir el equipo correcto o programar tu servicio técnico.
          </p>
          <div className="mt-3 flex items-center justify-center gap-3">
            <a href="/productos" className="px-4 py-2 rounded-xl bg-[#ff6b4a] text-white font-bold border border-[#ff6b4a] hover:brightness-95">
              Ver productos
            </a>
            <a href="/servicio-tecnico" className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold border border-slate-200">
              Solicitar turno
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

function Kpi({ icon, title, desc }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-4 flex gap-3 items-center">
      <div className="text-[#0a4e86]">{icon}</div>
      <div>
        <strong className="block">{title}</strong>
        <span className="text-sm text-slate-600">{desc}</span>
      </div>
    </article>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-slate-600">{children}</p>
    </div>
  );
}

function Step({ n, title, children }) {
  return (
    <li className="bg-white border border-slate-200 rounded-xl p-4 flex gap-3 items-start">
      <span className="shrink-0 size-9 grid place-items-center rounded-lg bg-[#0a4e86] text-white font-extrabold">
        {n}
      </span>
      <div>
        <h4 className="font-semibold m-0">{title}</h4>
        <p className="text-slate-600 m-0 text-sm">{children}</p>
      </div>
    </li>
  );
}
