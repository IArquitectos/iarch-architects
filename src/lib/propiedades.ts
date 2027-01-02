// Estructura de portal: las propiedades viven en una base de datos Postgres
// (Neon) y el sitio las lee con funciones de servidor de TanStack Start.
// La lista llega sin la galería completa (solo la foto principal); la galería
// de cada ficha se pide bajo demanda con getGaleria para no inflar la página.
import { createServerFn } from "@tanstack/react-start";
import { neon } from "@neondatabase/serverless";

export type Property = {
  id: string;
  operacion: string;
  img: string;
  name: string;
  loc: string;
  detail: string;
  price: string;
  ficha: string;
  mapa: string;
  direccion?: string;
  tipo: string;
  specs: [string, string][];
  descripcion: string;
  galeria?: string[];
  precioNum: number;
  credito?: string;
  gastosNum?: number;
  lat?: number;
  lng?: number;
  comision?: number;
  estado: string;
  municipio: string;
  recamaras?: number;
  banos?: number;
  construccion?: number;
  terrenoM2?: number;
  estac?: number;
};

export const idDe = (p: Property) => {
  if (p.id) return p.id;
  const m = p.ficha.match(/(\d{5,})/);
  return m ? m[1] : p.name;
};

// Orden por defecto (regla de Ivan, 1 ene 2027): primero las de 4.5% de comision
// (siempre hay pocas, sin importar el precio); despues las de $1,500,000 o menos
// por ganancia (precio x % de comision) y al final el resto tambien por ganancia.
// De desempate en cada grupo, el precio mayor.
const grupoOrden = (p: Property) => ((p.comision ?? 0) >= 4.5 ? 0 : p.precioNum <= 1500000 ? 1 : 2);

export function ordenarPropiedades(lista: Property[]): Property[] {
  return [...lista].sort((a, b) => {
    const ga = grupoOrden(a);
    const gb = grupoOrden(b);
    if (ga !== gb) return ga - gb;
    const pa = a.precioNum * (a.comision ?? 0);
    const pb = b.precioNum * (b.comision ?? 0);
    if (pb !== pa) return pb - pa;
    return b.precioNum - a.precioNum;
  });
}

// ¿La visita viene por llaveenmano.mx? Ese dominio muestra solo el catálogo,
// sin menú al resto del sitio (decisión de Ivan, 1 ene 2027).
export const getEsLlave = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { getRequestHeader } = await import("@tanstack/react-start/server");
    const host = getRequestHeader("host") ?? "";
    return host.includes("llaveenmano.mx");
  } catch {
    return false;
  }
});

function sqlDe() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL no está configurada");
  return neon(url);
}

type Fila = Record<string, unknown>;

const num = (v: unknown) => (v == null ? undefined : Number(v));

function aPropiedad(r: Fila): Property {
  const p: Property = {
    img: String(r.img),
    name: String(r.name),
    loc: String(r.loc),
    detail: String(r.detail),
    price: String(r.price),
    ficha: String(r.ficha),
    mapa: String(r.mapa),
    tipo: String(r.tipo),
    specs: (typeof r.specs === "string" ? JSON.parse(r.specs) : r.specs) as [string, string][],
    descripcion: r.descripcion != null ? String(r.descripcion) : "",
    precioNum: Number(r.precio_num),
    estado: String(r.estado),
    municipio: String(r.municipio),
    id: String(r.id_ficha),
    operacion: r.operacion != null ? String(r.operacion) : "venta",
  };
  if (r.direccion != null) p.direccion = String(r.direccion);
  if (r.credito != null) p.credito = String(r.credito);
  const gastos = num(r.gastos_num);
  if (gastos !== undefined) p.gastosNum = gastos;
  const comision = num(r.comision);
  if (comision !== undefined) p.comision = comision;
  const lat = num(r.lat);
  if (lat !== undefined) p.lat = lat;
  const lng = num(r.lng);
  if (lng !== undefined) p.lng = lng;
  const recamaras = num(r.recamaras);
  if (recamaras !== undefined) p.recamaras = recamaras;
  const banos = num(r.banos);
  if (banos !== undefined) p.banos = banos;
  const construccion = num(r.construccion);
  if (construccion !== undefined) p.construccion = construccion;
  const terrenoM2 = num(r.terreno_m2);
  if (terrenoM2 !== undefined) p.terrenoM2 = terrenoM2;
  const estac = num(r.estac);
  if (estac !== undefined) p.estac = estac;
  return p;
}

export const getPropiedades = createServerFn({ method: "GET" }).handler(async () => {
  const sql = sqlDe();
  // Sin `descripcion`: es texto largo y solo se usa en la ficha abierta;
  // se pide bajo demanda con getDetalle para que la lista cargue rápido.
  const filas = await sql`
    SELECT id_ficha, name, loc, detail, price, precio_num, ficha, mapa, direccion,
           tipo, specs, credito, gastos_num, comision, estado, municipio,
           recamaras, banos, construccion, terreno_m2, estac, lat, lng, img, operacion
    FROM propiedades
    ORDER BY orden ASC
  `;
  return (filas as Fila[]).map(aPropiedad);
});

export const getDetalle = createServerFn({ method: "GET" })
  .validator((d: string) => d)
  .handler(async ({ data }) => {
    const sql = sqlDe();
    const filas = await sql`SELECT galeria, descripcion, specs, mapa FROM propiedades WHERE id_ficha = ${data}`;
    if (!filas.length) return { galeria: [] as string[], descripcion: "", specs: [] as [string, string][], mapa: "" };
    const f = filas[0] as Fila;
    const g = f.galeria;
    const s = f.specs;
    return {
      galeria: (typeof g === "string" ? JSON.parse(g) : (g ?? [])) as string[],
      descripcion: f.descripcion != null ? String(f.descripcion) : "",
      specs: (typeof s === "string" ? JSON.parse(s) : (s ?? [])) as [string, string][],
      mapa: f.mapa != null ? String(f.mapa) : "",
    };
  });

export const getGaleria = createServerFn({ method: "GET" })
  .validator((d: string) => d)
  .handler(async ({ data }) => {
    const sql = sqlDe();
    const filas = await sql`SELECT galeria FROM propiedades WHERE id_ficha = ${data}`;
    if (!filas.length) return [] as string[];
    const g = (filas[0] as Fila).galeria;
    return (typeof g === "string" ? JSON.parse(g) : g) as string[];
  });
