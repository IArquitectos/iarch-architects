import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { CatalogTabs } from "../components/CatalogTabs";
import {
  fotoGalaxia,
  fotoTejeda,
  fotoCima,
  fotoTerravista,
  fotoRancho,
  fotoAlmaterra,
  fotoTerreno,
  fotoTerrenoCalle,
  fotoTerrenoPorton,
  fotoTerrenoRender,
  fotoTerrenoMapa,
} from "../data/inmuebles-fotos";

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
  component: Inmuebles,
});

const WHATSAPP = "https://wa.me/message/TUG6HYDJNVFVE1";

type Property = {
  img: string;
  name: string;
  loc: string;
  detail: string;
  price: string;
  ficha: string;
  mapa: string;
  tipo: string;
  specs: [string, string][];
  descripcion: string;
  galeria?: string[];
};

const properties: Property[] = [
  {
    img: fotoGalaxia,
    name: "Galaxia Bonito Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$540,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1590153",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Galaxia+Bonito+Jalisco,+El+Salto,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Superficie", "46 m²"]],
    descripcion: "Casa en condominio en Galaxia Bonito Jalisco, El Salto. Lista para estrenar.",
  },
  {
    img: fotoTejeda,
    name: "Valle de Tejeda",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$724,200 MXN",
    ficha: "https://tuficha.mx/inmueble/1742146",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Valle+de+Tejeda,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"]],
    descripcion: "Casa dúplex en Valle de Tejeda, Tlajomulco de Zúñiga.",
  },
  {
    img: fotoCima,
    name: "Cima del Sol II",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$770,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1708889",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cima+del+Sol+II,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"]],
    descripcion: "Casa en condominio en Cima del Sol II, Tlajomulco de Zúñiga.",
  },
  {
    img: fotoTerravista,
    name: "Terravista",
    loc: "Zapopan, Jalisco · Tesistán",
    detail: "Departamento · 2 recámaras",
    price: "$960,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1536028",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Terravista,+Tesist%C3%A1n,+Zapopan,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"]],
    descripcion: "Departamento en Terravista, zona Tesistán, Zapopan.",
  },
  {
    img: fotoRancho,
    name: "Rancho de la Cruz",
    loc: "Tonalá, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$976,000 MXN",
    ficha: "https://tuhabi.mx/venta-apartamentos/65762561404/casa-duplex-venta---cuestpallin-43-1-45410-rancho-cruz-coyula-jal",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Rancho+de+la+Cruz,+Coyula,+Tonal%C3%A1,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"]],
    descripcion: "Casa dúplex en Rancho de la Cruz, Tonalá.",
  },
  {
    img: fotoAlmaterra,
    name: "Almaterra 33H",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$1,160,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1713431",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Almaterra,+Zapopan,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"]],
    descripcion: "Departamento en Almaterra, Zapopan.",
  },
  {
    img: fotoTerreno,
    name: "Terreno Marcelino García Barragán",
    loc: "Zapopan, Jalisco",
    detail: "Terreno escriturado · 142.79 m²",
    price: "$1,200,000 MXN",
    ficha: "https://www.facebook.com/marketplace/item/1846012546636405",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Calle+Vicente+Guerrero+1-A,+Marcelino+Garc%C3%ADa+Barrag%C3%A1n,+Zapopan,+Jalisco",
    tipo: "Terrenos",
    specs: [
      ["Superficie total", "142.79 m²"],
      ["Frente", "4.41 m sobre Calle Vicente Guerrero 1-A"],
      ["Fondo máximo", "20.18 m"],
      ["Lados", "10.20 m · 7.92 m · 10.04 m · 8.06 m"],
      ["Forma", "Plano y regular"],
      ["Documentación", "Escriturado"],
    ],
    descripcion:
      "Terreno escriturado en la colonia Marcelino García Barragán, Zapopan, sobre Calle Vicente Guerrero 1-A. Terreno plano y regular, con portón, en calle empedrada y zona habitada, cerca de Av. Juan Gil Preciado y Av. Base Aérea, en Tesistán.",
    galeria: [fotoTerreno, fotoTerrenoCalle, fotoTerrenoPorton, fotoTerrenoRender, fotoTerrenoMapa],
  },
];

const categories = ["Todos", "Casas", "Departamentos", "Terrenos", "Oportunidad"] as const;

