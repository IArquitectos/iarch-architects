import { Link } from "@tanstack/react-router";

const tabs = [
  { label: "Desarrollos", to: "/desarrollos" },
  { label: "Inmuebles", to: "/inmuebles" },
  { label: "Proyectos", to: "/proyectos" },
] as const;

export type CatalogTab = (typeof tabs)[number]["label"];

export function CatalogTabs({ active }: { active: CatalogTab }) {
  return (
    <div className="flex flex-wrap gap-2 mb-12 border-b border-border pb-6">
      {tabs.map((t) =>
        t.label === active ? (
          <span
            key={t.label}
            className="px-4 py-2 text-[11px] uppercase tracking-[0.2em] bg-foreground text-[var(--lino)]"
          >
            {t.label}
          </span>
        ) : (
          <Link
            key={t.label}
            to={t.to}
            className="px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-all duration-300"
          >
            {t.label}
          </Link>
        ),
      )}
    </div>
  );
}
