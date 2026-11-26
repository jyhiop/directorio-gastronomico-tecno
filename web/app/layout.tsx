import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Sabores de Caraz | Directorio Gastronómico y Cultural",
  description:
    "Guía de gastronomía tradicional caracina: helados artesanales, manjar blanco, pasteles, vinos y potajes típicos de Huaylas, Áncash.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans antialiased">
        {/* Franja Superior Bandera de Caraz: Celeste - Blanco - Verde */}
        <div className="h-2 w-full grid grid-cols-3">
          <div className="bg-sky-500" />
          <div className="bg-white border-b border-slate-200" />
          <div className="bg-emerald-600" />
        </div>

        {/* Header Institucional */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-sky-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-3 group">
              {/* Emblema geométrico andino celeste/verde */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-600 p-0.5 shadow-sm">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                  <span className="font-serif font-extrabold text-base bg-gradient-to-r from-sky-600 to-emerald-700 bg-clip-text text-transparent">
                    SC
                  </span>
                </div>
              </div>
              <div>
                <span className="font-serif font-bold text-lg text-slate-900 block leading-none group-hover:text-sky-700 transition-colors">
                  Sabores de Caraz
                </span>
                <span className="text-[11px] uppercase tracking-wider text-emerald-700 font-semibold">
                  Caraz Dulzura • Huaylas
                </span>
              </div>
            </Link>

            {/* Navegación con Link */}
            <nav className="flex items-center gap-2 sm:gap-5 text-sm font-medium">
              <Link
                href="/"
                className="px-3 py-1.5 rounded-lg text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors"
              >
                Inicio
              </Link>
              <Link
                href="/catalogo"
                className="px-3 py-1.5 rounded-lg text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors"
              >
                Catálogo Cultural
              </Link>
              <Link
                href="/comunidad"
                className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors font-semibold"
              >
                Comunidad y Negocios
              </Link>
              <a
                href="https://www.gob.pe/institucion/mincetur/campa%C3%B1as/266-directorio-nacional-de-prestadores-de-servicios-turisticos-calificados"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-sky-600 text-white hover:bg-sky-700 transition-colors text-xs font-semibold shadow-sm"
              >
                MINCETUR ↗
              </a>
            </nav>
          </div>
        </header>

        {/* Contenido */}
        <main className="flex-1">{children}</main>

        {/* Guarda Andina Decorativa antes del Footer */}
        <div className="mt-16">
          <div
            className="h-3 w-full opacity-80"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #0ea5e9 0px, #0ea5e9 10px, #ffffff 10px, #ffffff 14px, #059669 14px, #059669 24px, #ffffff 24px, #ffffff 28px)",
            }}
          />
          <footer className="bg-slate-900 text-slate-300">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h3 className="font-serif text-white text-lg font-bold mb-2 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rotate-45 bg-sky-400 inline-block" />
                  Sabores de Caraz
                </h3>
                <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
                  Plataforma de orientación gastronómica que articula la identidad
                  culinaria caracina con la consulta de fuentes oficiales y el
                  aporte validado de viajeros y guías.
                </p>
              </div>

              <div>
                <h4 className="text-sky-300 font-semibold mb-2 uppercase text-xs tracking-wider">
                  Fuentes Oficiales
                </h4>
                <ul className="space-y-1.5 text-slate-400 text-xs sm:text-sm">
                  <li>
                    <a
                      href="https://www.gob.pe/institucion/mincetur/campa%C3%B1as/266-directorio-nacional-de-prestadores-de-servicios-turisticos-calificados"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-sky-300 transition-colors"
                    >
                      • Directorio Nacional Calificado – MINCETUR
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://regionancash.gob.pe/dircetur/public_html/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-emerald-300 transition-colors"
                    >
                      • DIRCETUR Áncash – Destino Huaylas
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://peru.info/es-pe/gastronomia/blogperu/2/13/maravillosa-gastronomia-ancashina"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-sky-300 transition-colors"
                    >
                      • Marca Perú / PROMPERÚ – Gastronomía
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-emerald-300 font-semibold mb-2 uppercase text-xs tracking-wider">
                  Respaldo Académico
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  IESTP “Daniel Villar” – Caraz, Huaylas, Áncash.
                  <br />
                  Programa de Estudios: Guía Oficial de Turismo.
                  <br />
                  Última revisión oficial: Noviembre 2026.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}