function Inmuebles() {
  const [cat, setCat] = useState<(typeof categories)[number]>("Todos");
  const [selected, setSelected] = useState<(typeof properties)[number] | null>(null);
  const [fotoIdx, setFotoIdx] = useState(0);
  const list =
    cat === "Todos"
      ? properties
      : cat === "Oportunidad"
        ? []
        : properties.filter((p) => p.tipo === cat);

  return (
    <>
      <section className="pt-40 pb-12">
        <div className="container-edit">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-accent">— Inmuebles</span>
            <h1 className="font-display text-5xl md:text-7xl mt-8 leading-[1] text-balance max-w-4xl">
              Casas y departamentos <em className="italic">en venta.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-muted-foreground text-lg">
              Selección de inmuebles disponibles en la Zona Metropolitana de Guadalajara. Abre la ficha completa de cada uno o escríbenos por WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-edit">
          <CatalogTabs active="Inmuebles" />

          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => { setCat(c); setSelected(null); }}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  cat === c ? "bg-[var(--terracota)] text-[var(--lino)]" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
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
                    const fotos = selected.galeria && selected.galeria.length > 0 ? selected.galeria : [selected.img];
                    const total = fotos.length;
                    return (
                      <div>
                        <div className="relative overflow-hidden aspect-[4/3] group/slide">
                          <img
                            src={fotos[fotoIdx]}
                            alt={selected.name}
                            width={1200}
                            height={900}
                            className="w-full h-full object-cover"
                          />
                          {total > 1 && (
                            <>
                              <button
                                onClick={() => setFotoIdx((fotoIdx - 1 + total) % total)}
                                aria-label="Foto anterior"
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/45 text-white hover:bg-[var(--terracota)] transition-colors"
                              >
                                <ChevronLeft size={20} />
                              </button>
                              <button
                                onClick={() => setFotoIdx((fotoIdx + 1) % total)}
                                aria-label="Foto siguiente"
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/45 text-white hover:bg-[var(--terracota)] transition-colors"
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
                  <h2 className="font-display text-4xl md:text-5xl mt-4 leading-tight">{selected.name}</h2>
                  <p className="text-sm uppercase tracking-[0.2em] text-accent mt-3">{selected.detail}</p>
                  <p className="font-display text-4xl mt-6">{selected.price}</p>
                  <p className="mt-6 text-muted-foreground leading-relaxed">{selected.descripcion}</p>
                  <div className="mt-8 border-t border-border/60">
                    {selected.specs.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6 py-3 border-b border-border/60">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{k}</span>
                        <span className="text-right font-medium">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/523332016859?text=${encodeURIComponent(`Hola, quiero esta casa: ${selected.name}, ${selected.loc}, ${selected.price}. ¿Me pueden dar información?`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--terracota)] text-[var(--lino)] text-[11px] uppercase tracking-[0.2em] hover:bg-foreground transition-colors duration-500"
                    >
                      Quiero esta casa <ArrowRight size={13} />
                    </a>
                    {selected.mapa && (
                      <a
                        href={selected.mapa}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em] hover:bg-foreground hover:text-[var(--lino)] transition-colors duration-500"
                      >
                        <MapPin size={13} /> Cómo llegar
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
          <>
          {cat === "Oportunidad" && (
            <p className="mb-10 max-w-2xl text-muted-foreground">
              Oportunidades de remate hipotecario, venta al contado.
            </p>
          )}

          {list.length === 0 ? (
            <div className="py-24 text-center">
              <h2 className="font-display text-4xl md:text-5xl leading-tight">Próximamente</h2>
              <p className="mt-4 text-muted-foreground text-lg">Estamos preparando esta sección.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {list.map((p, i) => (
                <Reveal key={p.name} delay={i * 60}>
                  <article className="group">
                    <div
                      className="relative overflow-hidden aspect-[4/3] cursor-pointer"
                      onClick={() => { setSelected(p); setFotoIdx(0); }}
                    >
                      <img src={p.img} alt={p.name} loading="lazy" width={900} height={675} className="w-full h-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                    </div>
                    <div className="mt-5">
                      <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        <MapPin size={12} /> {p.loc}
                      </p>
                      <h3
                        className="font-display text-2xl mt-2 cursor-pointer hover:text-accent transition-colors"
                        onClick={() => { setSelected(p); setFotoIdx(0); }}
                      >
                        {p.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">{p.detail}</p>
                      <p className="font-display text-2xl mt-4">{p.price}</p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          onClick={() => { setSelected(p); setFotoIdx(0); }}
                          className="inline-flex items-center gap-2 px-5 py-3 bg-foreground text-[var(--lino)] text-[11px] uppercase tracking-[0.2em] hover:bg-accent transition-colors duration-500"
                        >
                          Ver ficha <ArrowRight size={13} />
                        </button>
                        <a
                          href={`https://wa.me/523332016859?text=${encodeURIComponent(`Hola, quiero esta casa: ${p.name}, ${p.loc}, ${p.price}. ¿Me pueden dar información?`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em] hover:bg-foreground hover:text-[var(--lino)] transition-colors duration-500"
                        >
                          Quiero esta casa
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
          </>
          )}
        </div>
      </section>
    </>
  );
}
