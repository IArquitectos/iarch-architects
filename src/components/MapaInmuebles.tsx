import { useEffect, useRef } from "react";

export type PinMapa = {
  ficha: string;
  name: string;
  price: string;
  lat: number;
  lng: number;
};

let leafletPromise: Promise<any> | null = null;

function cargarLeaflet(): Promise<any> {
  if (leafletPromise) return leafletPromise;
  leafletPromise = new Promise((resolve, reject) => {
    const w = window as any;
    if (w.L) {
      resolve(w.L);
      return;
    }
    if (!document.querySelector('link[data-leaflet]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      link.setAttribute("data-leaflet", "1");
      document.head.appendChild(link);
    }
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = () => resolve((window as any).L);
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return leafletPromise;
}

import { logoLlaveBlanco } from "../data/logo-llave-blanco";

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
  const layerRef = useRef<any>(null);
  const cbRef = useRef(onVerFicha);
  cbRef.current = onVerFicha;

  useEffect(() => {
    let cancelado = false;
    cargarLeaflet()
      .then((L) => {
        if (cancelado || !contRef.current) return;
        if (!mapRef.current) {
          const map = L.map(contRef.current, { scrollWheelZoom: true, zoomControl: false });
          L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
            attribution: "&copy; Esri &copy; OpenStreetMap contributors",
            maxZoom: 16,
          }).addTo(map);
          L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
            maxZoom: 16,
          }).addTo(map);
          layerRef.current = L.layerGroup().addTo(map);
          mapRef.current = map;
          contRef.current.addEventListener("click", (ev) => {
            const t = ev.target as HTMLElement;
            const btn = t.closest("[data-ver-ficha]") as HTMLElement | null;
            if (btn) cbRef.current(btn.getAttribute("data-ver-ficha") || "");
          });
        }
        const L2 = L;
        const capa = layerRef.current;
        capa.clearLayers();
        const puntos: any[] = [];
        items.forEach((p) => {
          const icon = L2.divIcon({
            className: "pin-logo-wrap",
            html: `<div style="position:relative;width:36px;height:46px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))"><svg viewBox="0 0 36 46" width="36" height="46"><path d="M18 45 C18 45 3.5 28.5 3.5 17.5 a14.5 14.5 0 1 1 29 0 C32.5 28.5 18 45 18 45 Z" fill="#E02424" stroke="#ffffff" stroke-width="2"/></svg><img src="${logoLlaveBlanco}" alt="" style="position:absolute;left:50%;top:17px;transform:translate(-50%,-50%);width:17px;height:17px"/></div>`,
            iconSize: [36, 46],
            iconAnchor: [18, 45],
            popupAnchor: [0, -42],
          });
          const marker = L2.marker([p.lat, p.lng], { icon });
          marker.bindPopup(
            `<div style="min-width:170px"><div style="font-weight:600;font-size:14px;margin-bottom:2px;">${p.name}</div><div style="color:#b4552d;font-weight:600;margin-bottom:8px;">${p.price}</div><button data-ver-ficha="${p.ficha}" style="background:#b4552d;color:#fff;border:none;padding:7px 14px;font-size:11px;letter-spacing:.12em;cursor:pointer;width:100%;">VER FICHA</button></div>`
          );
          marker.addTo(capa);
          puntos.push([p.lat, p.lng]);
        });
        if (puntos.length) {
          mapRef.current.fitBounds(puntos, { padding: [35, 35] });
        } else {
          mapRef.current.setView([20.67, -103.35], 11);
        }
        setTimeout(() => mapRef.current && mapRef.current.invalidateSize(), 60);
        setTimeout(() => mapRef.current && mapRef.current.invalidateSize(), 500);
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
        layerRef.current = null;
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
