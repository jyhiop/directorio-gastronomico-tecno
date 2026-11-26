import Link from "next/link";
import {
  MapPin,
  Utensils,
  Users,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { CATALOGO_CARAZ } from "./data/gastronomia";

export default function HomePage() {
  const destacados = CATALOGO_CARAZ.filter((item) => item.destacado).slice(0, 3);

  return (
    <div>
      {/* Hero Banner con colores de Caraz (Celeste, Blanco, Verde) y toques andinos */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-700 via-sky-600 to-emerald-700 text-white py-16 sm:py-20 px-4 sm:px-6">
        {/* Patrón geométrico andino sutil en el fondo */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1.5px, transparent 1.5px), radial-gradient(#ffffff 1.5px, #0284c7 1.5px)",
            backgroundSize: "32px 32px",
            backgroundPosition: "0 0, 16px 16px",
          }}
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur border border-white/30 text-xs font-medium mb-5">
            <span className="w-2 h-2 rotate-45 bg-emerald-300" />
            <span>Destino Huaylas • Caraz, Áncash</span>
            <span className="w-2 h-2 rotate-45 bg-sky-200" />
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4 leading-tight">
            Identidad Gastronómica de{" "}
            <span className="underline decoration-emerald-300 decoration-4 underline-offset-4">
              Caraz Dulzura
            </span>
          </h1>

          <p className="text-sky-50 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-8">
            Conoce el valor cultural de nuestros helados artesanales, manjar
            blanco, pasteles, vinos del valle y potajes andinos, y ubica
            establecimientos formales respaldados por fuentes oficiales y nuestra
            comunidad.
          </p>

          {/* Botones de Acción Principales */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/catalogo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-sky-800 font-bold text-sm hover:bg-sky-50 transition-all shadow-lg"
            >
              <Utensils className="w-4 h-4 text-emerald-600" />
              Explorar Catálogo Cultural
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/comunidad"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 text-white border border-emerald-400/50 font-bold text-sm hover:bg-emerald-500 transition-all shadow-lg"
            >
              <Users className="w-4 h-4" />
              Recomendaciones y Sugerir Local
            </Link>
          </div>
        </div>
      </section>

      {/* Separador geométrico andino */}
      <div className="bg-white border-b border-slate-200 py-3 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rotate-45 bg-sky-500" /> Helados Artesanales
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rotate-45 bg-emerald-600" /> Manjar Blanco Caracino
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rotate-45 bg-sky-500" /> Pastelería Local
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rotate-45 bg-emerald-600" /> Vinos y Macerados
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rotate-45 bg-sky-500" /> Comida Tradicional
          </span>
        </div>
      </div>

      {/* Especialidades Emblemáticas */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Patrimonio Culinario
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
              Sabores Emblemáticos de Caraz
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="text-sm font-semibold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1"
          >
            Ver las 12 especialidades <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destacados.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md bg-sky-50 text-sky-800 text-xs font-semibold mb-3">
                  {item.categoria}
                </span>
                <h3 className="font-serif text-xl font-bold text-slate-900 mb-1">
                  {item.nombre}
                </h3>
                <p className="text-xs font-medium text-emerald-700 mb-3">
                  {item.subtitulo}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {item.descripcion}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-500">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item.dondeEncontrar}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bloque Dual: Fuentes Oficiales vs. Aporte de la Comunidad */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tarjeta Oficial */}
          <div className="bg-white rounded-2xl border border-sky-200 p-6 sm:p-8 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold mb-4">
              <ShieldCheck className="w-4 h-4" />
              1. Información Institucional y Oficial
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Consulta el Registro Oficial del Estado
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              En el directorio de restaurantes categorizados de MINCETUR solo
              figuran los locales con clasificación opcional por tenedores.
              Verifica directamente las fuentes oficiales antes de tu visita:
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.gob.pe/institucion/mincetur/campa%C3%B1as/266-directorio-nacional-de-prestadores-de-servicios-turisticos-calificados"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors"
              >
                Directorio MINCETUR <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://regionancash.gob.pe/dircetur/public_html/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200 transition-colors"
              >
                DIRCETUR Áncash <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Tarjeta Comunidad */}
          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-200 p-6 sm:p-8 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold mb-4">
              <Users className="w-4 h-4" />
              2. Participación de Turistas y Guías
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
              ¿Conoces una heladería, dulcería o recreo formal?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Muchos negocios tradicionales nuevos no figuran en el padrón de
              tenedores. En nuestra sección comunitaria puedes{" "}
              <strong>sugerir establecimientos</strong> y{" "}
              <strong>votar con cuenta verificada</strong> (1 voto por correo).
            </p>
            <Link
              href="/comunidad"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
            >
              Ir al Directorio Comunitario
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}