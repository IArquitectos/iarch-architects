import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { faviconLlave } from "../data/favicon-llave";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/servicios", label: "Servicios" },
  { to: "/desarrollos", label: "Desarrollos" },
  { to: "/inmuebles", label: "Inmuebles" },
  { to: "/proyectos", label: "Proyectos" },
] as const;

export function Navbar({ soloMarca = false }: { soloMarca?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Marca por seccion (reparto de Ivan): Inmuebles = Llave en Mano,
  // Proyectos = IArquitectos, el resto = Grupo Inmobiliario Mx.
  const marca = pathname.startsWith("/inmuebles")
    ? "Llave en Mano"
    : pathname.startsWith("/proyectos")
      ? "IArquitectos"
      : "Grupo Inmobiliario Mx";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[var(--lino)]/85 backdrop-blur-md border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="container-edit flex items-center justify-between h-20">
        <Link to={soloMarca ? "/inmuebles" : "/"} className="flex items-center gap-2.5 group">
          {soloMarca && <img src={faviconLlave} alt="Llave en Mano" className="h-10 w-10 object-contain" />}
          <span className="flex items-baseline gap-1">
            <span className="font-display text-2xl leading-none tracking-tight text-foreground">{marca}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent translate-y-[-2px] transition-transform group-hover:scale-150" />
          </span>
        </Link>

        {soloMarca ? (
          <a
            href="https://wa.me/message/TUG6HYDJNVFVE1"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-5 py-2.5 text-[12px] leading-none uppercase tracking-[0.2em] border border-foreground/80 text-foreground hover:bg-foreground hover:text-[var(--lino)] transition-all duration-500"
          >
            WhatsApp
          </a>
        ) : (
        <>
        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[13px] leading-none uppercase tracking-[0.18em] text-foreground/80 link-underline"
              activeProps={{ className: "text-accent" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contacto"
            className="inline-flex items-center px-5 py-2.5 text-[12px] leading-none uppercase tracking-[0.2em] border border-foreground/80 text-foreground hover:bg-foreground hover:text-[var(--lino)] transition-all duration-500"
          >
            Agenda una Consulta
          </Link>
        </div>

        <button
          aria-label="Menú"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 text-foreground"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        </>
        )}
      </div>

      {/* Mobile menu */}
      {!soloMarca && (
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-out bg-[var(--lino)] border-t border-border ${
          open ? "max-h-[600px]" : "max-h-0"
        }`}
      >
        <nav className="container-edit flex flex-col py-8 gap-6">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-display text-3xl text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contacto"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex justify-center px-5 py-3 text-[12px] uppercase tracking-[0.2em] bg-foreground text-[var(--lino)]"
          >
            Agenda una Consulta
          </Link>
        </nav>
      </div>
      )}
    </header>
  );
}
