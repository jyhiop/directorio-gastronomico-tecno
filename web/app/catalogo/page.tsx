"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  MapPin,
  Sparkles,
  Utensils,
  IceCream,
  Cake,
  Wine,
  Award,
} from "lucide-react";
import { CATALOGO_CARAZ, Categoria } from "../data/gastronomia";

const CATEGORIAS: { nombre: Categoria; icono: React.ReactNode }[] = [
  { nombre: "Todos", icono: <Sparkles className="w-4 h-4" /> },
  { nombre: "Helados", icono: <IceCream className="w-4 h-4" /> },
  { nombre: "Manjar Blanco", icono: <Award className="w-4 h-4" /> },
  { nombre: "Pasteles", icono: <Cake className="w-4 h-4" /> },
  { nombre: "Vinos", icono: <Wine className="w-4 h-4" /> },
  { nombre: "Comida Tradicional", icono: <Utensils className="w-4 h-4" /> },
];

export default function CatalogoPage() {
  const [categoriaActiva, setCategoriaActiva] = useState<Categoria>("Todos");
  const [busqueda, setBusqueda] = useState("");

  const itemsFiltrados = useMemo(() => {
    return CATALOGO_CARAZ.filter((item) => {
      const coincideCat =
        categoriaActiva === "Todos" || item.categoria === categoriaActiva;
      const q = busqueda.toLowerCase().trim();
      const coincideTexto =
        !q ||
        item.nombre.toLowerCase().includes(q) ||
        item.descripcion.toLowerCase().includes(q) ||
        item.insumosClave.some((i) => i.toLowerCase().includes(q));
      return coincideCat && coincideTexto;
    });
  }, [categoriaActiva, busqueda]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Encabezado de Sección */}
      <div className="bg-white rounded-2xl border border-sky-100 p-6 sm:p-8 mb-8 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-sky-500 via-white to-emerald-600" />
        <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
          Guía Cultural y de Insumos Andinos
        </span>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900 mt-1 mb-3">
          Catálogo Gastronómico de Caraz
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl mb-6">
          Explora las especialidades representativas de nuestra ciudad. Esta
          sección mantiene neutralidad institucional sin tarifas ni publicidad
          privada, orientándote sobre qué probar y en qué zonas ubicarlo.
        </p>

        {/* Buscador */}
        <div className="max-w-xl relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar plato, dulce o insumo (ej. lúcuma, cuy, chochorrón, sauco)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
          />
        </div>
      </div>

      {/* Filtros por Categoría */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-8">
        {CATEGORIAS.map((cat) => {
          const activa = categoriaActiva === cat.nombre;
          return (
            <button
              key={cat.nombre}
              onClick={() => setCategoriaActiva(cat.nombre)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activa
                  ? "bg-sky-600 text-white shadow-sm"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-sky-400 hover:text-sky-700"
              }`}
            >
              {cat.icono}
              {cat.nombre}
            </button>
          );
        })}
      </div>

      {/* Grid de Productos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {itemsFiltrados.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md bg-sky-50 text-sky-800 border border-sky-200 text-xs font-semibold">
                  {item.categoria}
                </span>
                {item.destacado && (
                  <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Emblemático
                  </span>
                )}
              </div>

              <h2 className="font-serif text-xl font-bold text-slate-900 mb-1">
                {item.nombre}
              </h2>
              <p className="text-xs font-medium text-emerald-700 mb-3">
                {item.subtitulo}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {item.descripcion}
              </p>

              <div className="mb-4">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 block mb-1.5">
                  Insumos clave:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.insumosClave.map((insumo) => (
                    <span
                      key={insumo}
                      className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md"
                    >
                      {insumo}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-500">
              <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span>{item.dondeEncontrar}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}