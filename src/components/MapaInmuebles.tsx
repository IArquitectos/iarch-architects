import { useEffect, useRef } from "react";

export type PinMapa = {
  ficha: string;
  name: string;
  price: string;
  lat: number;
  lng: number;
};

let maplibrePromise: Promise<any> | null = null;

function cargarMaplibre(): Promise<any> {
  if (maplibrePromise) return maplibrePromise;
  maplibrePromise = new Promise((resolve, reject) => {
    const w = window as any;
    if (w.maplibregl) {
      resolve(w.maplibregl);
      return;
    }
    if (!document.querySelector('link[data-maplibre]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css";
      link.setAttribute("data-maplibre", "1");
      document.head.appendChild(link);
    }
    const script = document.createElement("script");
    script.src = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js";
    script.async = true;
    script.onload = () => resolve((window as any).maplibregl);
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return maplibrePromise;
}

import { logoLlaveBlanco } from "../data/logo-llave-blanco";

const PIN_HTML = `<div style="position:relative;width:36px;height:46px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))"><svg viewBox="0 0 36 46" width="36" height="46"><path d="M18 45 C18 45 3.5 28.5 3.5 17.5 a14.5 14.5 0 1 1 29 0 C32.5 28.5 18 45 18 45 Z" fill="#E02424" stroke="#ffffff" stroke-width="2"/></svg><img src="${logoLlaveBlanco}" alt="" style="position:absolute;left:50%;top:17px;transform:translate(-50%,-50%);width:17px;height:17px"/></div>`;

export function MapaInmuebles({
  items,
  onVerFicha,
  altoClass,
  sinBorde,
}: {
  items: PinMapa[];
  onVerFicha: (ficha: string) => void;
  altoClass?: string;
  sinBorde?: boolean;
}) {
  const contRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const cbRef = useRef(onVerFicha);
  cbRef.current = onVerFicha;

  useEffect(() => {
    let cancelado = false;
    cargarMaplibre()
      .then((maplibregl) => {
        if (cancelado || !contRef.current) return;
        if (!mapRef.current) {
          const map = new maplibregl.Map({
            container: contRef.current,
            style: "https://tiles.openfreemap.org/styles/liberty",
            attributionControl: { compact: true },
            cooperativeGestures: false,
          });
          mapRef.current = map;
          contRef.current.addEventListener("click", (ev) => {
            const t = ev.target as HTMLElement;
            const btn = t.closest("[data-ver-ficha]") as HTMLElement | null;
            if (btn) cbRef.current(btn.getAttribute("data-ver-ficha") || "");
          });
        }
        const map = mapRef.current;
        // Calles y avenidas en escala de grises (el estilo base las pinta
        // amarillas): principales mas marcadas, secundarias suaves, calles
        // blancas con borde gris.
        const recolorearCalles = () => {
          try {
            const capas = map.getStyle()?.layers || [];
            capas.forEach((c: any) => {
              if (c.type !== "line" || c["source-layer"] !== "transportation") return;
              const id: string = c.id || "";
              if (id.includes("rail") || id.includes("ferry") || id.includes("path")) return;
              let color = "#ffffff";
              if (id.includes("casing")) color = "#d8dade";
              else if (id.includes("motorway") || id.includes("trunk")) color = "#dde0e3";
              else if (id.includes("primary")) color = "#e7e8ea";
              else if (id.includes("secondary") || id.includes("tertiary")) color = "#f4f4f5";
              map.setPaintProperty(c.id, "line-color", color);
            });
          } catch {}
        };
        const ponerPines = () => {
          if (cancelado) return;
          markersRef.current.forEach((m) => m.remove());
          markersRef.current = [];
          const bounds = new maplibregl.LngLatBounds();
          let hay = false;
          items.forEach((p) => {
            const el = document.createElement("div");
            el.innerHTML = PIN_HTML;
            const popup = new maplibregl.Popup({ offset: 46, closeButton: false, maxWidth: "240px" }).setHTML(
              `<div style="min-width:170px"><div style="font-weight:600;font-size:14px;margin-bottom:2px;">${p.name}</div><div style="color:#b4552d;font-weight:600;margin-bottom:8px;">${p.price}</div><button data-ver-ficha="${p.ficha}" style="background:#b4552d;color:#fff;border:none;padding:7px 14px;font-size:11px;letter-spacing:.12em;cursor:pointer;width:100%;">VER FICHA</button></div>`
            );
            const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
              .setLngLat([p.lng, p.lat])
              .setPopup(popup)
              .addTo(map);
            markersRef.current.push(marker);
            bounds.extend([p.lng, p.lat]);
            hay = true;
          });
          if (hay) {
            map.fitBounds(bounds, { padding: 45, maxZoom: 15, duration: 0 });
          } else {
            map.jumpTo({ center: [-103.35, 20.67], zoom: 10 });
          }
          setTimeout(() => mapRef.current && mapRef.current.resize(), 60);
          setTimeout(() => mapRef.current && mapRef.current.resize(), 500);
        };
        if (map.loaded()) { recolorearCalles(); ponerPines(); }
        else map.once("load", () => { recolorearCalles(); ponerPines(); });
      })
      .catch(() => {});
    return () => {
      cancelado = true;
    };
  }, [items]);

  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markersRef.current = [];
      }
    };
  }, []);

  return (
    <div
      ref={contRef}
      className={`w-full ${altoClass ?? "h-[68vh] lg:h-[600px]"} ${sinBorde ? "" : "border border-border/60"}`}
      style={{ zIndex: 0 }}
    />
  );
}
