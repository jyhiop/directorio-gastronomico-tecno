export type Categoria =
  | "Todos"
  | "Helados"
  | "Manjar Blanco"
  | "Pasteles"
  | "Vinos"
  | "Comida Tradicional";

export interface ItemGastronomico {
  id: string;
  nombre: string;
  categoria: Exclude<Categoria, "Todos">;
  subtitulo: string;
  descripcion: string;
  insumosClave: string[];
  dondeEncontrar: string;
  destacado?: boolean;
}

export interface NegocioComunidad {
  id: string;
  nombre: string;
  categoria: Exclude<Categoria, "Todos">;
  zona: string;
  especialidad: string;
  comentario: string;
  autorNombre: string;
  autorRol: "Turista" | "Guía Oficial" | "Vecino / Local" | "Moderador";
  enDirectorioOficial: boolean; // Sello 1: DIRCETUR / MINCETUR
  formalidadMunicipal: boolean; // Sello 2: Licencia Municipal / RUC
  votosEmails: string[];
  fecha: string;
}

export const CATALOGO_CARAZ: ItemGastronomico[] = [
  // HELADOS
  {
    id: "helados-artesanales",
    nombre: "Helados Artesanales de Fruta Natural",
    categoria: "Helados",
    subtitulo: "Tradición refrescante del Callejón de Huaylas",
    descripcion:
      "Elaborados artesanalmente con frutas frescas del valle y leche pura de la cuenca de Huaylas. Parada clásica tras retornar de Laguna Parón o el Cañón del Pato.",
    insumosClave: ["Lúcuma", "Chirimoya", "Fresa del valle", "Leche fresca"],
    dondeEncontrar: "Heladerías tradicionales alrededor de la Plaza de Armas de Caraz.",
    destacado: true,
  },
  {
    id: "helado-manjar-queso",
    nombre: "Helado de Manjar Blanco y Queso",
    categoria: "Helados",
    subtitulo: "Fusión de la dulcería caracina",
    descripcion:
      "Combina la cremosidad del auténtico manjar blanco de olla con notas lácteas andinas, logrando un postre emblemático de identidad local.",
    insumosClave: ["Manjar blanco caracino", "Leche entera", "Queso fresco"],
    dondeEncontrar: "Heladerías y dulcerías del centro histórico de Caraz.",
  },

  // MANJAR BLANCO
  {
    id: "manjar-blanco-tradicional",
    nombre: "Manjar Blanco Caracino",
    categoria: "Manjar Blanco",
    subtitulo: "El emblema que dio origen a 'Caraz Dulzura'",
    descripcion:
      "Cocido lentamente en paila a base de leche fresca y azúcar hasta alcanzar su textura y color acaramelado característico. Se presenta en envases tradicionales.",
    insumosClave: ["Leche fresca de Huaylas", "Azúcar", "Canela en rama"],
    dondeEncontrar: "Dulcerías tradicionales en Jr. Daniel Villar, Jr. Sucre y Plaza de Armas.",
    destacado: true,
  },
  {
    id: "dulce-chiclayo",
    nombre: "Dulce de Chiclayo (Calabaza)",
    categoria: "Manjar Blanco",
    subtitulo: "Dulcería tradicional de olla",
    descripcion:
      "Postre ancestral preparado con calabaza andina madura cocida con chancaca, canela y clavo de olor, muy apreciado en ferias y festividades.",
    insumosClave: ["Chiclayo andino", "Chancaca", "Clavo de olor", "Canela"],
    dondeEncontrar: "Feria dominical, mercado central y dulcerías típicas.",
  },

  // PASTELES
  {
    id: "alfajores-pasteleria",
    nombre: "Alfajores de Manjar y Pastelería Local",
    categoria: "Pasteles",
    subtitulo: "Horneado artesanal con relleno tradicional",
    descripcion:
      "Galletas suaves horneadas artesanalmente rellenas con abundante manjar blanco caracino, acompañadas de bizcochos y empanadas dulces.",
    insumosClave: ["Harina de trigo", "Mantequilla", "Manjar blanco caracino", "Anís"],
    dondeEncontrar: "Panaderías y pastelerías tradicionales del centro de Caraz.",
  },
  {
    id: "humitas-bollos",
    nombre: "Humitas Dulces y Panes de Maíz",
    categoria: "Pasteles",
    subtitulo: "Amasijos tradicionales de la sierra ancashina",
    descripcion:
      "Masa de choclo tierno molido con pasas, anís y queso fresco, envuelta en pancas de maíz y cocida al vapor.",
    insumosClave: ["Choclo fresco", "Pasas", "Queso fresco", "Anís en grano"],
    dondeEncontrar: "Cafeterías locales y puestos tradicionales del Mercado Central.",
  },

  // VINOS Y BEBIDAS
  {
    id: "vinos-macerados-valle",
    nombre: "Vinos Artesanales y Macerados del Valle",
    categoria: "Vinos",
    subtitulo: "Producción vitivinícola y macerados de fruta",
    descripcion:
      "Vinos semisecos y macerados elaborados en bodegas locales con uvas del valle interandino y frutas aromáticas como sauco, zarzamora y aguaymanto.",
    insumosClave: ["Uva del valle", "Sauco", "Zarzamora silvestre", "Aguaymanto"],
    dondeEncontrar: "Bodegas artesanales, tiendas regionales y restobares locales.",
    destacado: true,
  },
  {
    id: "chicha-de-jora",
    nombre: "Chicha de Jora Tradicional",
    categoria: "Vinos",
    subtitulo: "Bebida ancestral de acompañamiento gastronómico",
    descripcion:
      "Fermentado tradicional de maíz germinado (jora) madurado en vasijas de barro, ideal para acompañar el picante de cuy y el Chochorrón.",
    insumosClave: ["Maíz de jora", "Chancaca", "Hierbas aromáticas"],
    dondeEncontrar: "Recreos campestres y picanterías en los alrededores de Caraz.",
  },

  // COMIDA TRADICIONAL
  {
    id: "picante-de-cuy",
    nombre: "Picante de Cuy al Estilo Huaylas",
    categoria: "Comida Tradicional",
    subtitulo: "Plato bandera de las celebraciones caracinas",
    descripcion:
      "Cuy dorado crocante servido con aderezo tradicional de ají panca, maní tostado, papas nativas y salsa criolla.",
    insumosClave: ["Cuy local", "Ají panca", "Maní molido", "Papa nativa", "Huacatay"],
    dondeEncontrar: "Recreos campestres y restaurantes de comida típica en Caraz.",
    destacado: true,
  },
  {
    id: "llunca-cashqui",
    nombre: "Llunca Cashqui con Gallina de Chacra",
    categoria: "Comida Tradicional",
    subtitulo: "Sopa reconfortante de trigo resbalado",
    descripcion:
      "Caldo sustancioso preparado con trigo pelado (llunca), presas de gallina criolla, papas amarillas y hierbas aromáticas andinas. Recomendado para aclimatación.",
    insumosClave: ["Trigo pelado (llunca)", "Gallina criolla", "Papa amarilla", "Chincho"],
    dondeEncontrar: "Restaurantes tradicionales y mercado gastronómico desde temprano.",
  },
  {
    id: "ceviche-de-tarwi",
    nombre: "Ceviche de Tarwi (Chocho)",
    categoria: "Comida Tradicional",
    subtitulo: "Superalimento andino fresco y nutritivo",
    descripcion:
      "Leguminosa andina desamargada mezclada con jugo de limón, cebolla roja, ají limo, culantro y cancha serrana.",
    insumosClave: ["Tarwi / Chocho", "Limón", "Cebolla roja", "Cancha serrana"],
    dondeEncontrar: "Plazas, mercados y restaurantes de gastronomía regional.",
  },
  {
    id: "chochorron",
    nombre: "Chochorrón (Chicharrón con Tarwi / Mote)",
    categoria: "Comida Tradicional",
    subtitulo: "Especialidad crocante de fin de semana",
    descripcion:
      "Trozos de cerdo dorados en su propia manteca acompañados de tarwi (chocho) sazonado, maíz mote, papas doradas y salsa criolla.",
    insumosClave: ["Carne de cerdo", "Tarwi (chocho)", "Maíz mote", "Hierbabuena"],
    dondeEncontrar: "Recreos campestres y chicharronerías tradicionales de Caraz.",
    destacado: true,
  },
];

