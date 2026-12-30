import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowDown, Building2, PenTool, HardHat, ClipboardCheck, Sofa, Wrench, Quote } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import hero from "../assets/hero.jpg";
import project1 from "../assets/project-1.jpg";
import project2 from "../assets/project-2.jpg";
import project5 from "../assets/project-5.jpg";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IArquitectos — Del concepto a la llave" },
      { name: "description", content: "Grupo inmobiliario integral con presencia en México y proyectos internacionales. Arquitectura, construcción, interiorismo y desarrollo." },
      { property: "og:title", content: "IArquitectos — Del concepto a la llave" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const cycle = [
  { icon: Building2, title: "Desarrolladora Inmobiliaria", desc: "Estructuramos oportunidades de inversión, atraemos capital y damos vida a proyectos desde la concepción del modelo de negocio." },
  { icon: PenTool, title: "Despacho de Arquitectura", desc: "Conceptualizamos espacios únicos. Cada proyecto nace de un análisis profundo del contexto, el clima y la cultura." },
  { icon: HardHat, title: "Construcción Residencial", desc: "Ejecutamos con oficio. Equipos propios, materiales nobles y atención obsesiva al detalle artesanal." },
  { icon: ClipboardCheck, title: "Administración y Control de Obra", desc: "Aseguramos la eficiencia financiera, plazos coherentes y un estricto seguimiento de calidad." },
  { icon: Sofa, title: "Interiorismo", desc: "Vestimos cada espacio con piezas curadas, texturas y luz que convierten una casa en hogar." },
  { icon: Building2, title: "Bienes Raíces y Comercialización", desc: "Conectamos proyectos con el comprador ideal y aceleramos el retorno de inversión." },
  { icon: Wrench, title: "Operación y Mantenimiento", desc: "Cuidamos la plusvalía a largo plazo, después de la entrega." },
];


function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="Interior arquitectónico cálido IArquitectos" className="w-full h-full object-cover" width={1920} height={1280} />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--negro)]/85 via-[var(--negro)]/40 to-[var(--negro)]/30" />
        </div>

        <div className="relative container-edit pb-24 pt-40 text-[var(--lino)] z-10">
          <div className="max-w-4xl">
            <Reveal>
              <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[var(--lino)]/70">
                <span className="w-8 h-px bg-[var(--terracota)]" /> Grupo inmobiliario · MX
              </span>
            </Reveal>
            <Reveal delay={150}>
              <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] mt-8 text-balance">
                Del concepto a la llave.<br />
                <em className="text-[var(--terracota)] not-italic font-display italic">Todo bajo una sola visión.</em>
              </h1>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-8 max-w-xl text-base md:text-lg text-[var(--lino)]/80 leading-relaxed">
                Somos un grupo de especialistas en el ámbito inmobiliario, liderados por el CEO Iván Israel, quien fundó el grupo con una sola visión: desarrollar proyectos con estrategias particulares para mejorar la calidad de vida de cada uno de nuestros aliados.
              </p>
            </Reveal>
            <Reveal delay={450}>
              <div className="mt-12 flex flex-wrap gap-4">
                <Link to="/desarrollos" className="group inline-flex items-center gap-3 px-7 py-4 bg-[var(--terracota)] text-[var(--lino)] text-xs uppercase tracking-[0.2em] hover:bg-[var(--lino)] hover:text-[var(--negro)] transition-all duration-500">
                  Ver Desarrollos <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/nosotros" className="group inline-flex items-center gap-3 px-7 py-4 border border-[var(--lino)]/40 text-[var(--lino)] text-xs uppercase tracking-[0.2em] hover:bg-[var(--lino)] hover:text-[var(--negro)] transition-all duration-500">
                  Conocer el Grupo
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="absolute right-6 md:right-12 bottom-10 hidden md:flex flex-col items-center gap-3 text-[var(--lino)]/60">
            <span className="text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">Scroll</span>
            <ArrowDown size={16} className="animate-bounce" />
          </div>
        </div>
      </section>

      {/* CYCLE */}
      <section className="py-32 relative">
        <div className="container-edit">
          <div className="grid lg:grid-cols-12 gap-10 mb-20">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="text-[11px] uppercase tracking-[0.3em] text-accent">— Propuesta de Valor</span>
                <h2 className="font-display text-4xl md:text-5xl mt-6 leading-tight text-balance">
                  El ciclo completo,<br /><em className="italic">una sola firma.</em>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <Reveal delay={150}>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  El ritmo contemporáneo demanda cambios, crecimiento y retos de aceleración constantes. Ser tu aliado estratégico no solo te garantiza mejor calidad de vida, sino entender que para obtener los resultados que nosotros tenemos, no tendrás que pasar por la brecha que nosotros recorrimos.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3 border border-border/60">
            {cycle.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="bg-[var(--lino)] p-8 md:p-10 h-full group hover-lift">
                  <div className="flex items-start justify-between mb-8">
                    <c.icon size={28} className="text-accent" strokeWidth={1.2} />
                    <span className="font-display italic text-muted-foreground text-sm">0{i+1}</span>
                  </div>
                  <h3 className="font-display text-2xl mb-3">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS PEEK */}
      <section className="py-32 bg-[var(--arena)]/60">
        <div className="container-edit">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.3em] text-accent">— Proyectos Destacados</span>
              <h2 className="font-display text-4xl md:text-5xl mt-6 leading-tight">Espacios que inspiran, proyectos que trascienden.</h2>
            </Reveal>
            <Reveal delay={150}>
              <Link to="/proyectos" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] link-underline">
                Ver portafolio <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { img: project1, name: "Casa Tulum", loc: "Quintana Roo, MX", year: "2024" },
              { img: project2, name: "Residencia Polanco", loc: "CDMX, MX", year: "2024" },
              { img: project5, name: "Costa Mareia", loc: "Riviera Maya, MX", year: "2025" },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 100}>
                <Link to="/proyectos" className="group block">
                  <div className="relative overflow-hidden aspect-[4/5]">
                    <img src={p.img} alt={p.name} loading="lazy" width={1200} height={900} className="w-full h-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--negro)]/70 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-[var(--lino)]">
                      <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--lino)]/70">{p.loc} · {p.year}</p>
                      <h3 className="font-display text-2xl mt-2">{p.name}</h3>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialsSection />


      {/* CTA */}
      <section className="pb-32">
        <div className="container-edit">
          <div className="relative overflow-hidden bg-[var(--madera)] text-[var(--lino)] p-12 md:p-20">
            <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-[var(--terracota)]/20 blur-3xl" />
            <div className="relative grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="font-display text-4xl md:text-5xl leading-tight">¿Listos para construir <em className="italic text-[var(--terracota)]">algo distinto?</em></h2>
              </div>
              <div className="flex md:justify-end">
                <Link to="/contacto" className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--terracota)] text-[var(--lino)] text-xs uppercase tracking-[0.2em] hover:bg-[var(--lino)] hover:text-[var(--negro)] transition-all duration-500">
                  Agenda una consulta <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const testimonials = [
  {
    quote: "Excelente servicio. Adquirí mi casa de Infonavit y me apoyó en todo lo relacionado hasta la entrega de las llaves. Recomendado al 100.",
    name: "Jose Perez Álvarez",
    photo: "data:image/jpeg;base64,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",
    role: "Recomienda Xpert Home en Facebook",
  },
  {
    quote: "Me quedo satisfecho por el gran trabajo que me hizo, siempre fue amable y atento en los detalles, lo recomiendo.",
    name: "Rami Julian",
    photo: "data:image/jpeg;base64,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",
    role: "Recomienda Xpert Home en Facebook",
  },
  {
    quote: "Sin palabras, así se queda uno cuando es parte de Israel Arquitectos.",
    name: "Abril Gudiño Covarrubias",
    photo: "data:image/jpeg;base64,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",
    role: "Recomienda en Facebook",
  },
  {
    quote: "Recomiendo al Arquitecto Ivan Pérez como una persona honesta y responsable, sí lo volvería a contratar.",
    name: "Juan Carlos Gudiño",
    photo: "data:image/jpeg;base64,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",
    role: "Recomienda Xpert Home en Facebook",
  },
];

function TestimonialsSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <section className="py-32 bg-[var(--arena)]/40">
      <div className="container-edit max-w-4xl">
        <Reveal>
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.3em] text-accent">— Testimonios</span>
            <Quote size={36} className="text-accent mx-auto mt-8" strokeWidth={1} />
          </div>
        </Reveal>

        <Carousel opts={{ loop: true, align: "start" }} setApi={setApi}>
          <CarouselContent>
            {testimonials.map((t) => (
              <CarouselItem key={t.name}>
                <div className="text-center px-4 md:px-10">
                  <blockquote className="font-display text-2xl md:text-4xl leading-snug text-balance italic min-h-[180px] flex items-center justify-center">
                    "{t.quote}"
                  </blockquote>
                  <img src={t.photo} alt={t.name} className="mx-auto mt-8 h-16 w-16 rounded-full object-cover" />
                  <p className="mt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {t.name} · {t.role}
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="hidden md:block">
            <CarouselPrevious className="-left-4" />
            <CarouselNext className="-right-4" />
          </div>
        </Carousel>

        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Ir al testimonio ${i + 1}`}
              onClick={() => api?.scrollTo(i)}
              className={`h-1.5 transition-all duration-500 ${current === i ? "w-8 bg-[var(--terracota)]" : "w-1.5 bg-muted-foreground/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

