import { memo, useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { getGaleria, idDe, type Property } from "../lib/propiedades";
import { logoLlave } from "../data/logo-llave";

// Tarjeta de propiedad para la pantalla de resultados en celular
// (llaveenmano.mx): rectángulo blanco con esquinas redondeadas completas,
// fotos deslizables a ambos lados con puntos indicadores y datos básicos.
// Vive en su propio archivo para que sus nombres no choquen con los de la
// pantalla que la usa (el choque de «Map» en inmuebles.tsx tronó la página
// el 2 ene 2027). La galería completa se pide bajo demanda con getGaleria
// cuando la tarjeta se acerca a la pantalla; nunca se carga en la lista,
// porque eso infló la página de 6 MB a 20 MB.

const imgDe = (src: string) => (src === "logo-llave" ? logoLlave : src);

const galeriaCache: Record<string, string[]> = {};

export const TarjetaMovil = memo(function TarjetaMovil({ p, onOpen }: { p: Property; onOpen: (p: Property) => void }) {
  const [fotoIdx, setFotoIdx] = useState(0);
  const [galeria, setGaleria] = useState<string[] | null>(() => galeriaCache[idDe(p)] ?? null);
  const refTarjeta = useRef<HTMLElement>(null);
  useEffect(() => {
    if (galeria !== null) return;
    const el = refTarjeta.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          io.disconnect();
          getGaleria({ data: idDe(p) })
            .then((g) => {
              const lista = Array.isArray(g) ? (g as string[]) : [];
              galeriaCache[idDe(p)] = lista;
              setGaleria(lista);
            })
            .catch(() => {
              galeriaCache[idDe(p)] = [];
              setGaleria([]);
            });
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fotos = (galeria && galeria.length > 0 ? galeria : [p.img]).map(imgDe);
  const total = fotos.length;
  const maxPuntos = 7;
  let inicioPuntos = 0;
  if (total > maxPuntos) {
    inicioPuntos = Math.min(Math.max(fotoIdx - 3, 0), total - maxPuntos);
  }
  const puntos = fotos.slice(inicioPuntos, inicioPuntos + maxPuntos);
  return (
    <article ref={refTarjeta} className="shrink-0 overflow-hidden rounded-3xl bg-white shadow-[0_10px_36px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
      <div className="relative">
        <div
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [touch-action:pan-x_pan-y] [&::-webkit-scrollbar]:hidden"
          onScroll={(e) => {
            const el = e.currentTarget;
            if (el.clientWidth > 0) {
              const idx = Math.round(el.scrollLeft / el.clientWidth);
              if (idx !== fotoIdx) setFotoIdx(Math.max(0, Math.min(idx, total - 1)));
            }
          }}
        >
          {fotos.map((f, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] w-full shrink-0 cursor-pointer snap-center overflow-hidden"
              onClick={() => onOpen(p)}
            >
              <img src={f} alt={p.name} loading="lazy" width={900} height={675} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
        </div>
        {total > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex items-center justify-center gap-1.5">
            {puntos.map((_, i) => {
              const real = inicioPuntos + i;
              const activo = real === fotoIdx;
              return (
                <span
                  key={real}
                  className={`rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.45)] ${activo ? "h-2 w-2 bg-white" : "h-1.5 w-1.5 bg-white/55"}`}
                />
              );
            })}
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <MapPin size={12} /> {p.loc}
        </p>
        <h3 className="mt-1.5 cursor-pointer font-display text-xl leading-tight" onClick={() => onOpen(p)}>
          {p.name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{p.detail}</p>
        <p className="mt-2 font-display text-2xl">{p.price}</p>
      </div>
    </article>
  );
});
