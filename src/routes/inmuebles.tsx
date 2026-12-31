import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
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

const properties = [
  {
    img: fotoGalaxia,
    name: "Galaxia Bonito Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$540,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1590153",
    tipo: "Casas",
  },
  {
    img: fotoTejeda,
    name: "Valle de Tejeda",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$724,200 MXN",
    ficha: "https://tuficha.mx/inmueble/1742146",
    tipo: "Casas",
  },
  {
    img: fotoCima,
    name: "Cima del Sol II",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$770,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1708889",
    tipo: "Casas",
  },
  {
    img: fotoTerravista,
    name: "Terravista",
    loc: "Zapopan, Jalisco · Tesistán",
    detail: "Departamento · 2 recámaras",
    price: "$960,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1536028",
    tipo: "Departamentos",
  },
  {
    img: fotoRancho,
    name: "Rancho de la Cruz",
    loc: "Tonalá, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$976,000 MXN",
    ficha: "https://tuhabi.mx/venta-apartamentos/65762561404/casa-duplex-venta---cuestpallin-43-1-45410-rancho-cruz-coyula-jal",
    tipo: "Casas",
  },
  {
    img: fotoAlmaterra,
    name: "Almaterra 33H",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$1,160,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1713431",
    tipo: "Departamentos",
  },
  {
    img: fotoTerreno,
    name: "Terreno Marcelino García Barragán",
    loc: "Zapopan, Jalisco",
    detail: "Terreno escriturado · 142.79 m²",
    price: "$1,200,000 MXN",
    ficha: "",
    tipo: "Terrenos",
  },
];

const categories = ["Todos", "Casas", "Departamentos", "Terrenos", "Oportunidad"] as const;

function Inmuebles() {
  const [cat, setCat] = useState<(typeof categories)[number]>("Todos");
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
                onClick={() => setCat(c)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  cat === c ? "bg-[var(--terracota)] text-[var(--lino)]" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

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
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img src={p.img} alt={p.name} loading="lazy" width={900} height={675} className="w-full h-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                    </div>
                    <div className="mt-5">
                      <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        <MapPin size={12} /> {p.loc}
                      </p>
                      <h3 className="font-display text-2xl mt-2">{p.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{p.detail}</p>
                      <p className="font-display text-2xl mt-4">{p.price}</p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        {p.ficha && (
                          <a
                            href={p.ficha}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 bg-foreground text-[var(--lino)] text-[11px] uppercase tracking-[0.2em] hover:bg-accent transition-colors duration-500"
                          >
                            Ver ficha <ArrowRight size={13} />
                          </a>
                        )}
                        <a
                          href={WHATSAPP}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em] hover:bg-foreground hover:text-[var(--lino)] transition-colors duration-500"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
