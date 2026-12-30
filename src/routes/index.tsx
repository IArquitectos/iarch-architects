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
    photo: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCACgAKADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6pooooAKKKKACiiigAoooNABRSUtABmijNGaACijNFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFV7y8gsoTLcypGg7saAJ6M8e1ebeMPidDpVszaZaG5YnaJHO1c/1rxzXviV4o1WRg2otaxHotsNnFQ5pGkabZ9Sz3ltbqWnnijA7s4FZM/jDw9AxWbWLNGHYyV8kSXE11J5lxNLM55LOxqRFGeeaj2hfsT6vTxt4af7mt2R/7aVp2er6feDNrewSj/ZcV8hnZjoAaegCsNrEH1DEUvaj9gu59jBgwyCCPalr5X0bxJr+nEfYdSuUjB4Rm3L+VdtYfGh9KjUeJI4ZVHBkhOD+VNVUS6Elqj3OiuU8HePvDni6EPoupQyyd4WO11+orqq1TuYtNC0UUUwCiiigAooooAKQkAZPQUjsEUsxAUckmvMPF/jYXd0+m6XJtjHyyTDv7CplKw4xcmdD4l8ZQaezW9gBPcjqf4Urz69vbnUZ/OvZmkfqBnhfoKo9CR39TUqmsXK50xgkYHjpT/YwYDO1xXnBPJr1bxJD52iXS7SflJFeOGZgSuKkpGlEQADU6uCeDVaytZ7gAkEJ6mrdxPY6RCHupQGx0J60mzWMXLYtRW8j8jIFQahqVjpcZM8yGT+6DzXIa14vublzFZ/uoemQOSK5srJcSea5Z89STWbkkdEaHWR1Gq+MLm6Bisk8pP73esAl7qQtOzux6knvUcvlW65Y1Hb6jH5vyqT9DUatXG1FaF6GGbTLmC+sZJIJUbO+M4Ir61+HXj+ZtFsP7WdriJ4xmc/eB96+W4LhbqOOHYVc8c88eteueA5ozpPkK2TGcMPStaU2tzjrU77H0/aXUN3As1vIskbDIZTU9eKeHNdudDuAYiWtWPzxZ/UV67pGo2+qWSXNo4ZGHI7j611xlc45RsXqKKKokKSl7Vx/xJ8Tp4d0QlGH2u4+SJf5mk3YcVd2Ob+Jfi9vNfSdMkxgfvpFP6CvNY28shl7d6gQyTSNNvJZjuYnqTVqMAqcjk1zSnc7FT5Ua9tOJo1bv0qYnB4rMs3EBO4gJ3JrH1zxpp+nh1hfzJAccc0XA6i8eNbSTznVVZSOT1ryl4bSwZ7i8mUjJIGayvEHi/UdRbZZxSAseDg8VyOr2Or2txDcaxHMiTDKb+9JhFXZ1Gq+KXkBi09QidN1c/JbtdSb7mVpCeeT0psUZAVguWxwKsf2fdzRs7vsABO1a5uZs9CNoohbToBkCQE46CprW3DW7RrgOp6msiOdopsNneDg11DaaGtluFZhKBuwOlQ3Z6mzfMtDndcsljhZjuJasiwKg5VMkcV0eqkSxKW+9npWba2RMwMQJJPTFb+0SiYRw8pSOl8PbpLm3JjK7vl5r1XwXarax3ODyzCuG8PWZh2POMEdBjkV2/h25AuXjJ4YZFYUqqcrF4jDuMbnU7sVreGtcl0O+WRDutnOJU9vUVjg560v8q707HkyVz3yzuYry2jngYNG4ypFTivL/AIc64bW8OmXD5hkOYif4T6V6eK3Tuc7VhHYKhZjgAZNfOPxC1NvEHiaeXcTbwExRDPGB3r2j4i6sNJ8MXDhtsk5EKH0Jrw+4txHErR8jHX1rnrT1sdOHhpzGbaSGIlW6DitCMq+AOtZ9xzyOPWpLS4AOO9YXOssanIos5I35yMY9az9A03RJ1KPYQ+eOpcZyadrJL7SDWMJ2gmEkZwynP1rSJlJHeW1ja2wUQW8SgdgorD+IugJrvh6RgP8ASYPnQ9/pWpo+ox39uHVsSAYK1ogAoVk5Vhg02RF2Z8/6VbkwqJ1+dByDWjKhKqEz7itnxHoz6RrcjRjNtO29OOntVHD78onH0rjnLlZ6FODmclf2A+0ucHdngV6x4VtbeTR40miBkKckiuQjsJrmYyFOFHNdTYalbWAiSSZVcr90msPaOR3Qp8pneIfDVs53RqFce1VNM0Mq6bRGw9ata74qRLgJFH5xY7cCr9kk4sVuY1PPO30qZXsbRSJjpjRoWLL06CmRFrbbKMgqevrVpLpZVxnnuKgvsNZsBkd+tRT92RFazi0dhaSmaCOT+8M1MeOtYmi39uLG3RpV37e5rVWZWOd64+texGSsj56cWmWEdkYOjFXU5Ujsa9t8LaouraLb3OR5m3bIPRhXhcl3bxLmSZFHqW4rr/hJ4jtX1m50mOcP5q+amDxkda2g9TCcdCX4yz/aLmxsgSVjBkce/b+tcHaTK0RifAxwM1ufFTXLWz8Q3klzIo2IsarnkkV58uoT3BFw0gghzlc9686rN+0Z6tGmlSSNS/XYSR0NZ6Ha3FXre7g1CJlWRGkXjANV3QqDhTkHGKakRKLQksyyIEk4NZdzCNzYAPNaN2hwrgc9xVFjgknoa6IswkN0u6NlchgfkPBFdxbTiWNWB61wky4wcda1dC1Aqwhlbj+EmrRnynQ67YxanpUkTD96BuQ9wa4C3t2X5HGGBwwPY16RC4GNzZrkvEkCWup714SfnPvXLiYXV0d2Eq8r5WQSKkNmwjAJOAT61zeu6H9om88S4YDha35X3QFehHOK5vWNUiivBGzYPcVxwVj0J1LaIo29glo29nDt2PpW5p+vrbQMkzgL6GudtElu5Xa2iZgT1bgVYfQ03M9/Lj/ZU1rcjlludBZ6nb3sgWBkDZ6irF6SsbK2RkYrA03w8EmE1g7YBzknirN/JdxLsuMH/a9qfJqZupbRjCzebGqMflXHWr0LSKhPmN+dYujz/armR1O5VOOK2zwTkgV1U1oebVld6EM6yOeGLZ9TWl4D1OTRfGWl3ch2xLMFkP8AsnrVCT2NYmp3Mi3AgjPQb2b0reLszCS0O1+J1tLd/EnVZZ3JginIVOxxXJa5q+qNbtHptoPLU7SzDJH0r2Hx9psTeLNSZ0yXkLZ+tc6nhm2kO4koD1ANefKdps9uhTvTRwfgWz1RtSE90z7SMsPeu/vVKgSA8Dhh7Vs6fY2ljCyxKM4xn1rLv5QrsB93v9Knnuyp0roplQUwG5PI9xVOeA8+narsMYYFAenKn19qmMQlgz0rqjK6PMqRszDBDKQ3WoMGMg9xzmrN0hjc4GMVBJ865zWiZnY6fw/f/aYjHIRvXpVzV7BNSsmiK/vByjA8g1w9ndm0ullB4B5rvLS4E0KSIcq3NN+8iXo7o4MyPHdtHP8AI6jBU1zE2ns2vSXMhDxjoDWt8T/EFrp2uQW4XErLlzVCx1OC4QBHRtw55rB0banVDEXIptTuYi6w26LH0GKhtbS/v5FLF8E5x2roIkt0IYqrAdjU02pxWpCoFVuuKwlFo6VWbRrWNsLWzWN8A45xXDeNtXS2tZlRgH5Vea0tT8URQ2s2T8xHHNeTa9qT6hdEhiV7V1UKd9zjr1VFHbeBJN2kvJuJdnIxXYJ/q84yT1zXBfD2VTHLCT84wcHvXdxnBAJ4rdxszkTuhCOB6VRmtEaZ2IO9uc/0rQfk8HjNRTkbTzSRT2PeviRaFPEcrhcLJEpB9xnNcJqN5HaqqPMqSH+HvXpnxujlt9JttRt1LGNjG2B0Dd/0rwzRbK3k1Oa8vXJPLZduPpXDiKbU2exgJ89JJHQ3EtykG9VLAjNYMs0l2zR52N6Gl13xtp9sJILM/aJugI+6Kt+G7Zl0lLq6P+kXH7xh2XPasHFrVnbODirliyjaK2t2bJZRtz61a3CCUg/cfkVWnnCBQOg6Co5JDPZAj7yVvTmjyqsG3csX9mJELr+lYYi2kr+FbmmXizKVYjPTBqlqUQgvEHRZDwa35jncTFmgwxXHXmr2na2ul2sgujlAPl+tS3kAEYmU5xWZqNitzayRkcOuVIq4Mymjxzxrqbax4hnuScs/GPSsu1vJ7KYPGxyPWtHxHo0+lX53BtrMefSsoxl87jk12JJo43JxZ2Nj4wXYBNuUgc1Df+JoXZmQszY6Vx/kvngZppif+6azeHi3c0+sStYvX+pTXZ+clV9BVaBCWBI4qSC0LkF+BVtYgowK2jFR0MZTctzY8HT+RrEYPAk4r03YMLzXkWnSeVqVu56BxXrgO6FSPY1hUWptTd0OZMDg5qNbd7uaO3iGZZW2KPenjKjdjiut+EulHVvHen/LmK3Jnb04/wD11MdWXJ2R9J+KNMXVtBvLNgCZIztz2NfEHjC61NNXubG6U2yxOU8tRjNfejdK+cPjt4bfSPEMespbpNpt58suV5if1H1/pSxEftI6srxSoyalszxXw9pTXNzDJMjCFTuJI+9XqdqWe35UhQMDPpUGix2L26yxOjjGf932qXWdWhggKRMNxOK8uo2z3JVva7GHrF3suBGpzg4NT6bchjJET16D1rEmEkkofqX55q3bBo5FYctWUHqZSp3JXeW3vyEz8/GPQ1uXoOoaQJQMSx8+4IqWPTxIgmcAuRkVYijEcbIw4ZT+ddMZ2OOcOhUskFzZsrDGBUPlK+nkDHmQnj6VPGwtoJAW7YFYel3EkhvVkyEYkg1qp2MJU2ZvirR11GxkYICpGGwOnvXjl1bSWd3JBKPmQ4z617zpkwIEUhBDcHPevLfiPa/Y9cCMo3EZDAfeXtXdh58xwV6fKcuoz0pxTmhRjFSV1HGIBgdKRvWnikcZFIZCxKkMvUc16rodybnTbeUHPyjP1rywjiu58DXWbB4c8q3FZVUbUmdaWyCW4r3T9nvQGtNJu9XnTDXbbYs9lHf8a8f8NaPN4g1u2061BzKw3n+6vc19aaTYw6bptvZ2yhYoUCKB7VEEOpLoWzmsjxTolt4g0W5068UGOVcA9wexrYoNatXVjJOzufEHjTw/qXhnW3s5HkieF85TgSJ6irA0e4ljW6t5TNEw3ZzX078TvA1v4t0smMLHqMIJhkx+h9q+fdIS40m9l02+iMcsR2tGex/wrycTScWe5g8QpK3UxrYFnKuCMVraZbm4ukVRlc8kdq2ZdJt7mTzB8pJydver9nbR2ce2BMZ6k9a47anoc6sXWjjWJUXHArKmuEmnkji5EXDkdj6Uate/Y0SJMm5uPljHp70um2K29uIk55yzf3j3rboc8ndlSO0M252BKA8e9Vrq0bBEaYQ9a6mKFfL24xxTJIBzxWTk7mkYpnnl9FJaxF4wTIh3AeteafETX49WuLVY0AkhBDnvn3r3i/s1kByo/KvEfiP4ZNhem+hTFvIfnx2Nd2DqpOzODH0fd5kcqpJANPBpqAbRjpS16x4dhc0ZzSZoUZJpjA1veCZiupPB3kGVHqawWGTgda+lf2cfhFI00HijxHEVVfmtLdh1/wBo1Mlcadj1j4NeDToOl/2hfpjULoA4P/LNfSvShQAAOKUDFSlYbdz/2Q==",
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

