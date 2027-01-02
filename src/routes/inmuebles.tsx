import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Bath, BedDouble, Building2, Car, ChevronDown, ChevronLeft, ChevronRight, Heart, History, LandPlot, List, Map, MapPin, Navigation, Ruler, Search, Share2, SlidersHorizontal, Tag, User, X } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { MapaInmuebles } from "../components/MapaInmuebles";
import { TarjetaMovil } from "../components/TarjetaMovil";
import { getDetalle, getEsLlave, ordenarPropiedades, idDe, type Property } from "../lib/propiedades";
import catalogoJson from "../data/catalogo.json";
import { logoLlave } from "../data/logo-llave";
import { faviconLlave } from "../data/favicon-llave";

// Copia estatica del catalogo (generada desde Neon con generar-catalogo.js):
// la pagina ya no consulta la base en cada visita; la ficha pide su detalle
// (galeria, descripcion, specs y mapa) bajo demanda con getDetalle.
const catalogo = catalogoJson as unknown as Property[];

export const Route = createFileRoute("/inmuebles")({
  head: () => ({
    meta: [
      { title: "Inmuebles — Grupo Inmobiliario Mx" },
      { name: "description", content: "Casas y departamentos en venta en la Zona Metropolitana de Guadalajara: Zapopan, Tonalá, Tlajomulco y El Salto." },
      { property: "og:title", content: "Inmuebles — Grupo Inmobiliario Mx" },
      { property: "og:url", content: "/inmuebles" },
    ],
    links: [{ rel: "canonical", href: "/inmuebles" }],
  }),
  loader: async () => ({ propiedades: catalogo, esLlave: await getEsLlave() }),
  component: Inmuebles,
});

const WHATSAPP = "https://wa.me/message/TUG6HYDJNVFVE1";

// Las propiedades sin foto (preventa) guardan la marca «logo-llave» y se
// muestran con la imagen de Llave en Mano, como pidió Ivan.
const imgDe = (src: string) => (src === "logo-llave" ? logoLlave : src);
const normalizar = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// El icono de pin abre SOLO la ubicación del lugar; el botón «Cómo llegar» abre la ruta.
function paramDe(url: string, param: string): string | null {
  try {
    return new URL(url).searchParams.get(param);
  } catch {
    return null;
  }
}

function urlUbicacion(p: Property): string {
  if (p.lat && p.lng) return `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;
  if (p.mapa) {
    if (p.mapa.includes("/maps/search/")) return p.mapa;
    const dest = paramDe(p.mapa, "destination");
    if (dest) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest)}`;
    return p.mapa;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name}, ${p.loc}`)}`;
}

