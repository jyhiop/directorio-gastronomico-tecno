"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Lock,
  Unlock,
  ThumbsUp,
  PlusCircle,
  ShieldCheck,
  Clock,
  CheckCircle2,
  MapPin,
  Mail,
  UserCheck,
  X,
  Search,
  Filter,
  Award,
  Loader2,
  ExternalLink,
} from "lucide-react";
import {
  NEGOCIOS_COMUNIDAD_INICIALES,
  NegocioComunidad,
  Categoria,
} from "../data/gastronomia";
import { supabase } from "../lib/supabase";

// ⚠️ REEMPLAZA ESTOS CORREOS POR LOS CORREOS REALES DE USTEDES TRES
const MODERADORES_AUTORIZADOS: Record<string, string> = {
  "aracely.real@gmail.com": "Aracely Principe",
  "clyder.real@gmail.com": "Clyder Valladares",
  "jyhiop@gmail.com": "Jonathan Berrospi",
};

type FiltroSello = "todos" | "dircetur" | "municipal" | "revision";

interface UsuarioSesion {
  nombre: string;
  email: string;
  rol: "Turista" | "Guía Oficial" | "Vecino / Local" | "Moderador";
}

const normalizarTexto = (texto: string) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

export default function ComunidadPage() {
  const [negocios, setNegocios] = useState<NegocioComunidad[]>(
    NEGOCIOS_COMUNIDAD_INICIALES
  );
  const [usuario, setUsuario] = useState<UsuarioSesion | null>(null);

  // Buscador y filtros
  const [busqueda, setBusqueda] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState<Categoria>("Todos");
  const [filtroSello, setFiltroSello] = useState<FiltroSello>("todos");

  // Tooltip en celular y PC
  const [tooltipActivo, setTooltipActivo] = useState<string | null>(null);

  // Modales
  const [mostrarModalLogin, setMostrarModalLogin] = useState(false);
  const [mostrarModalNuevo, setMostrarModalNuevo] = useState(false);

  // Estados del Magic Link
  const [enlaceEnviado, setEnlaceEnviado] = useState(false);
  const [loginNombre, setLoginNombre] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginRol, setLoginRol] =
    useState<Exclude<UsuarioSesion["rol"], "Moderador">>("Turista");
  const [cargandoAuth, setCargandoAuth] = useState(false);
  const [errorAuth, setErrorAuth] = useState("");

  // Formulario Nuevo Negocio
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevaCategoria, setNuevaCategoria] =
    useState<Exclude<Categoria, "Todos">>("Helados");
  const [nuevaZona, setNuevaZona] = useState("");
  const [nuevaEspecialidad, setNuevaEspecialidad] = useState("");
  const [nuevoComentario, setNuevoComentario] = useState("");
  const [declaraFormalidad, setDeclaraFormalidad] = useState(false);

  const esModerador = usuario?.rol === "Moderador";

  const construirPerfilDesdeEmail = (
    email: string,
    metadata?: Record<string, any>
  ): UsuarioSesion => {
    const emailLimpio = email.toLowerCase().trim();
    if (emailLimpio in MODERADORES_AUTORIZADOS) {
      return {
        nombre: MODERADORES_AUTORIZADOS[emailLimpio],
        email: emailLimpio,
        rol: "Moderador",
      };
    }
    return {
      nombre: metadata?.nombre || emailLimpio.split("@")[0],
      email: emailLimpio,
      rol: metadata?.rol || "Turista",
    };
  };

  useEffect(() => {
    const negociosGuardados = localStorage.getItem("caraz_negocios_v2");
    if (negociosGuardados) {
      setNegocios(JSON.parse(negociosGuardados));
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.email) {
        setUsuario(
          construirPerfilDesdeEmail(
            session.user.email,
            session.user.user_metadata
          )
        );
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user?.email) {
        setUsuario(
          construirPerfilDesdeEmail(
            session.user.email,
            session.user.user_metadata
          )
        );
        setMostrarModalLogin(false);
        setEnlaceEnviado(false);
      } else {
        setUsuario(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const guardarNegocios = (lista: NegocioComunidad[]) => {
    setNegocios(lista);
    localStorage.setItem("caraz_negocios_v2", JSON.stringify(lista));
  };

  // Enviar Magic Link directo al correo real
  const handleEnviarMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorAuth("");
    const emailLimpio = loginEmail.trim().toLowerCase();
    if (!emailLimpio) return;

    setCargandoAuth(true);
    const { error } = await supabase.auth.signInWithOtp({
      email: emailLimpio,
      options: {
        emailRedirectTo: `${window.location.origin}/comunidad`,
        data: {
          nombre: loginNombre.trim() || emailLimpio.split("@")[0],
          rol: loginRol,
        },
      },
    });
    setCargandoAuth(false);

    if (error) {
      setErrorAuth(`No se pudo enviar el enlace: ${error.message}`);
      return;
    }

    setEnlaceEnviado(true);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUsuario(null);
  };

  // Filtrado en tiempo real
  const negociosFiltrados = useMemo(() => {
    const q = normalizarTexto(busqueda);

    return negocios.filter((neg) => {
      const coincideTexto =
        !q ||
        normalizarTexto(neg.nombre).includes(q) ||
        normalizarTexto(neg.categoria).includes(q) ||
        normalizarTexto(neg.zona).includes(q) ||
        normalizarTexto(neg.especialidad).includes(q) ||
        normalizarTexto(neg.comentario).includes(q) ||
        normalizarTexto(neg.autorNombre).includes(q);

      const coincideCat =
        filtroCategoria === "Todos" || neg.categoria === filtroCategoria;

      const enRevision =
        !neg.enDirectorioOficial && !neg.formalidadMunicipal;

      let coincideSello = true;
      if (filtroSello === "dircetur") {
        coincideSello = neg.enDirectorioOficial;
      } else if (filtroSello === "municipal") {
        coincideSello = neg.formalidadMunicipal;
      } else if (filtroSello === "revision") {
        coincideSello = enRevision;
      }

      return coincideTexto && coincideCat && coincideSello;
    });
  }, [negocios, busqueda, filtroCategoria, filtroSello]);

  // Candado: 1 correo verificado = 1 voto por negocio
  const handleVotar = (negocioId: string) => {
    if (!usuario) {
      setEnlaceEnviado(false);
      setMostrarModalLogin(true);
      return;
    }
    const actualizados = negocios.map((neg) => {
      if (neg.id !== negocioId) return neg;
      const yaVoto = neg.votosEmails.includes(usuario.email);
      const nuevosVotos = yaVoto
        ? neg.votosEmails.filter((e) => e !== usuario.email)
        : [...neg.votosEmails, usuario.email];
      return { ...neg, votosEmails: nuevosVotos };
    });
    guardarNegocios(actualizados);
  };

  // Crear nuevo negocio
  const handleCrearNegocio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usuario || !nuevoNombre.trim() || !nuevaZona.trim()) return;

    const nuevo: NegocioComunidad = {
      id: `com-${Date.now()}`,
      nombre: nuevoNombre.trim(),
      categoria: nuevaCategoria,
      zona: nuevaZona.trim(),
      especialidad: nuevaEspecialidad.trim() || "Especialidad tradicional local",
      comentario:
        nuevoComentario.trim() ||
        "Sugerido por usuario con correo verificado. Pendiente de validación de sellos.",
      autorNombre: usuario.nombre,
      autorRol: usuario.rol,
      enDirectorioOficial: false,
      formalidadMunicipal: false,
      votosEmails: [usuario.email],
      fecha: "Noviembre 2026",
    };

    guardarNegocios([nuevo, ...negocios]);
    setNuevoNombre("");
    setNuevaZona("");
    setNuevaEspecialidad("");
    setNuevoComentario("");
    setDeclaraFormalidad(false);
    setMostrarModalNuevo(false);
  };

  // Validación exclusiva de Moderadores
  const toggleSelloModerador = (
    negocioId: string,
    campo: "enDirectorioOficial" | "formalidadMunicipal"
  ) => {
    if (!esModerador) return;
    const actualizados = negocios.map((neg) =>
      neg.id === negocioId ? { ...neg, [campo]: !neg[campo] } : neg
    );
    guardarNegocios(actualizados);
  };

  // Sello Ícono con Tooltip
  const SelloIcono = ({
    idUnico,
    tipo,
  }: {
    idUnico: string;
    tipo: "dircetur" | "municipal" | "revision";
  }) => {
    const abierto = tooltipActivo === idUnico;

    const config = {
      dircetur: {
        titulo: "Directorio Oficial DIRCETUR / MINCETUR",
        descripcion:
          "Establecimiento registrado y categorizado en el padrón oficial de turismo.",
        clases: "bg-sky-100 text-sky-700 border-sky-300",
        icono: <ShieldCheck className="w-4 h-4" />,
      },
      municipal: {
        titulo: "Formalidad Municipal Verificada",
        descripcion:
          "Local verificado con Licencia de Funcionamiento Municipal y RUC activo en Caraz.",
        clases: "bg-emerald-100 text-emerald-700 border-emerald-300",
        icono: <CheckCircle2 className="w-4 h-4" />,
      },
      revision: {
        titulo: "En Revisión por el Equipo",
        descripcion:
          "Sugerencia reciente pendiente de validación en directorio oficial o licencia municipal.",
        clases: "bg-amber-100 text-amber-700 border-amber-300",
        icono: <Clock className="w-4 h-4" />,
      },
    }[tipo];

    return (
      <div
        className="relative inline-block group"
        onMouseEnter={() => setTooltipActivo(idUnico)}
        onMouseLeave={() => setTooltipActivo(null)}
      >
        <button
          type="button"
          onClick={() =>
            setTooltipActivo((prev) => (prev === idUnico ? null : idUnico))
          }
          aria-label={config.titulo}
          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform active:scale-95 ${config.clases}`}
        >
          {config.icono}
        </button>

        <div
          className={`absolute left-0 top-10 z-30 w-60 p-2.5 rounded-xl bg-slate-900 text-white text-xs shadow-xl pointer-events-none transition-opacity duration-150 ${
            abierto ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <p className="font-bold text-sky-300 mb-0.5">{config.titulo}</p>
          <p className="text-slate-200 text-[11px] leading-snug">
            {config.descripcion}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-10"
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest("button")) {
          setTooltipActivo(null);
        }
      }}
    >
      {/* Cabecera */}
      <div className="bg-white rounded-2xl border border-emerald-200 p-6 sm:p-8 mb-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-sky-500 via-white to-emerald-600" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Participación Validada por Correo Real
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1 mb-2">
              Directorio Comunitario de Caraz
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Consulta los sellos de respaldo de cada establecimiento. Para
              votar o sugerir un local nuevo verificamos tu correo mediante un{" "}
              <strong>enlace directo de acceso (Magic Link)</strong> (1 voto por
              cuenta).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            {usuario ? (
              <div
                className={`border rounded-xl p-3.5 text-xs ${
                  esModerador
                    ? "bg-sky-50 border-sky-300"
                    : "bg-emerald-50 border-emerald-200"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                    {usuario.nombre} •{" "}
                    <span
                      className={
                        esModerador ? "text-sky-700" : "text-emerald-700"
                      }
                    >
                      {usuario.rol}
                    </span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-slate-500 hover:text-red-600 underline"
                  >
                    Salir
                  </button>
                </div>
                <p className="text-slate-600 truncate">{usuario.email}</p>
              </div>
            ) : (
              <button
                onClick={() => {
                  setEnlaceEnviado(false);
                  setMostrarModalLogin(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition-colors shadow-sm"
              >
                <Lock className="w-4 h-4" />
                Verificar mi Correo
              </button>
            )}

            <button
              onClick={() => {
                if (usuario) {
                  setMostrarModalNuevo(true);
                } else {
                  setEnlaceEnviado(false);
                  setMostrarModalLogin(true);
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              Sugerir un Negocio Nuevo
            </button>
          </div>
        </div>

        {/* Leyenda de sellos */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <span className="font-bold text-slate-700">Leyenda de sellos:</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-700 inline-flex items-center justify-center">
              <ShieldCheck className="w-3 h-3" />
            </span>
            Directorio DIRCETUR / MINCETUR
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 inline-flex items-center justify-center">
              <CheckCircle2 className="w-3 h-3" />
            </span>
            Formalidad Municipal
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 inline-flex items-center justify-center">
              <Clock className="w-3 h-3" />
            </span>
            En revisión
          </span>
        </div>
      </div>

      {/* Barra de Búsqueda y Filtros */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-8 shadow-sm flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre, rubro (helados, vinos), calle o especialidad..."
            className="w-full pl-10 pr-8 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
          />
          {busqueda && (
            <button
              type="button"
              onClick={() => setBusqueda("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs">
            <Filter className="w-3.5 h-3.5 text-sky-600" />
            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value as Categoria)}
              className="bg-transparent font-semibold text-slate-700 focus:outline-none"
            >
              <option value="Todos">Todos los rubros</option>
              <option value="Helados">Helados</option>
              <option value="Manjar Blanco">Manjar Blanco</option>
              <option value="Pasteles">Pasteles</option>
              <option value="Vinos">Vinos y Bebidas</option>
              <option value="Comida Tradicional">Comida Tradicional</option>
            </select>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            <select
              value={filtroSello}
              onChange={(e) => setFiltroSello(e.target.value as FiltroSello)}
              className="bg-transparent font-semibold text-slate-700 focus:outline-none"
            >
              <option value="todos">Todos los sellos</option>
              <option value="dircetur">Sello DIRCETUR / MINCETUR</option>
              <option value="municipal">Sello Formalidad Municipal</option>
              <option value="revision">En revisión</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contador */}
      <div className="mb-4 text-xs text-slate-500 flex items-center justify-between">
        <span>
          Mostrando <strong>{negociosFiltrados.length}</strong> de{" "}
          {negocios.length} establecimientos registrados
        </span>
        {(busqueda ||
          filtroCategoria !== "Todos" ||
          filtroSello !== "todos") && (
          <button
            onClick={() => {
              setBusqueda("");
              setFiltroCategoria("Todos");
              setFiltroSello("todos");
            }}
            className="text-sky-700 font-semibold hover:underline"
          >
            Restablecer filtros
          </button>
        )}
      </div>

      {/* Grid de Negocios */}
      {negociosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {negociosFiltrados.map((neg) => {
            const yaVotado = usuario
              ? neg.votosEmails.includes(usuario.email)
              : false;
            const enRevision =
              !neg.enDirectorioOficial && !neg.formalidadMunicipal;

            return (
              <article
                key={neg.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      {neg.enDirectorioOficial && (
                        <SelloIcono
                          idUnico={`${neg.id}-dircetur`}
                          tipo="dircetur"
                        />
                      )}
                      {neg.formalidadMunicipal && (
                        <SelloIcono
                          idUnico={`${neg.id}-municipal`}
                          tipo="municipal"
                        />
                      )}
                      {enRevision && (
                        <SelloIcono
                          idUnico={`${neg.id}-revision`}
                          tipo="revision"
                        />
                      )}
                    </div>

                    <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100">
                      {neg.categoria}
                    </span>
                  </div>

                  <h2 className="font-serif text-xl font-bold text-slate-900 mb-1">
                    {neg.nombre}
                  </h2>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    {neg.zona}
                  </p>

                  <div className="bg-slate-50 rounded-xl p-3 mb-3 border border-slate-100">
                    <span className="text-[11px] uppercase font-bold text-slate-400 block">
                      Qué probar:
                    </span>
                    <span className="text-xs font-semibold text-slate-800">
                      {neg.especialidad}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    “{neg.comentario}”
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="text-[11px] text-slate-500">
                      Sugerido por <strong>{neg.autorNombre}</strong>
                      <span className="block text-emerald-700 font-medium">
                        {neg.autorRol}
                      </span>
                    </div>

                    <button
                      onClick={() => handleVotar(neg.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                        yaVotado
                          ? "bg-emerald-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-700 border border-slate-200"
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{neg.votosEmails.length}</span>
                      <span>{yaVotado ? "Recomendado" : "Recomendar"}</span>
                    </button>
                  </div>

                  {esModerador && (
                    <div className="mt-3 pt-3 border-t border-dashed border-sky-300 bg-sky-50/70 rounded-xl p-2.5">
                      <span className="text-[10px] font-bold uppercase text-sky-900 block mb-1.5">
                        Validación de Sellos ({usuario?.nombre}):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            toggleSelloModerador(neg.id, "enDirectorioOficial")
                          }
                          className={`px-2 py-1 rounded text-[11px] font-semibold border transition-colors ${
                            neg.enDirectorioOficial
                              ? "bg-sky-600 text-white border-sky-600"
                              : "bg-white text-slate-700 border-slate-300"
                          }`}
                        >
                          {neg.enDirectorioOficial
                            ? "✓ DIRCETUR"
                            : "+ DIRCETUR"}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            toggleSelloModerador(neg.id, "formalidadMunicipal")
                          }
                          className={`px-2 py-1 rounded text-[11px] font-semibold border transition-colors ${
                            neg.formalidadMunicipal
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-white text-slate-700 border-slate-300"
                          }`}
                        >
                          {neg.formalidadMunicipal
                            ? "✓ Municipal"
                            : "+ Municipal"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-14 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-600 font-medium mb-2">
            No se encontraron establecimientos con los filtros seleccionados.
          </p>
          <button
            onClick={() => {
              setBusqueda("");
              setFiltroCategoria("Todos");
              setFiltroSello("todos");
            }}
            className="text-sm text-sky-700 font-bold hover:underline"
          >
            Mostrar todos los negocios
          </button>
        </div>
      )}

      {/* MODAL 1: Magic Link (Enlace de verificación real al correo) */}
      {mostrarModalLogin && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-sky-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-sky-700 font-bold text-sm">
                <UserCheck className="w-5 h-5" />
                Verificación de Correo Real
              </div>
              <button
                onClick={() => setMostrarModalLogin(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!enlaceEnviado ? (
              <form onSubmit={handleEnviarMagicLink} className="space-y-3.5">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Ingresa tu correo real. Te enviaremos un{" "}
                  <strong>enlace directo de acceso (Sign in)</strong> para
                  desbloquear tu voto único y evitar cuentas inventadas.
                </p>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Correo electrónico real *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="tu.correo@gmail.com"
                      className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                {!(
                  loginEmail.trim().toLowerCase() in MODERADORES_AUTORIZADOS
                ) && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nombre o Alias público *
                      </label>
                      <input
                        type="text"
                        required
                        value={loginNombre}
                        onChange={(e) => setLoginNombre(e.target.value)}
                        placeholder="Ej. María G."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Perfil de visitante
                      </label>
                      <select
                        value={loginRol}
                        onChange={(e) =>
                          setLoginRol(
                            e.target.value as Exclude<
                              UsuarioSesion["rol"],
                              "Moderador"
                            >
                          )
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                      >
                        <option value="Turista">Turista / Visitante</option>
                        <option value="Guía Oficial">
                          Guía Oficial de Turismo
                        </option>
                        <option value="Vecino / Local">Vecino de Caraz</option>
                      </select>
                    </div>
                  </>
                )}

                {errorAuth && (
                  <p className="text-xs text-red-600 font-semibold">
                    {errorAuth}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={cargandoAuth}
                  className="w-full py-2.5 rounded-xl bg-sky-600 text-white font-bold text-sm hover:bg-sky-700 transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {cargandoAuth && <Loader2 className="w-4 h-4 animate-spin" />}
                  Enviar enlace de verificación
                </button>
              </form>
            ) : (
              <div className="space-y-4 text-center py-2">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <Mail className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900 text-base">
                  ¡Revisa tu bandeja de entrada!
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Enviamos un correo a <strong>{loginEmail}</strong>. Abre el
                  mensaje (revisa también Spam) y haz clic en{" "}
                  <strong>“Sign in”</strong> para activar tu sesión
                  automáticamente.
                </p>
                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href="https://mail.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                  >
                    Abrir Gmail <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setEnlaceEnviado(false)}
                    className="text-xs text-slate-500 hover:text-sky-700 underline"
                  >
                    Usar otro correo
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 2: Sugerir un Negocio Nuevo */}
      {mostrarModalNuevo && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-emerald-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-bold text-slate-900">
                Sugerir Establecimiento en Caraz
              </h3>
              <button
                onClick={() => setMostrarModalNuevo(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCrearNegocio} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nombre del establecimiento *
                </label>
                <input
                  type="text"
                  required
                  value={nuevoNombre}
                  onChange={(e) => setNuevoNombre(e.target.value)}
                  placeholder="Ej. Heladería Tradicional Huaylas"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Rubro / Categoría *
                  </label>
                  <select
                    value={nuevaCategoria}
                    onChange={(e) =>
                      setNuevaCategoria(
                        e.target.value as Exclude<Categoria, "Todos">
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="Helados">Helados Artesanales</option>
                    <option value="Manjar Blanco">Manjar Blanco / Dulces</option>
                    <option value="Pasteles">Pasteles / Panadería</option>
                    <option value="Vinos">Vinos y Macerados</option>
                    <option value="Comida Tradicional">Comida Tradicional</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Dirección o Zona referencial *
                  </label>
                  <input
                    type="text"
                    required
                    value={nuevaZona}
                    onChange={(e) => setNuevaZona(e.target.value)}
                    placeholder="Ej. Jr. Sucre cuadra 2"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Producto o plato recomendado *
                </label>
                <input
                  type="text"
                  required
                  value={nuevaEspecialidad}
                  onChange={(e) => setNuevaEspecialidad(e.target.value)}
                  placeholder="Ej. Helado de lúcuma y manjar blanco"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Breve reseña de atención e higiene
                </label>
                <textarea
                  rows={2}
                  value={nuevoComentario}
                  onChange={(e) => setNuevoComentario(e.target.value)}
                  placeholder="Describe tu experiencia como visitante..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={declaraFormalidad}
                  onChange={(e) => setDeclaraFormalidad(e.target.checked)}
                  className="mt-0.5 rounded text-emerald-600"
                />
                <span>
                  Confirmo que es un local con atención formal al público. Al
                  enviarse iniciará con el sello <strong>En revisión</strong>{" "}
                  hasta ser validado por el equipo moderador.
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition-colors"
              >
                Publicar sugerencia
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}