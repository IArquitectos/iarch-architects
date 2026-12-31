import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";
import { CatalogTabs } from "../components/CatalogTabs";

export const Route = createFileRoute("/desarrollos")({
  head: () => ({
    meta: [
      { title: "Desarrollos — IArquitectos" },
      { name: "description", content: "Propiedades en venta y preventa: desarrollos residenciales y vacacionales con sello IArquitectos." },
      { property: "og:title", content: "Desarrollos — IArquitectos" },
      { property: "og:url", content: "/desarrollos" },
    ],
    links: [{ rel: "canonical", href: "/desarrollos" }],
  }),
  component: Desarrollos,
});

function Desarrollos() {
  return (
    <>
      <section className="pt-40 pb-16">
        <div className="container-edit">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-accent">— Desarrollos</span>
            <h1 className="font-display text-5xl md:text-7xl mt-8 leading-[1] text-balance max-w-4xl">
              Propiedades para <em className="italic">vivir e invertir.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-muted-foreground text-lg">
              Selección curada de desarrollos en preventa, construcción y entregados. Cada uno con la firma estética IArquitectos.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-32">
        <div className="container-edit">
          <CatalogTabs active="Desarrollos" />
        </div>
        <div className="container-edit">
          <Reveal>
            <div className="py-24 text-center">
              <h2 className="font-display text-4xl md:text-5xl leading-tight">Próximamente</h2>
              <p className="mt-4 text-muted-foreground text-lg">Estamos preparando esta sección.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