function urlComoLlegar(p: Property): string {
  if (p.mapa) {
    if (p.mapa.includes("/maps/dir/")) return p.mapa;
    const q = paramDe(p.mapa, "query");
    if (q) return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
    return p.mapa;
  }
  if (p.lat && p.lng) return `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${p.name}, ${p.loc}`)}`;
}

const categories = ["Todos", "Casas", "Departamentos", "Terrenos", "Oportunidad"] as const;

const creditosAceptados = ["Infonavit", "Bancario", "Recursos propios", "Contado"] as const;

function aceptaCredito(p: Property, sel: string): boolean {
  const c = (p.credito ?? "").toLowerCase();
  if (!c) return false;
  if (sel === "Infonavit") return c.includes("infonavit");
  if (sel === "Bancario") return c.includes("bancario");
  if (sel === "Recursos propios") return c.includes("recurso");
  // Contado: solo recursos propios, sin ningún crédito
  return (
    c.includes("recurso") &&
    !["infonavit", "bancario", "cofinavit", "fovissste", "ipejal", "habicredit"].some((t) => c.includes(t))
  );
}

const precioRangos = [
  { label: "Hasta $750,000", test: (n: number) => n <= 750000 },
  { label: "$750,001 a $1,000,000", test: (n: number) => n > 750000 && n <= 1000000 },
  { label: "Más de $1,000,000", test: (n: number) => n > 1000000 },
] as const;

const construccionRangos = [
  { label: "Hasta 50 m²", test: (n: number) => n <= 50 },
  { label: "Más de 50 m²", test: (n: number) => n > 50 },
] as const;

const terrenoRangos = [
  { label: "Hasta 60 m²", test: (n: number) => n <= 60 },
  { label: "61 a 100 m²", test: (n: number) => n > 60 && n <= 100 },
  { label: "Más de 100 m²", test: (n: number) => n > 100 },
] as const;

function Inmuebles() {
  const { propiedades: datos, esLlave } = Route.useLoaderData();
  const properties = useMemo(() => ordenarPropiedades(datos), [datos]);
  const [cat, setCat] = useState<(typeof categories)[number]>("Todos");
  const [filtrosMovil, setFiltrosMovil] = useState(false);
  const [arrastreFiltros, setArrastreFiltros] = useState(0);
  const [nivelHoja, setNivelHoja] = useState(1);
  const [hojaPx, setHojaPx] = useState<number | null>(null);
  const refCabHoja = useRef<HTMLDivElement | null>(null);
  const [altoMinHoja, setAltoMinHoja] = useState(76);
  // La posición baja de la hoja mide exactamente su franja («En venta»):
  // ni un pedazo de la primera tarjeta se asoma debajo.
  useEffect(() => {
    const medir = () => { const h = refCabHoja.current?.offsetHeight; if (h && h > 40) setAltoMinHoja(h); };
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [list.length, cat]);
  const arrastreHoja = useRef<{ y: number; h: number } | null>(null);
  const refZona = useRef<HTMLDivElement>(null);
  const refHoja = useRef<HTMLDivElement>(null);
  const [zonaAlto, setZonaAlto] = useState<number | null>(null);
  const arrastreInicio = useRef(0);
  const cerrarFiltros = () => { setFiltrosMovil(false); setArrastreFiltros(0); };
  // Con la hoja de filtros abierta, el fondo no se mueve.
  useEffect(() => {
    if (!filtrosMovil) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [filtrosMovil]);
  const [vistaMapa, setVistaMapa] = useState(false);
  const [selected, setSelected] = useState<Property | null>(null);
  const [fotoIdx, setFotoIdx] = useState(0);
  const fotoTouch = useRef({ x: 0, y: 0 });
  const fotosPrecargadas = useRef<Set<string>>(new Set());
  // Precarga una foto para que al deslizar ya esté lista y no se vea el
  // retraso de descarga al cambiar.
  const precargarFoto = (src: string) => {
    if (!src || fotosPrecargadas.current.has(src)) return;
    fotosPrecargadas.current.add(src);
    const im = new Image();
    im.src = src;
  };
  const [galeriaSel, setGaleriaSel] = useState<string[] | null>(null);
  const [descSel, setDescSel] = useState("");
  const [specsSel, setSpecsSel] = useState<[string, string][] | null>(null);
  const [mapaSel, setMapaSel] = useState("");
  const [visibles, setVisibles] = useState(48);
  const [fEstado, setFEstado] = useState<string[]>([]);
  const [fMuni, setFMuni] = useState<string[]>([]);
  const [fPrecio, setFPrecio] = useState<number[]>([]);
  const [fRec, setFRec] = useState<number[]>([]);
  const [fBanos, setFBanos] = useState<number[]>([]);
  const [fConst, setFConst] = useState<number[]>([]);
  const [fTerr, setFTerr] = useState<number[]>([]);
  const [fEstac, setFEstac] = useState<number[]>([]);
  const [fCredito, setFCredito] = useState<string | null>(null);
  const [openSec, setOpenSec] = useState<string[]>([]);
  const [favs, setFavs] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("lm-favoritos") || "[]") as string[];
    } catch {
      return [];
    }
  });
  const [soloFavs, setSoloFavs] = useState(false);
  const [op, setOp] = useState<"venta" | "renta" | "preventa">("venta");
  const [texto, setTexto] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [busco, setBusco] = useState(false);
  const [cercaDeMi, setCercaDeMi] = useState<{ lat: number; lng: number } | null>(null);
  const [panelBusqueda, setPanelBusqueda] = useState(false);
  const [errorUbic, setErrorUbic] = useState("");
  const [recientes, setRecientes] = useState<{ t: string; op: string; cat: string }[]>(() => {
    try {
      const g = JSON.parse(localStorage.getItem("lm-busquedas") || "[]");
      return Array.isArray(g) ? g.filter((r) => r && typeof r.t === "string") : [];
    } catch { return []; }
  });
  const registrarBusqueda = (t: string) => {
    const termino = t.trim();
    if (!termino) return;
    setRecientes((prev) => {
      const next = [{ t: termino, op, cat }, ...prev.filter((r) => r.t.toLowerCase() !== termino.toLowerCase())].slice(0, 10);
      try { localStorage.setItem("lm-busquedas", JSON.stringify(next)); } catch { /* sin almacenamiento */ }
      return next;
    });
  };
  const aplicarReciente = (r: { t: string; op: string; cat: string }) => {
    setTexto(r.t);
    setBusqueda(r.t);
    if (r.op === "venta" || r.op === "renta" || r.op === "preventa") setOp(r.op as typeof op);
    if ((categories as readonly string[]).includes(r.cat)) setCat(r.cat as (typeof categories)[number]);
    setCercaDeMi(null);
    setPanelBusqueda(false);
  };
  const borrarBusquedas = () => {
    setRecientes([]);
    try { localStorage.removeItem("lm-busquedas"); } catch { /* sin almacenamiento */ }
  };
  const [sesionAbierta, setSesionAbierta] = useState(false);
  const empujeRef = useRef(false);
  // La página pide la ubicación y el celular muestra el permiso; al aceptar,
  // los resultados se ordenan por cercanía a ese punto.
  const pedirUbicacion = () => {
    setErrorUbic("");
    if (!("geolocation" in navigator)) {
      setErrorUbic("Tu navegador no permite compartir la ubicación.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCercaDeMi({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setPanelBusqueda(false);
      },
      () => setErrorUbic("No se pudo obtener tu ubicación. Revisa el permiso del navegador."),
      { timeout: 10000, maximumAge: 600000 }
    );
  };
  const ejecutarBusqueda = () => {
    setBusqueda(texto.trim());
    registrarBusqueda(texto);
    if (esLlave) {
      setRegreso(false);
      setBusco(true);
      if (!empujeRef.current) {
        history.pushState({ lmVista: "resultados" }, "");
        empujeRef.current = true;
      }
      setTimeout(() => window.scrollTo({ top: 0 }), 60);
    } else {
      setTimeout(() => document.getElementById("resultados")?.scrollIntoView({ behavior: "smooth" }), 90);
    }
  };
  const [regreso, setRegreso] = useState(false);
  const inicioX = useRef<number | null>(null);
  const volver = () => {
    if (esLlave && empujeRef.current) {
      history.back();
      return;
    }
    setSelected(null);
    setBusco(false);
    setRegreso(true);
    window.scrollTo({ top: 0 });
  };
  const irInicio = () => {
    setSelected(null);
    limpiar();
    setOp("venta");
    setCat("Todos");
    setSoloFavs(false);
    setCercaDeMi(null);
    setPanelBusqueda(false);
    setVistaMapa(false);
    setBusco(false);
    setRegreso(true);
    if (empujeRef.current) {
      history.replaceState({}, "");
      empujeRef.current = false;
    }
    window.scrollTo({ top: 0 });
  };
  const irFavoritos = () => {
    setSelected(null);
    setSoloFavs(true);
    setVistaMapa(false);
    setRegreso(false);
    setBusco(true);
    if (!empujeRef.current) {
      history.pushState({ lmVista: "resultados" }, "");
      empujeRef.current = true;
    }
    window.scrollTo({ top: 0 });
  };
  // En llaveenmano.mx, el gesto/botón de «atrás» del navegador debe regresar
  // al buscador, no salir del sitio: Buscar empuja un paso en el historial
  // y aquí se atiende ese regreso.
  useEffect(() => {
    if (!esLlave) return;
    const alCambiar = (e: PopStateEvent) => {
      const st = (e.state || history.state) as { lmVista?: string } | null;
      if (st && st.lmVista === "resultados") {
        empujeRef.current = true;
        setBusco(true);
      } else {
        empujeRef.current = false;
        setSelected(null);
        setSoloFavs(false);
        setCercaDeMi(null);
        setPanelBusqueda(false);
        setBusco(false);
        setRegreso(true);
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener("popstate", alCambiar);
    return () => window.removeEventListener("popstate", alCambiar);
  }, [esLlave]);
  // Toque/clic en el logo o la palabra «Llave en Mano»: volver a la pantalla
  // de inicio desde donde sea (resultados o ficha abierta), todo limpio.
  useEffect(() => {
    if (!esLlave) return;
    const alInicio = () => irInicio();
    window.addEventListener("lm-inicio", alInicio);
    return () => window.removeEventListener("lm-inicio", alInicio);
  }, [esLlave]);
  // En resultados (celular), el encabezado de marca se oculta y en su lugar
  // va la barra compacta de búsqueda con botón de filtros.
  useEffect(() => {
    if (!esLlave) return;
    document.body.classList.toggle("lm-resultados", busco || !!selected);
    return () => { document.body.classList.remove("lm-resultados"); };
  }, [esLlave, busco, selected]);
  useEffect(() => {
    try {
      localStorage.setItem("lm-favoritos", JSON.stringify(favs));
    } catch {}
  }, [favs]);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("ficha");
    if (q) {
      const p = properties.find((x) => idDe(x) === q);
      if (p) {
        setSelected(p);
        setBusco(true);
        setTimeout(() => document.getElementById("resultados")?.scrollIntoView({ behavior: "smooth" }), 120);
      }
    }
  }, []);
  useEffect(() => {
    setGaleriaSel(null);
    setDescSel("");
    setSpecsSel(null);
    setMapaSel("");
    if (!selected) return;
    let vivo = true;
    getDetalle({ data: idDe(selected) })
      .then((d) => {
        if (!vivo || !d) return;
        if (d.galeria && d.galeria.length > 0) setGaleriaSel(d.galeria);
        if (d.descripcion) setDescSel(d.descripcion);
        if (d.specs && d.specs.length > 0) setSpecsSel(d.specs);
        if (d.mapa) setMapaSel(d.mapa);
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, [selected]);
  // Mantén precargadas la foto anterior y la siguiente de la galería abierta.
  useEffect(() => {
    if (!galeriaSel || galeriaSel.length === 0) return;
    const lista = galeriaSel.map(imgDe);
    precargarFoto(lista[fotoIdx + 1]);
    precargarFoto(lista[fotoIdx - 1]);
    precargarFoto(lista[fotoIdx + 2]);
  }, [galeriaSel, fotoIdx]);
  const toggleFav = (p: Property) => {
    const id = idDe(p);
    setFavs(favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]);
  };
  const compartir = async (p: Property) => {
    const url = `${window.location.origin}/inmuebles?ficha=${idDe(p)}`;
    const texto = `${p.name} — ${p.price} — ${p.loc}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: p.name, text: texto, url });
      } catch {}
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${texto}: ${url}`)}`, "_blank");
    }
  };

  const toggleIn = (arr: string[], v: string, set: (x: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const toggleN = (arr: number[], v: number, set: (x: number[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const toggleSec = (s: string) => setOpenSec(openSec.includes(s) ? openSec.filter((x) => x !== s) : [...openSec, s]);

  const propsOp = properties.filter((p) => (p.operacion || "venta") === op);
  const estados = [...new Set(propsOp.map((p) => p.estado))];
  const municipios = [...new Set(propsOp.map((p) => p.municipio))];
  // Recámaras, baños y estacionamiento: la lista llega hasta el valor máximo
  // que exista hoy en el catálogo de la operación activa. Si entra una
  // propiedad con un valor mayor, la lista crece; si sale, se regresa.
  const maxRec = Math.max(0, ...propsOp.map((p) => p.recamaras ?? 0));
  const maxBanos = Math.max(0, ...propsOp.map((p) => p.banos ?? 0));
  const maxEstac = Math.max(0, ...propsOp.map((p) => p.estac ?? 0));
  const rangoHasta = (max: number) => Array.from({ length: max }, (_, i) => i + 1);
  const recOpts = rangoHasta(maxRec);
  const banosOpts = rangoHasta(maxBanos);
  const estacOpts = rangoHasta(maxEstac);
  useEffect(() => {
    setFRec((prev) => prev.filter((n) => n <= maxRec));
    setFBanos((prev) => prev.filter((n) => n <= maxBanos));
    setFEstac((prev) => prev.filter((n) => n <= maxEstac));
  }, [maxRec, maxBanos, maxEstac]);

  const numFiltros = fEstado.length + fMuni.length + fPrecio.length + fRec.length + fBanos.length + fConst.length + fTerr.length + fEstac.length;
  const hayFiltros = numFiltros > 0 || busqueda !== "" || fCredito !== null;
  const limpiar = () => { setFEstado([]); setFMuni([]); setFPrecio([]); setFRec([]); setFBanos([]); setFConst([]); setFTerr([]); setFEstac([]); setFCredito(null); setBusqueda(""); setTexto(""); };

  const base = useMemo(
    () =>
      cat === "Todos"
        ? propsOp
        : cat === "Oportunidad"
          ? []
          : propsOp.filter((p) => p.tipo === cat),
    [propsOp, cat]
  );
  const list = useMemo(() => base.filter((p) => {
    if (fCredito && op === "venta" && !aceptaCredito(p, fCredito)) return false;
    if (soloFavs && !favs.includes(idDe(p))) return false;
    if (busqueda) {
      const q = normalizar(busqueda);
      const t = normalizar(`${p.name} ${p.loc} ${p.municipio} ${p.estado} ${p.direccion ?? ""}`);
      if (!t.includes(q)) return false;
    }
    if (fEstado.length && !fEstado.includes(p.estado)) return false;
    if (fMuni.length && !fMuni.includes(p.municipio)) return false;
    if (fPrecio.length && !fPrecio.some((i) => precioRangos[i].test(p.precioNum))) return false;
    if (fRec.length && (p.recamaras == null || !fRec.includes(p.recamaras))) return false;
    if (fBanos.length && (p.banos == null || !fBanos.includes(p.banos))) return false;
    if (fConst.length && (p.construccion == null || !fConst.some((i) => construccionRangos[i].test(p.construccion!)))) return false;
    if (fTerr.length && (p.terrenoM2 == null || !fTerr.some((i) => terrenoRangos[i].test(p.terrenoM2!)))) return false;
    if (fEstac.length && (p.estac == null || !fEstac.includes(p.estac))) return false;
    return true;
  }), [base, soloFavs, favs, busqueda, fEstado, fMuni, fPrecio, fRec, fBanos, fConst, fTerr, fEstac, fCredito, op]);

  // Con «Ubicación actual» activa, los resultados se ordenan por cercanía:
  // primero las propiedades con coordenadas, de la más cercana a la más
  // lejana; las que aún no tienen coordenadas conservan su orden después.
  const distanciaKm = (aLat: number, aLng: number, bLat: number, bLng: number) => {
    const rad = Math.PI / 180;
    const dLat = (bLat - aLat) * rad;
    const dLng = (bLng - aLng) * rad;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLng / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(s));
  };
  const listaVista = useMemo(
    () =>
      cercaDeMi
        ? [...list].sort((a, b) => {
            const da = a.lat != null && a.lng != null ? distanciaKm(cercaDeMi.lat, cercaDeMi.lng, a.lat, a.lng) : Number.POSITIVE_INFINITY;
            const db = b.lat != null && b.lng != null ? distanciaKm(cercaDeMi.lat, cercaDeMi.lng, b.lat, b.lng) : Number.POSITIVE_INFINITY;
            return da - db;
          })
        : list,
    [list, cercaDeMi]
  );
  const itemsMapa = useMemo(
    () => list.filter((p) => p.lat && p.lng).map((p) => ({ ficha: p.ficha, name: p.name, price: p.price, lat: p.lat as number, lng: p.lng as number })),
    [list]
  );
  // La ficha abierta toma specs y mapa del detalle bajo demanda (la lista ya no los trae).
  const mapaFicha = mapaSel || (selected?.mapa ?? "");
  const specsFicha = specsSel ?? selected?.specs ?? [];
  const abrirFicha = useCallback((p: Property) => { setSelected(p); setFotoIdx(0); }, []);

  // La zona mapa/hoja se mide en el navegador: su alto exacto es lo que
  // queda entre su borde superior y la barra inferior fija (64 px), para
  // que la hoja llegue justo hasta la barra sin cortarse ni dejar hueco.
  useEffect(() => {
    if (!esLlave || !busco) return;
    const medir = () => {
      const el = refZona.current;
      if (!el) return;
      const vv = window.visualViewport;
      const vh = vv ? vv.height : window.innerHeight;
      const top = el.getBoundingClientRect().top;
      setZonaAlto(Math.max(430, Math.round(vh - top - 64)));
    };
    medir();
    const t = setTimeout(medir, 400);
    window.addEventListener("resize", medir);
    window.visualViewport?.addEventListener("resize", medir);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", medir);
      window.visualViewport?.removeEventListener("resize", medir);
    };
  }, [esLlave, busco]);

  // Carga al deslizar: se muestran de 48 en 48 conforme el usuario baja.
  const sentinelaRef = useRef<HTMLDivElement>(null);
  const totalListaRef = useRef(0);
  totalListaRef.current = list.length;
  useEffect(() => {
    setVisibles(48);
  }, [cat, soloFavs, op, busqueda, fEstado, fMuni, fPrecio, fRec, fBanos, fConst, fTerr, fEstac, cercaDeMi]);
  useEffect(() => {
    const el = sentinelaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibles((v) => Math.min(v + 48, totalListaRef.current));
        }
      },
      { rootMargin: "800px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [vistaMapa]);

  const checkRow = (checked: boolean, label: string, onChange: () => void) => (
    <label key={label} className="flex items-center gap-3 py-1.5 cursor-pointer text-sm text-muted-foreground hover:text-foreground transition-colors">
      <input type="checkbox" checked={checked} onChange={onChange} className="w-4 h-4 accent-[var(--terracota)]" />
      {label}
    </label>
  );

  const iconos: Record<string, React.ReactNode> = {
    Estado: <Map size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Municipio: <Building2 size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Precio: <Tag size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Recámaras: <BedDouble size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Baños: <Bath size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Construcción: <Ruler size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Terreno: <LandPlot size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Estacionamiento: <Car size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
  };
  const seccion = (titulo: string, contenido: React.ReactNode) => (
    <div key={titulo} className="group border-b border-border/60 py-4 px-3 -mx-3 hover:bg-[var(--terracota)] transition-colors duration-500">
      <button onClick={() => toggleSec(titulo)} className="w-full flex items-center justify-between text-left">
        <span className="flex items-center gap-2.5 text-sm font-medium tracking-wide group-hover:text-[var(--lino)] transition-colors duration-500">{iconos[titulo]}{titulo}</span>
        <ChevronDown size={16} className={`text-muted-foreground group-hover:text-[var(--lino)] transition-all duration-300 ${openSec.includes(titulo) ? "rotate-180" : ""}`} />
      </button>
      {openSec.includes(titulo) && <div className="mt-3">{contenido}</div>}
    </div>
  );

  // Los grupos de filtros se comparten entre la barra lateral de escritorio
  // y la hoja de filtros de celular.
  const gruposFiltros = (
    <>
      {seccion("Estado", estados.map((m) => checkRow(fEstado.includes(m), m, () => toggleIn(fEstado, m, setFEstado))))}
      {seccion("Municipio", municipios.map((m) => checkRow(fMuni.includes(m), m, () => toggleIn(fMuni, m, setFMuni))))}
      {seccion("Precio", precioRangos.map((r, i) => checkRow(fPrecio.includes(i), r.label, () => toggleN(fPrecio, i, setFPrecio))))}
      {seccion("Recámaras", recOpts.map((n) => checkRow(fRec.includes(n), `${n} recámaras`, () => toggleN(fRec, n, setFRec))))}
      {seccion("Baños", banosOpts.map((n) => checkRow(fBanos.includes(n), `${n} baño${n > 1 ? "s" : ""}`, () => toggleN(fBanos, n, setFBanos))))}
      {seccion("Estacionamiento", estacOpts.map((n) => checkRow(fEstac.includes(n), `${n}`, () => toggleN(fEstac, n, setFEstac))))}
      {seccion("Construcción", construccionRangos.map((r, i) => checkRow(fConst.includes(i), r.label, () => toggleN(fConst, i, setFConst))))}
      {seccion("Terreno", terrenoRangos.map((r, i) => checkRow(fTerr.includes(i), r.label, () => toggleN(fTerr, i, setFTerr))))}
    </>
  );

  return (
    <>
      {(!esLlave || !busco) && (
      <>
      {!esLlave && (
      <section className="pt-40 pb-12">
        <div className="container-edit">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-accent">— Inmuebles</span>
            <h1 className="font-display text-5xl md:text-7xl mt-8 leading-[1] text-balance max-w-4xl">
              Propiedades <em className="italic">{op === "venta" ? "en venta." : op === "renta" ? "en renta." : "en preventa."}</em>
            </h1>
          </Reveal>
        </div>
      </section>
      )}

      <section className={esLlave ? `pt-32 pb-6 ${regreso ? "anim-buscador" : ""}` : "pb-6"}>
        <div className="container-edit">
          <Reveal>
            <div
              className="mx-auto max-w-2xl rounded-[28px] bg-white/90 backdrop-blur-xl shadow-[0_24px_60px_-12px_rgba(196,136,106,0.35)] ring-1 ring-black/5 px-5 py-6 sm:px-7"
              style={{ fontFamily: "-apple-system, 'SF Pro Display', 'Segoe UI', system-ui, sans-serif" }}
            >
              <div className="flex divide-x divide-neutral-200" role="tablist" aria-label="Operación">
                {([["venta", "Comprar"], ["renta", "Rentar"], ["preventa", "Preventa"]] as const).map(([v, label]) => (
                  <button
                    key={v}
                    role="tab"
                    aria-selected={op === v}
                    onClick={() => { setOp(v); setSelected(null); }}
                    className={`relative flex-1 pb-3 text-center text-[17px] transition-colors ${op === v ? "font-semibold text-[var(--terracota)]" : "text-neutral-400 hover:text-neutral-600"}`}
                  >
                    {label}
                    {op === v && <span className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[3px] w-10 rounded-full bg-[#C9A24B]" />}
                  </button>
                ))}
              </div>
              <div className="relative mt-5">
                <select
                  aria-label="Tipo de propiedad"
                  value={cat}
                  onChange={(e) => { setCat(e.target.value as (typeof categories)[number]); setSelected(null); }}
                  className="w-full appearance-none rounded-2xl bg-white px-4 py-4 text-[16px] text-neutral-800 shadow-[0_2px_12px_rgba(0,0,0,0.07)] ring-1 ring-black/5 outline-none"
                >
                  <option value="Todos">Todos los tipos</option>
                  <option value="Casas">Casa</option>
                  <option value="Departamentos">Departamento</option>
                  <option value="Terrenos">Terreno</option>
                  <option value="Oportunidad">Oportunidad (De Contado)</option>
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400" />
              </div>
              <div className="relative mt-3">
                <input
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") ejecutarBusqueda();
                  }}
                  list="sugerencias-busqueda"
                  placeholder="Ingresa una colonia o ciudad"
                  className="w-full rounded-2xl bg-white px-4 py-4 text-[16px] text-neutral-800 placeholder:text-neutral-400 shadow-[0_2px_12px_rgba(0,0,0,0.07)] ring-1 ring-black/5 outline-none"
                />
                <datalist id="sugerencias-busqueda">
                  {[...new Set([...municipios, ...estados])].map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
              </div>
              <button
                onClick={ejecutarBusqueda}
                className="mt-4 w-full rounded-2xl bg-[var(--terracota)] py-4 text-[17px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(196,136,106,0.65)] transition-all hover:bg-[var(--negro)] active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-2"><Search size={18} /> Buscar</span>
              </button>
              {busqueda && (
                <p className="mt-3 text-center text-[13px] text-neutral-500">
                  Resultados para «{busqueda}» ·{" "}
                  <button onClick={() => { setBusqueda(""); setTexto(""); }} className="font-medium text-[var(--terracota)] underline underline-offset-2">
                    Quitar
                  </button>
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      </>
      )}

      <div className={esLlave ? "overflow-x-clip" : undefined}>
      {(!esLlave || busco || selected) && (
      <section className={`pb-24 ${esLlave ? "anim-resultados" : ""}`} id="resultados">
        <div className="container-edit">
          <div className="flex flex-nowrap gap-2 border-b border-border/60 overflow-x-auto bg-[var(--lino)] -mx-6 w-[calc(100%+3rem)] px-4 pt-3 pb-3 lg:hidden">
            {creditosAceptados.map((c) => (
              <button
                key={c}
                onClick={() => { setFCredito(fCredito === c ? null : c); setSelected(null); }}
                className={`shrink-0 whitespace-nowrap px-2 py-2 text-[13px] transition-all duration-300 border-b-2 ${
                  fCredito === c ? "font-semibold text-[var(--azul-marino,#012461)] border-[#C9A24B]" : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
            <button
              onClick={() => { setSoloFavs(!soloFavs); setSelected(null); }}
              className={`shrink-0 whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${esLlave ? "hidden" : "inline-flex"} items-center gap-1.5 ${
                soloFavs ? "bg-[var(--terracota)] text-[var(--lino)]" : "text-muted-foreground hover:bg-[var(--terracota)] hover:text-[var(--lino)]"
              }`}
            >
              <Heart size={12} fill={soloFavs ? "currentColor" : "none"} /> Favoritos{favs.length > 0 ? ` (${favs.length})` : ""}
            </button>
          </div>

          <div className="hidden lg:flex flex-wrap gap-2 mb-12 border-b border-border/60 pb-6">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => { setCat(c); setSelected(null); }}
                className={`shrink-0 whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  cat === c ? "bg-foreground text-[var(--lino)]" : "text-muted-foreground hover:bg-[var(--terracota)] hover:text-[var(--lino)]"
                }`}
              >
                {c === "Oportunidad" ? "Oportunidad (De Contado)" : c}
              </button>
            ))}
            <button
              onClick={() => { setSoloFavs(!soloFavs); setSelected(null); }}
              className={`shrink-0 whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 inline-flex items-center gap-1.5 ${
                soloFavs ? "bg-[var(--terracota)] text-[var(--lino)]" : "text-muted-foreground hover:bg-[var(--terracota)] hover:text-[var(--lino)]"
              }`}
            >
              <Heart size={12} fill={soloFavs ? "currentColor" : "none"} /> Favoritos{favs.length > 0 ? ` (${favs.length})` : ""}
            </button>
          </div>

          {selected ? (
            <div>
              <button
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors mb-10"
              >
                <ArrowLeft size={14} /> Volver a Inmuebles
              </button>
              <div className="grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7">
                  {(() => {
                    const fotos = (galeriaSel && galeriaSel.length > 0 ? galeriaSel : [selected.img]).map(imgDe);
                    const total = fotos.length;
                    return (
                      <div>
                        <div
                          className="relative overflow-hidden aspect-[4/3] group/slide"
                          onTouchStart={(e) => { fotoTouch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
                          onTouchEnd={(e) => {
                            if (total <= 1) return;
                            const dx = e.changedTouches[0].clientX - fotoTouch.current.x;
                            const dy = e.changedTouches[0].clientY - fotoTouch.current.y;
                            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                              setFotoIdx(dx < 0 ? (fotoIdx + 1) % total : (fotoIdx - 1 + total) % total);
                            }
                          }}
                        >
                          <div
                            className="flex h-full transition-transform duration-300 ease-out"
                            style={{ transform: `translateX(-${fotoIdx * 100}%)` }}
                            onTransitionEnd={() => {
                              precargarFoto(fotos[fotoIdx + 1]);
                              precargarFoto(fotos[fotoIdx - 1]);
                            }}
                          >
                            {fotos.map((f, i) => (
                              <img
                                key={i}
                                src={f}
                                alt={selected.name}
                                width={1200}
                                height={900}
                                loading={i <= fotoIdx + 1 ? "eager" : "lazy"}
                                draggable={false}
                                className="w-full h-full object-cover shrink-0"
                              />
                            ))}
                          </div>
                          <div className="absolute right-3 top-3 z-10 flex gap-2">
                            <button
                              onClick={() => toggleFav(selected)}
                              aria-label="Guardar en favoritos"
                              title="Guardar en favoritos"
                              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/90 shadow hover:bg-[var(--terracota)] hover:text-white transition-colors text-foreground"
                            >
                              <Heart size={18} fill={favs.includes(idDe(selected)) ? "var(--terracota)" : "none"} className={favs.includes(idDe(selected)) ? "text-[var(--terracota)]" : ""} />
                            </button>
                            {mapaFicha && (
                              <a
                                href={urlUbicacion({ ...selected, mapa: mapaFicha })}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Ver ubicación"
                                title="Ver ubicación"
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/90 shadow hover:bg-[var(--terracota)] hover:text-white transition-colors text-foreground"
                              >
                                <MapPin size={18} />
                              </a>
                            )}
                            <button
                              onClick={() => compartir(selected)}
                              aria-label="Compartir"
                              title="Compartir"
                              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/90 shadow hover:bg-[var(--terracota)] hover:text-white transition-colors text-foreground"
                            >
                              <Share2 size={18} />
                            </button>
                          </div>
                          {total > 1 && (
                            <>
                              <button
                                onClick={() => setFotoIdx((fotoIdx - 1 + total) % total)}
                                aria-label="Foto anterior"
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 hidden lg:flex items-center justify-center rounded-full bg-black/45 text-white hover:bg-[var(--terracota)] transition-colors"
                              >
                                <ChevronLeft size={20} />
                              </button>
                              <button
                                onClick={() => setFotoIdx((fotoIdx + 1) % total)}
                                aria-label="Foto siguiente"
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 hidden lg:flex items-center justify-center rounded-full bg-black/45 text-white hover:bg-[var(--terracota)] transition-colors"
                              >
                                <ChevronRight size={20} />
                              </button>
                              <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/55 text-white text-[11px] tracking-[0.15em]">
                                {fotoIdx + 1} / {total}
                              </span>
                            </>
                          )}
                        </div>
                        {total > 1 && (
                          <div className="mt-4 flex justify-center gap-2">
                            {fotos.map((_, gi) => (
                              <button
                                key={gi}
                                onClick={() => setFotoIdx(gi)}
                                aria-label={`Ir a la foto ${gi + 1}`}
                                className={`h-2 rounded-full transition-all ${fotoIdx === gi ? "w-8 bg-[var(--terracota)]" : "w-2 bg-foreground/30 hover:bg-foreground/60"}`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
                <div className="lg:col-span-5">
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    <MapPin size={12} /> {selected.loc}
                  </p>
                  {selected.direccion && (
                    <p className="text-sm text-muted-foreground mt-2">{selected.direccion}</p>
                  )}
                  <h2 className="font-display text-4xl md:text-5xl mt-4 leading-tight">{selected.name}</h2>
                  <p className="text-sm uppercase tracking-[0.2em] text-accent mt-3">{selected.detail}</p>
                  <p className="font-display text-4xl mt-6">{selected.price}</p>
                  <p className="mt-6 text-muted-foreground leading-relaxed">{descSel || selected.descripcion}</p>
                  <div className="mt-8 border-t border-border/60">
                    {specsFicha.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6 py-3 border-b border-border/60">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{k}</span>
                        <span className="text-right font-medium">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/523332016859?text=${encodeURIComponent(`${selected.operacion === "renta" ? "Hola, me interesa esta propiedad en renta" : selected.operacion === "preventa" ? "Hola, quiero información de esta preventa" : "Hola, quiero esta casa"}: ${selected.name}, ${selected.loc}, ${selected.price}. ¿Me pueden dar información?`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-[var(--lino)] text-[11px] uppercase tracking-[0.2em] hover:bg-[var(--terracota)] transition-colors duration-500"
                    >
                      {selected.operacion === "renta" ? "Me interesa rentarla" : selected.operacion === "preventa" ? "Quiero información" : "Quiero esta casa"} <ArrowRight size={13} />
                    </a>
                    {mapaFicha && (
                      <a
                        href={urlComoLlegar({ ...selected, mapa: mapaFicha })}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em] hover:bg-[var(--terracota)] hover:border-[var(--terracota)] hover:text-[var(--lino)] transition-colors duration-500"
                      >
                        <MapPin size={13} /> Cómo llegar
                      </a>
                    )}
                  </div>
                </div>
              </div>
              {(selected.operacion !== "renta" && (selected.credito || selected.construccion || selected.gastosNum)) && (
                <div className="mt-12 border-t border-border/60 pt-8">
                  <h3 className="font-display text-2xl">Inversión y crédito</h3>
                  <div className="mt-6 grid gap-8 sm:grid-cols-3">
                    {selected.construccion ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Precio por m² construido</p>
                        <p className="mt-2 font-display text-xl">${Math.round(selected.precioNum / selected.construccion).toLocaleString("es-MX")}</p>
                      </div>
                    ) : null}
                    {selected.credito ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Tipo de crédito aceptado</p>
                        <p className="mt-2 font-medium leading-relaxed">{selected.credito}</p>
                      </div>
                    ) : null}
                    {selected.gastosNum ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Precio estimado con gastos notariales</p>
                        <p className="mt-2 font-display text-xl">${selected.gastosNum.toLocaleString("es-MX")} MXN</p>
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          ) : (
          <>
          {cat === "Oportunidad" && (
            <p className="mb-10 max-w-2xl text-muted-foreground">
              Oportunidades de remate hipotecario, venta al contado.
            </p>
          )}

          {!esLlave && (
          <div className="flex gap-3 mb-6 lg:hidden">
            <button onClick={() => setVistaMapa(!vistaMapa)} className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em]">
              {vistaMapa ? <><List size={14} /> Listado</> : <><Map size={14} /> Mapa</>}
            </button>
          </div>
          )}
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-10 items-start">
            <aside className="hidden lg:block lg:sticky lg:top-28">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl flex items-center gap-2.5"><SlidersHorizontal size={20} className="text-foreground shrink-0" />Filtros</h2>
                {hayFiltros && (
                  <button onClick={limpiar} className="text-[11px] uppercase tracking-[0.2em] text-accent hover:text-foreground transition-colors">
                    Limpiar
                  </button>
                )}
              </div>
              <div className="mt-2 border-t border-border/60">
                {gruposFiltros}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{list.length} inmueble{list.length === 1 ? "" : "s"}</p>
            </aside>
            <div className="min-w-0">
          <div className="hidden lg:flex justify-end mb-6">
            <button onClick={() => setVistaMapa(!vistaMapa)} className="inline-flex items-center gap-2 px-5 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em] hover:bg-[var(--terracota)] hover:border-[var(--terracota)] hover:text-[var(--lino)] transition-colors">
              {vistaMapa ? <><List size={14} /> Ver en listado</> : <><Map size={14} /> Ver en mapa</>}
            </button>
          </div>
          {esLlave && list.length > 0 && (
            <div ref={refZona} className="relative -mx-6 -mb-24 w-[calc(100%+3rem)] min-w-0 max-w-none overflow-hidden lg:hidden" style={{ height: zonaAlto !== null ? `${zonaAlto}px` : "calc(100svh - 268px)", minHeight: 430 }}>
              <div className="absolute inset-0">
                <MapaInmuebles
                  sinBorde
                  altoClass="h-full"
                  items={itemsMapa}
                  onVerFicha={(f) => { const p = list.find((x) => x.ficha === f); if (p) { setSelected(p); setFotoIdx(0); } }}
                />
              </div>
              <div
                ref={refHoja}
                className="absolute inset-x-0 bottom-0 z-10 flex flex-col overflow-hidden rounded-t-3xl bg-[var(--lino)] shadow-[0_-14px_44px_rgba(0,0,0,0.28)]"
                style={{ height: nivelHoja === 0 ? altoMinHoja : nivelHoja === 1 ? "52%" : "97%", transition: "height 0.34s cubic-bezier(0.32,0.72,0,1)" }}
              >
                <div
                  ref={refCabHoja}
                  className="shrink-0 cursor-grab touch-none select-none px-4 pb-2 pt-2 active:cursor-grabbing"
                  onPointerDown={(e) => {
                    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
                    const hoja = refHoja.current;
                    if (!hoja) return;
                    arrastreHoja.current = { y: e.clientY, h: hoja.offsetHeight };
                    hoja.style.transition = "none";
                    hoja.style.height = `${hoja.offsetHeight}px`;
                  }}
                  onPointerMove={(e) => {
                    const a = arrastreHoja.current;
                    const hoja = refHoja.current;
                    if (!a || !hoja) return;
                    const zona = refZona.current;
                    const maxH = zona ? zona.offsetHeight : 600;
                    const nuevoH = Math.max(altoMinHoja, Math.min(a.h + (a.y - e.clientY), maxH));
                    hoja.style.height = `${nuevoH}px`;
                  }}
                  onPointerUp={() => {
                    const hoja = refHoja.current;
                    const zona = refZona.current;
                    if (hoja && zona) {
                      const f = hoja.offsetHeight / zona.offsetHeight;
                      const nivel = f < 0.3 ? 0 : f < 0.76 ? 1 : 2;
                      hoja.style.transition = "height 0.34s cubic-bezier(0.32,0.72,0,1)";
                      hoja.style.height = nivel === 0 ? `${altoMinHoja}px` : nivel === 1 ? "52%" : "97%";
                      setNivelHoja(nivel);
                    }
                    arrastreHoja.current = null;
                  }}
                  onPointerCancel={() => {
                    const hoja = refHoja.current;
                    if (hoja) {
                      hoja.style.transition = "height 0.34s cubic-bezier(0.32,0.72,0,1)";
                      hoja.style.height = nivelHoja === 0 ? `${altoMinHoja}px` : nivelHoja === 1 ? "52%" : "97%";
                    }
                    arrastreHoja.current = null;
                  }}
                >
                  <div className="mx-auto h-1.5 w-12 rounded-full bg-foreground/25" />
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <div className="shrink-0">
                      <p className="font-display text-lg leading-none">{cat === "Rentar" ? "En renta" : cat === "Preventa" ? "Preventa" : "En venta"}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{list.length} inmueble{list.length === 1 ? "" : "s"}</p>
                    </div>
                    {list.some((p) => !p.lat || !p.lng) && (
                      <p className="text-right text-[10px] leading-snug text-muted-foreground">{list.filter((p) => !p.lat || !p.lng).length} sin ubicación exacta no se muestran en el mapa; sí en las tarjetas.</p>
                    )}
                  </div>
                </div>
                <div
                  className="min-h-0 flex-1 overflow-y-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  onScroll={(e) => {
                    const el = e.currentTarget;
                    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 240 && visibles < list.length) {
                      setVisibles((v) => Math.min(v + 48, list.length));
                    }
                  }}
                >
                  <div className="flex flex-col gap-5 px-3 pb-5 pt-1">
                    {listaVista.slice(0, visibles).map((p) => (
                      <TarjetaMovil key={p.ficha} p={p} onOpen={abrirFicha} />
                    ))}
                  </div>
                </div>
              </div>
              {nivelHoja === 2 && (
                <button
                  onClick={() => setNivelHoja(0)}
                  className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
                >
                  <Map size={16} /> Mapa
                </button>
              )}
            </div>
          )}
          {vistaMapa && list.length > 0 ? (
            <div className={esLlave ? "hidden lg:block" : undefined}>
              <MapaInmuebles
                items={itemsMapa}
                onVerFicha={(f) => { const p = list.find((x) => x.ficha === f); if (p) { setSelected(p); setFotoIdx(0); setVistaMapa(false); } }}
              />
              {list.some((p) => !p.lat || !p.lng) && (
                <p className="mt-3 text-xs text-muted-foreground">{list.filter((p) => !p.lat || !p.lng).length} propiedad{list.filter((p) => !p.lat || !p.lng).length === 1 ? "" : "es"} sin ubicación exacta no se muestra{list.filter((p) => !p.lat || !p.lng).length === 1 ? "" : "n"} en el mapa; sí aparece{list.filter((p) => !p.lat || !p.lng).length === 1 ? "" : "n"} en el listado.</p>
              )}
            </div>
          ) : list.length === 0 ? (
            cat === "Oportunidad" && !hayFiltros ? (
              <div className="py-24 text-center">
                <h2 className="font-display text-4xl md:text-5xl leading-tight">Próximamente</h2>
                <p className="mt-4 text-muted-foreground text-lg">Estamos preparando esta sección.</p>
              </div>
            ) : (
              <div className="py-24 text-center">
                <h2 className="font-display text-3xl md:text-4xl leading-tight">Ningún inmueble coincide con esos filtros</h2>
                <p className="mt-4 text-muted-foreground text-lg">Quita algún filtro o dale a Limpiar para ver todo.</p>
              </div>
            )
          ) : (
            <div className={esLlave ? "hidden lg:grid grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6" : "grid grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6"}>
              {listaVista.slice(0, visibles).map((p, i) => (
                <Reveal key={p.ficha} delay={(i % 12) * 50}>
                  <article className="group">
                    <div
                      className="relative overflow-hidden aspect-[4/3] cursor-pointer"
                      onClick={() => { setSelected(p); setFotoIdx(0); }}
                    >
                      <img src={imgDe(p.img)} alt={p.name} loading="lazy" width={900} height={675} className="w-full h-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                    </div>
                    <div className="mt-3 md:mt-5">
                      <p className="flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        <MapPin size={12} /> {p.loc}
                      </p>
                      <h3
                        className="font-display text-base leading-tight md:text-2xl mt-2 cursor-pointer hover:text-accent transition-colors"
                        onClick={() => { setSelected(p); setFotoIdx(0); }}
                      >
                        {p.name}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground mt-1">{p.detail}</p>
                      <p className="font-display text-lg md:text-2xl mt-2 md:mt-4">{p.price}</p>
                      <div className="mt-3 md:mt-5 hidden md:flex flex-nowrap gap-3">
                        <button
                          onClick={() => { setSelected(p); setFotoIdx(0); }}
                          className="hidden md:inline-flex items-center justify-center gap-2 px-3 md:px-4 py-3 bg-[var(--terracota)] text-[var(--lino)] text-[10px] uppercase tracking-[0.15em] whitespace-nowrap hover:bg-[var(--lino)] hover:text-[var(--negro)] transition-colors duration-500 w-full md:w-auto"
                        >
                          Ver ficha <ArrowRight size={13} />
                        </button>
                        <a
                          href={`https://wa.me/523332016859?text=${encodeURIComponent(`${p.operacion === "renta" ? "Hola, me interesa esta propiedad en renta" : p.operacion === "preventa" ? "Hola, quiero información de esta preventa" : "Hola, quiero esta casa"}: ${p.name}, ${p.loc}, ${p.price}. ¿Me pueden dar información?`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="hidden md:inline-flex items-center gap-2 px-4 py-3 border border-foreground/30 text-[10px] uppercase tracking-[0.15em] whitespace-nowrap hover:bg-[var(--terracota)] hover:border-[var(--terracota)] hover:text-[var(--lino)] transition-colors duration-500"
                        >
                          Quiero esta casa
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
              {visibles < list.length && (
                <div ref={sentinelaRef} className="col-span-full py-8 text-center text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Cargando más propiedades… {visibles} de {list.length}
                </div>
              )}
            </div>
          )}
            </div>
          </div>
          </>
          )}
        </div>
      </section>
      )}
      </div>

      {esLlave && (busco || selected) && (
        <div className="fixed top-0 inset-x-0 z-[75] lg:hidden bg-[var(--lino)]/95 backdrop-blur-xl border-b border-black/5">
          <div className="flex items-center gap-3 px-4 h-20">
            {cercaDeMi ? (
              <div className="flex flex-1 items-center gap-2 rounded-full bg-white py-2 pl-4 pr-2 shadow-[0_2px_12px_rgba(0,0,0,0.06)] ring-1 ring-black/10">
                <Search size={18} className="shrink-0 text-neutral-700" />
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EFEAE3] px-3 py-1.5 text-[14px] font-medium text-neutral-800">
                  <Navigation size={14} /> Ubicación actual
                </span>
                <span className="flex-1" />
                <button
                  onClick={() => setCercaDeMi(null)}
                  aria-label="Quitar ubicación actual"
                  className="grid shrink-0 place-items-center w-7 h-7 rounded-full bg-neutral-200 text-neutral-600"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="relative flex-1">
                <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  onFocus={() => setPanelBusqueda(true)}
                  onClick={() => setPanelBusqueda(true)}
                  onKeyDown={(e) => { if (e.key === "Enter") { setBusqueda(texto.trim()); registrarBusqueda(texto); setPanelBusqueda(false); } }}
                  placeholder="Ingresa una colonia o ciudad"
                  className="w-full rounded-full bg-white py-3 pl-11 pr-4 text-[15px] text-neutral-800 placeholder:text-neutral-400 shadow-[0_2px_12px_rgba(0,0,0,0.06)] ring-1 ring-black/10 outline-none"
                />
              </div>
            )}
            <button
              onClick={() => setFiltrosMovil(true)}
              aria-label="Filtros"
              className="relative shrink-0 grid place-items-center w-12 h-12 rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] ring-1 ring-black/10 text-neutral-700"
            >
              <SlidersHorizontal size={20} />
              {numFiltros > 0 && (
                <span className="absolute -top-1.5 -right-1.5 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[11px] font-bold">{numFiltros}</span>
              )}
            </button>
          </div>
          {panelBusqueda && !cercaDeMi && (
            <>
              <button aria-hidden="true" tabIndex={-1} className="fixed inset-0 top-20 cursor-default" onClick={() => setPanelBusqueda(false)} />
              <div className="relative mx-4 mb-3 flex max-h-[62vh] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.14)] ring-1 ring-black/5">
                <div className="shrink-0 p-2 pb-1">
                  <button onClick={pedirUbicacion} className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-neutral-50">
                    <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#F3EFE8] text-neutral-700">
                      <Navigation size={18} />
                    </span>
                    <span className="text-[15px] font-medium text-neutral-800">Ubicación actual</span>
                  </button>
                  {errorUbic && <p className="px-3 pb-2 pt-1 text-[13px] text-red-500">{errorUbic}</p>}
                </div>
                {recientes.length > 0 && (
                  <>
                    <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
                      <p className="px-2 pb-1 pt-2 text-[15px] font-bold text-neutral-800">Búsquedas recientes</p>
                      {recientes.map((r) => (
                        <button key={r.t} onClick={() => aplicarReciente(r)} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-neutral-50">
                          <span className="grid shrink-0 place-items-center w-10 h-10 rounded-xl bg-[#F3EFE8] text-neutral-700">
                            <History size={18} />
                          </span>
                          <span>
                            <span className="block text-[15px] font-medium text-neutral-800">{r.t}</span>
                            <span className="block text-[13px] text-neutral-400">
                              {r.op === "renta" ? "Renta" : r.op === "preventa" ? "Preventa" : "Venta"}
                              {r.cat !== "Todos" ? `, ${r.cat === "Oportunidad" ? "Oportunidad (De Contado)" : r.cat}` : ""}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                    <button onClick={borrarBusquedas} className="shrink-0 border-t border-black/5 py-3 text-center text-[14px] font-medium text-red-500">
                      Borrar búsquedas
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {filtrosMovil && (
        <div className="fixed inset-0 z-[85] lg:hidden">
          <div className="anim-fade absolute inset-0 bg-black/40" onClick={cerrarFiltros} />
          <div
            className="anim-sheet absolute inset-x-0 bottom-0 top-12 flex flex-col rounded-t-3xl bg-white shadow-2xl"
            style={arrastreFiltros ? { transform: `translateY(${arrastreFiltros}px)`, animation: "none" } : undefined}
          >
            <div
              className="shrink-0 touch-none"
              onTouchStart={(e) => { arrastreInicio.current = e.touches[0].clientY; }}
              onTouchMove={(e) => { const dy = e.touches[0].clientY - arrastreInicio.current; if (dy > 0) setArrastreFiltros(dy); }}
              onTouchEnd={() => { if (arrastreFiltros > 110) cerrarFiltros(); else setArrastreFiltros(0); }}
            >
              <div className="grid place-items-center pt-2.5 pb-1">
                <span className="h-1.5 w-10 rounded-full bg-neutral-300" />
              </div>
              <div className="flex items-center justify-between px-4 pb-3">
                <button onClick={cerrarFiltros} aria-label="Cerrar filtros" className="p-1 text-neutral-700">
                  <X size={22} />
                </button>
                <span className="font-display text-lg">Filtros</span>
                <button onClick={limpiar} className="text-sm text-neutral-600 underline underline-offset-2">
                  Limpiar
                </button>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto border-t border-black/5 px-5 py-2">
              <div className="border-t border-border/60">{gruposFiltros}</div>
              <p className="mt-4 text-xs text-muted-foreground">{list.length} inmueble{list.length === 1 ? "" : "s"}</p>
            </div>
            <div className="shrink-0 border-t border-black/5 p-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
              <button onClick={cerrarFiltros} className="w-full rounded-full bg-foreground py-3.5 text-[15px] font-semibold text-[var(--lino)]">
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}

      {esLlave && (
        <nav className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-black/5 bg-white/90 backdrop-blur-xl" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
          <div className="grid grid-cols-3">
            <button onClick={irInicio} className={`flex flex-col items-center gap-0.5 py-2 text-[11px] ${!soloFavs ? "font-semibold text-[var(--terracota)]" : "text-neutral-500"}`}>
              <Search size={22} />
              <span>Buscar</span>
            </button>
            <button onClick={irFavoritos} className={`flex flex-col items-center gap-0.5 py-2 text-[11px] ${soloFavs ? "font-semibold text-[var(--terracota)]" : "text-neutral-500"}`}>
              <Heart size={22} fill={soloFavs ? "currentColor" : "none"} />
              <span>Favoritos</span>
            </button>
            <button onClick={() => setSesionAbierta(true)} className="flex flex-col items-center gap-0.5 py-2 text-[11px] text-neutral-500">
              <User size={22} />
              <span>Iniciar sesión</span>
            </button>
          </div>
        </nav>
      )}

      {esLlave && sesionAbierta && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/40 backdrop-blur-sm" onClick={() => setSesionAbierta(false)}>
          <div className="w-full max-w-sm rounded-t-3xl bg-white p-6 pb-10 text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <img src={faviconLlave} alt="Llave en Mano" className="mx-auto h-14 w-14 object-contain" />
            <h3 className="font-display text-2xl mt-3">Iniciar sesión</h3>
            <p className="text-sm text-neutral-500 mt-2">Muy pronto podrás crear tu cuenta para guardar tus favoritos y dar seguimiento a las propiedades que te interesen.</p>
            <button onClick={() => setSesionAbierta(false)} className="mt-5 w-full rounded-2xl bg-[var(--terracota)] py-3.5 font-semibold text-white transition-all hover:bg-[var(--negro)]">Entendido</button>
          </div>
        </div>
      )}

      {esLlave && busco && (
        <div
          aria-hidden
          className="fixed left-0 top-0 bottom-0 w-6 z-[70] touch-none"
          onPointerDown={(e) => { inicioX.current = e.clientX; }}
          onPointerMove={(e) => { if (inicioX.current !== null && e.clientX - inicioX.current > 70) { inicioX.current = null; volver(); } }}
          onPointerUp={() => { inicioX.current = null; }}
          onPointerCancel={() => { inicioX.current = null; }}
        />
      )}
    </>
  );
}