export const NEGOCIOS_COMUNIDAD_INICIALES: NegocioComunidad[] = [
  {
    id: "com-1",
    nombre: "Recreo Campestre Tradicional (Zona Yuracoto)",
    categoria: "Comida Tradicional",
    zona: "Carretera Central Caraz – Huallanca Km 03",
    especialidad: "Picante de cuy, Chochorrón y chicha de jora",
    comentario:
      "Cuenta con categorización vigente de Restaurante (1 Tenedor) registrada en el directorio oficial y licencia municipal activa.",
    autorNombre: "Jonathan B.",
    autorRol: "Moderador",
    enDirectorioOficial: true,
    formalidadMunicipal: true,
    votosEmails: [
      "guia1@caraz.pe",
      "turista.lima@gmail.com",
      "ancash.travel@gmail.com",
    ],
    fecha: "Noviembre 2026",
  },
  {
    id: "com-2",
    nombre: "Heladería Artesanal del Portal",
    categoria: "Helados",
    zona: "Perímetro Plaza de Armas – Caraz",
    especialidad: "Helado de lúcuma, chirimoya y manjar blanco",
    comentario:
      "Fruta natural de temporada, local limpio con licencia de funcionamiento municipal y emisión de comprobante.",
    autorNombre: "Carlos M.",
    autorRol: "Turista",
    enDirectorioOficial: false,
    formalidadMunicipal: true,
    votosEmails: ["carlos.m@gmail.com", "elena.v@hotmail.com"],
    fecha: "Noviembre 2026",
  },
  {
    id: "com-3",
    nombre: "Dulcería & Bodega del Valle",
    categoria: "Manjar Blanco",
    zona: "Jr. Daniel Villar – Centro de Caraz",
    especialidad: "Manjar blanco en pote tradicional y macerado de sauco",
    comentario:
      "Excelente atención al visitante y degustación gratuita antes de comprar recuerdos gastronómicos.",
    autorNombre: "Lucía R.",
    autorRol: "Vecino / Local",
    enDirectorioOficial: false,
    formalidadMunicipal: false,
    votosEmails: ["lucia.caraz@gmail.com"],
    fecha: "Noviembre 2026",
  },
];