import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Bath, BedDouble, Building2, Car, ChevronDown, ChevronLeft, ChevronRight, Heart, LandPlot, List, Map, MapPin, Ruler, Share2, SlidersHorizontal, Tag } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { MapaInmuebles } from "../components/MapaInmuebles";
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
import { galaxiaFotos } from "../data/galeria-galaxia";
import { valleTejedaFotos } from "../data/galeria-valle-de-tejeda";
import { cimaSolFotos } from "../data/galeria-cima-del-sol-ii";
import { terravistaFotos } from "../data/galeria-terravista";
import { almaterraFotos } from "../data/galeria-almaterra-33h";
import { ranchoCruzFotos } from "../data/galeria-rancho-de-la-cruz";
import { casaBlancaFotos } from "../data/galeria-casa-blanca";
import { realValleFotos } from "../data/galeria-real-del-valle";
import { atlasFotos } from "../data/galeria-atlas";
import { colinasRoblesFotos } from "../data/galeria-colinas-de-los-robles";
import { estadioFotos } from "../data/galeria-infonavit-estadio";
import { logoLlave } from "../data/logo-llave";
import { GALERIA_TERRENO } from "../data/galeria-terreno";
import { GALERIA_ALTATERRA } from "../data/galeria-altaterra";
import { GALERIA_PUERTA_DEL_LLANO } from "../data/galeria-puerta-del-llano";
import { GALERIA_RINCONADAS } from "../data/galeria-rinconadas-de-zapopan";
import { GALERIA_PARQUES_DEL_BOSQUE } from "../data/galeria-parques-del-bosque";
import { GALERIA_ALMATERRA_PP } from "../data/galeria-almaterra-primer-piso";
import { GALERIA_VALLE_DEL_SUR } from "../data/galeria-valle-del-sur";
import { GALERIA_TERRALZA } from "../data/galeria-terralza";
import { GALERIA_BALCONES } from "../data/galeria-balcones-de-santa-maria";
import { GALERIA_MEZCALES } from "../data/galeria-mezcales";
import { GALERIA_HACIENDA_SANTA_FE } from "../data/galeria-hacienda-santa-fe";
import { GALERIA_COLINAS_TONALA } from "../data/galeria-colinas-de-tonala";
import { GALERIA_MIRADOR_OLIVA } from "../data/galeria-mirador-oliva";
import { GALERIA_MIRADOR_NARDO } from "../data/galeria-mirador-nardo";
import { GALERIA_CHULAVISTA } from "../data/galeria-chulavista-vi";
import { GALERIA_HACIENDA_SANTA_FE_COFRADIA } from "../data/galeria-hacienda-santa-fe-cofradia";
import { GALERIA_VALLE_ENCINOS } from "../data/galeria-valle-de-los-encinos";
import { GALERIA_PEDREGAL_SANTA_MARTA } from "../data/galeria-pedregal-santa-marta";
import { GALERIA_PUERTA_SERENA } from "../data/galeria-puerta-serena";
import { GALERIA_LA_PROVIDENCIA } from "../data/galeria-la-providencia";
import { GALERIA_ALBEREDA } from "../data/galeria-albereda";
import { GALERIA_VISTAS_PEDREGAL } from "../data/galeria-vistas-del-pedregal";
import { GALERIA_LOS_CANTAROS } from "../data/galeria-los-cantaros";
import { GALERIA_LOMAS_DEL_SUR } from "../data/galeria-lomas-del-sur";
import { GALERIA_LAS_LILAS } from "../data/galeria-las-lilas";
import { GALERIA_LOS_CANTAROS_PINTORES } from "../data/galeria-los-cantaros-pintores";
import { GALERIA_QUINTAS_DEL_VALLE } from "../data/galeria-quintas-del-valle";
import { GALERIA_ARVENTO } from "../data/galeria-arvento";
import { GALERIA_VALLE_DE_TEHUACAN } from "../data/galeria-valle-de-tehuacan";
import { GALERIA_CANADAS_DEL_BOSQUE } from "../data/galeria-canadas-del-bosque";
import { GALERIA_HACIENDA_LOS_FRESNOS } from "../data/galeria-hacienda-los-fresnos";
import { GALERIA_VALLE_DE_LA_HUASTECA } from "../data/galeria-valle-de-la-huasteca";
import { GALERIA_VILLA_LIVERPOOL } from "../data/galeria-villa-liverpool";
import { GALERIA_CIMA_SAN_MIGUEL } from "../data/galeria-cima-san-miguel";
import { GALERIA_LAS_MORAS } from "../data/galeria-las-moras";
import { GALERIA_VILLA_FONTANA_AQUA_LEGANES } from "../data/galeria-villa-fontana-aqua-leganes";
import { GALERIA_VALLE_DEL_NOGAL } from "../data/galeria-valle-del-nogal";
import { GALERIA_VILLA_DE_BURDEOS } from "../data/galeria-villa-de-burdeos";
import { GALERIA_CANADAS_DEL_BOSQUE_849 } from "../data/galeria-canadas-del-bosque-849";
import { GALERIA_SAN_JOSE_DEL_CASTILLO } from "../data/galeria-san-jose-del-castillo";
import { GALERIA_FUENTE_CALIZA } from "../data/galeria-fuente-caliza";
import { GALERIA_LA_AZUCENA } from "../data/galeria-la-azucena";
import { GALERIA_CASTANA } from "../data/galeria-castana";
import { GALERIA_JARDIN_DE_LA_PRIMAVERA } from "../data/galeria-jardin-de-la-primavera";
import { GALERIA_PARQUES_DEL_CASTILLO } from "../data/galeria-parques-del-castillo";
import { GALERIA_VILLA_SUR_MARSELLA_TN } from "../data/galeria-villa-sur-marsella-tn";
import { GALERIA_VILLA_SUR_MARSELLA_SN } from "../data/galeria-villa-sur-marsella-sn";
import { GALERIA_MIRADOR_ENCINOS_MARSELLA_SN } from "../data/galeria-mirador-encinos-marsella-sn";
import { GALERIA_MIRADOR_ENCINOS_MARSELLA_1N } from "../data/galeria-mirador-encinos-marsella-1n";
import { GALERIA_VILLA_BURDEOS_1800 } from "../data/galeria-villa-burdeos-1800";
import { GALERIA_HACIENDA_COPALA_QUETZAL_2N } from "../data/galeria-hacienda-copala-quetzal-2n";
import { GALERIA_HACIENDA_COPALA_QUETZAL_3N } from "../data/galeria-hacienda-copala-quetzal-3n";
import { GALERIA_VILLA_SUR_MARSELLA_PN } from "../data/galeria-villa-sur-marsella-pn";
import { GALERIA_RINCONADA_DE_LA_ESPERANZA } from "../data/galeria-rinconada-de-la-esperanza";
import { GALERIA_VILLA_FONTANA_DIAMANTE } from "../data/galeria-villa-fontana-diamante";
import { GALERIA_LA_CASTELLANA } from "../data/galeria-la-castellana";
import { GALERIA_CIMA_SANTA_LUCIA } from "../data/galeria-cima-santa-lucia";
import { GALERIA_VALLE_DE_LOS_MOLINOS } from "../data/galeria-valle-de-los-molinos";
import { GALERIA_VALLE_DEL_CIPRES } from "../data/galeria-valle-del-cipres";
import { GALERIA_CHULAVISTA_CERRO_MOCTEZUMA } from "../data/galeria-chulavista-cerro-moctezuma";
import { GALERIA_VILLA_SUR_MARSELLA_PB } from "../data/galeria-villa-sur-marsella-pb";
import { GALERIA_JARDINES_DE_SAN_SEBASTIAN } from "../data/galeria-jardines-de-san-sebastian";
import { GALERIA_TERRALZA_SN } from "../data/galeria-terralza-sn";
import { GALERIA_MIRADOR_ENCINOS_MARSELLA_PB } from "../data/galeria-mirador-encinos-marsella-pb";
import { GALERIA_VILLA_PALENCIA } from "../data/galeria-villa-palencia";
import { GALERIA_MIRADOR_ENCINOS_VERONA_PA } from "../data/galeria-mirador-encinos-verona-pa";
import { GALERIA_PRIVANZA_DE_LA_CEIBA } from "../data/galeria-privanza-de-la-ceiba";
import { GALERIA_ISLA_PENA } from "../data/galeria-isla-pena";
import { GALERIA_MIRADOR_DEL_BOSQUE_NARDO_4N } from "../data/galeria-mirador-del-bosque-nardo-4n";
import { GALERIA_CHULAVISTA_CERRO_DEL_TEZONTLE } from "../data/galeria-chulavista-cerro-del-tezontle";
import { GALERIA_HACIENDA_COPALA_QUETZAL_RG } from "../data/galeria-hacienda-copala-quetzal-rg";
import { GALERIA_FUENTE_BRILLANTE } from "../data/galeria-fuente-brillante";
import { GALERIA_LA_NORIA_III } from "../data/galeria-la-noria-iii";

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
  direccion?: string;
  tipo: string;
  specs: [string, string][];
  descripcion: string;
  galeria?: string[];
  precioNum: number;
  credito?: string;
  gastosNum?: number;
  lat?: number;
  lng?: number;
  comision?: number;
  estado: string;
  municipio: string;
  recamaras?: number;
  banos?: number;
  construccion?: number;
  terrenoM2?: number;
  estac?: number;
};

const properties: Property[] = [
  {
    img: galaxiaFotos[0],
    galeria: galaxiaFotos,
    name: "Galaxia Bonito Jalisco",
    direccion: "Av. de los Robles 107, La Azucena, 45680 Galaxia Bonito Jalisco, Jal.",
    loc: "El Salto, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$540,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1590153",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Galaxia+Bonito+Jalisco,+El+Salto,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Superficie", "46 m²"]],
    descripcion: "Casa dúplex en Galaxia Bonito Jalisco, El Salto. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 540000, gastosNum: 576000, lat: 20.5023889, lng: -103.1965556, comision: 4.5, estado: "Jalisco", municipio: "El Salto", recamaras: 2, banos: 1, construccion: 46, estac: 1,
  },
  {
    img: valleTejedaFotos[0],
    galeria: valleTejedaFotos,
    name: "Valle de Tejeda",
    direccion: "Valle del Loira 19 A, Fracc. Valle de Tejeda, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$724,200 MXN",
    ficha: "https://tuficha.mx/inmueble/1742146",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Valle+de+Tejeda,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "45 m²"], ["Terreno", "59.40 m²"]],
    descripcion: "Casa dúplex en Valle de Tejeda, Tlajomulco de Zúñiga.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 724200, gastosNum: 772000, lat: 20.497521, lng: -103.37608, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 45, terrenoM2: 59.4, estac: 1,
  },
  {
    img: cimaSolFotos[0],
    galeria: cimaSolFotos,
    name: "Cima del Sol II",
    direccion: "C. Cto. cedro 132, Cima Del Sol, 45640 Cima del Sol, Jal.",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$770,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1708889",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cima+del+Sol+II,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "47 m²"], ["Terreno", "85 m²"]],
    descripcion: "Casa en condominio en Cima del Sol II, Tlajomulco de Zúñiga.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 770000, gastosNum: 821000, lat: 20.4769722, lng: -103.4188889, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 47, terrenoM2: 85, estac: 1,
  },
  {
    img: terravistaFotos[0],
    galeria: terravistaFotos,
    name: "Terravista",
    direccion: "C. Luis Guillermo Martínez Mora 7875, Int. 83-G, Fracc. Terravista, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco · Tesistán",
    detail: "Departamento · 2 recámaras",
    price: "$960,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1536028",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Terravista,+Tesist%C3%A1n,+Zapopan,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Superficie", "48 m²"]],
    descripcion: "Departamento en Terravista, zona Tesistán, Zapopan.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 960000, gastosNum: 1023000, lat: 20.7806111, lng: -103.476, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 48, terrenoM2: 48, estac: 0,
  },
  {
    img: ranchoCruzFotos[0],
    galeria: ranchoCruzFotos,
    name: "Rancho de la Cruz",
    direccion: "Cuestpallin 43-1, Rancho de la Cruz, Coyula, 45410 Tonalá, Jalisco",
    loc: "Tonalá, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$976,000 MXN",
    ficha: "https://tuhabi.mx/venta-apartamentos/65762561404/casa-duplex-venta---cuestpallin-43-1-45410-rancho-cruz-coyula-jal",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Rancho+de+la+Cruz,+Coyula,+Tonal%C3%A1,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"]],
    descripcion: "Casa dúplex en Rancho de la Cruz, Tonalá.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 976000, gastosNum: 1040000, lat: 20.645758, lng: -103.226451, comision: 2, estado: "Jalisco", municipio: "Tonalá", recamaras: 2, estac: 1,
  },
  {
    img: almaterraFotos[0],
    galeria: almaterraFotos,
    name: "Almaterra 33H",
    direccion: "Almaterra 1118, Int. 33H, Almaterra Residencial, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$1,160,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1713431",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Almaterra,+Zapopan,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Superficie", "48 m²"]],
    descripcion: "Departamento en Almaterra, Zapopan.",
    credito: "Recursos propios, Bancario",
    precioNum: 1160000, gastosNum: 1236000, lat: 20.7826757, lng: -103.4769745, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 48, estac: 1,
  },
  {
    img: fotoTerreno,
    name: "Terreno Marcelino García Barragán",
    direccion: "Vicente Guerrero 1A, Marcelino García Barragán, 45134 Zapopan, Jal.",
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
    galeria: GALERIA_TERRENO,
    precioNum: 1200000, estado: "Jalisco", municipio: "Zapopan", terrenoM2: 142.79, estac: 0,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Los Ruiseñores",
    direccion: "Arroyo Gambado 347, Los Ruiseñores, 45314 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Casa unifamiliar · 2 recámaras",
    price: "$734,400 MXN",
    ficha: "https://tuficha.mx/inmueble/1788603",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Los+Ruise%C3%B1ores,+Zapopan,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "46 m²"], ["Terreno", "46 m²"]],
    descripcion: "Casa unifamiliar en Los Ruiseñores, Zapopan. Fotos en actualización.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 734400, gastosNum: 783000, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 46, terrenoM2: 46, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Villa Fontana",
    direccion: "Mar Chileno 109, Villa Fontana, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa unifamiliar · 2 recámaras",
    price: "$734,400 MXN",
    ficha: "https://tuficha.mx/inmueble/1753463",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Villa+Fontana,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "44 m²"], ["Terreno", "71 m²"]],
    descripcion: "Casa unifamiliar en Villa Fontana, Tlajomulco de Zúñiga. Fotos en actualización.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 734400, gastosNum: 783000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 71, estac: 1,
  },
  {
    img: estadioFotos[0],
    galeria: estadioFotos,
    name: "Infonavit Estadio",
    direccion: "Monte Olimpo 3092, Infonavit Estadio, 44307 Guadalajara, Jalisco",
    loc: "Guadalajara, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$1,380,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1781166",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Monte+Olimpo+3092,+Infonavit+Estadio,+Guadalajara,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "53 m²"], ["Terreno", "53 m²"]],
    descripcion: "Departamento en Infonavit Estadio, Guadalajara, en cuarto piso.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 1380000, gastosNum: 1470000, lat: 20.714689, lng: -103.317249, comision: 2, estado: "Jalisco", municipio: "Guadalajara", recamaras: 2, banos: 1, construccion: 53, terrenoM2: 53, estac: 1,
  },
  {
    img: realValleFotos[0],
    galeria: realValleFotos,
    name: "Real del Valle",
    direccion: "Valle de San Lázaro 180, Real del Valle, 45654 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$1,550,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1619072",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Real+del+Valle,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "2"], ["Cochera", "1"], ["Construcción", "89 m²"], ["Terreno", "74 m²"]],
    descripcion: "Casa dúplex en Real del Valle, Tlajomulco de Zúñiga. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 1550000, gastosNum: 1651000, lat: 20.5546389, lng: -103.3676111, comision: 4.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 2, construccion: 89, terrenoM2: 74, estac: 1,
  },
  {
    img: casaBlancaFotos[0],
    galeria: casaBlancaFotos,
    name: "Real Casa Blanca",
    direccion: "Casa Blanca 175 Int. 265, Casa Blanca, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Casa dúplex · 3 recámaras",
    price: "$1,871,130 MXN",
    ficha: "https://tuficha.mx/inmueble/1594462",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Real+Casa+Blanca,+Zapopan,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "3"], ["Baños", "3"], ["Cochera", "2"], ["Construcción", "95 m²"], ["Terreno", "85 m²"]],
    descripcion: "Casa dúplex en Real Casa Blanca, Zapopan. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 1871130, gastosNum: 1993000, lat: 20.7838611, lng: -103.47175, comision: 4.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 3, banos: 3, construccion: 95, terrenoM2: 85, estac: 2,
  },
  {
    img: colinasRoblesFotos[0],
    galeria: colinasRoblesFotos,
    name: "Colinas de Los Robles",
    direccion: "Árbol 1720, Loma del Bosque, Colinas de Los Robles, 45134 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Casa en condominio · 3 recámaras",
    price: "$2,530,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1602193",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Colinas+de+Los+Robles,+Zapopan,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "3"], ["Baños", "2"], ["Cochera", "1"], ["Construcción", "82 m²"], ["Terreno", "80 m²"]],
    descripcion: "Casa en condominio en Colinas de Los Robles, Zapopan. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 2530000, gastosNum: 2695000, lat: 20.7670556, lng: -103.4201667, comision: 4.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 3, banos: 2, construccion: 82, terrenoM2: 80, estac: 1,
  },
  {
    img: atlasFotos[0],
    galeria: atlasFotos,
    name: "Atlas",
    direccion: "Calle Río de la Candelaria 1779, Atlas, 44870 Guadalajara, Jalisco",
    loc: "Guadalajara, Jalisco",
    detail: "Casa unifamiliar · 4 recámaras",
    price: "$3,990,000 MXN",
    ficha: "https://tuficha.mx/inmueble/1822981",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Calle+R%C3%ADo+de+la+Candelaria+1779,+Atlas,+Guadalajara,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "4"], ["Baños", "3"], ["Cochera", "1"], ["Construcción", "211 m²"], ["Terreno", "108 m²"]],
    descripcion: "Casa unifamiliar de tres niveles en Atlas, Guadalajara. Lista para habitar.",
    precioNum: 3990000, gastosNum: 4250000, lat: 20.6462161, lng: -103.3314233, comision: 2, estado: "Jalisco", municipio: "Guadalajara", recamaras: 4, banos: 3, construccion: 211, terrenoM2: 108, estac: 1,
  },
  {
    img: GALERIA_ALTATERRA[0],
    galeria: GALERIA_ALTATERRA,
    name: "Altaterra",
    direccion: "Av. Sendero de los Robles 4290, Altaterra, 45134 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Casa unifamiliar · 2 recámaras",
    price: "$2,390,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1728552",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Av.+Sendero+de+los+Robles+4290,+Altaterra,+Zapopan,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "2"], ["Construcción", "77 m²"], ["Terreno", "73 m²"]],
    descripcion: "Casa unifamiliar de dos pisos en Altaterra, Zapopan. Acepta Infonavit, crédito bancario, Fovissste, Cofinavit y recursos propios. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Fovissste, Cofinavit",
    precioNum: 2390000, gastosNum: 2546000, lat: 20.7783889, lng: -103.4243611, comision: 3, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 77, terrenoM2: 73, estac: 2,
  },
  {
    img: GALERIA_PUERTA_DEL_LLANO[0],
    galeria: GALERIA_PUERTA_DEL_LLANO,
    name: "Puerta del Llano",
    direccion: "Av. Ganaderos de Jalisco 13, Puerta del Llano, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Casa en condominio · 3 recámaras",
    price: "$2,378,857 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1629327",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Av.+Ganaderos+de+Jalisco+13,+Puerta+del+Llano,+Zapopan,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "3"], ["Baños", "3"], ["Cochera", "2"], ["Construcción", "96 m²"], ["Terreno", "85 m²"]],
    descripcion: "Casa en condominio en Puerta del Llano, Zapopan. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 2378857, gastosNum: 2534000, lat: 20.7860833, lng: -103.4558889, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 3, banos: 3, construccion: 96, terrenoM2: 85, estac: 2,
  },
  {
    img: GALERIA_RINCONADAS[0],
    galeria: GALERIA_RINCONADAS,
    name: "Rinconadas de Zapopan",
    direccion: "Rinconada del Prado 304, Rinconadas de Zapopan, 45138 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Casa en condominio · 3 recámaras",
    price: "$2,365,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1683835",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Rinconada+del+Prado+304,+Rinconadas+de+Zapopan,+Zapopan,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "3"], ["Baños", "2"], ["Cochera", "1"], ["Construcción", "92 m²"], ["Terreno", "66 m²"]],
    descripcion: "Casa en condominio de tres pisos en Rinconadas de Zapopan. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 2365000, gastosNum: 2519000, lat: 20.7609772, lng: -103.4453896, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 3, banos: 2, construccion: 92, terrenoM2: 66, estac: 1,
  },
  {
    img: GALERIA_PARQUES_DEL_BOSQUE[0],
    galeria: GALERIA_PARQUES_DEL_BOSQUE,
    name: "Parques del Bosque",
    direccion: "Padre Xavier Scheifler de Amezaga 835, Int. 64, Parques del Bosque, 45609 San Pedro Tlaquepaque, Jalisco",
    loc: "San Pedro Tlaquepaque, Jalisco",
    detail: "Casa en condominio · 3 recámaras",
    price: "$2,940,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1588911",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Padre+Xavier+Scheifler+de+Amezaga+835,+Parques+del+Bosque,+Tlaquepaque,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "3"], ["Baños", "3"], ["Cochera", "2"], ["Construcción", "103 m²"], ["Terreno", "113 m²"]],
    descripcion: "Casa en condominio en Parques del Bosque, Tlaquepaque. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 2940000, gastosNum: 3132000, lat: 20.5955833, lng: -103.4135833, comision: 3.5, estado: "Jalisco", municipio: "San Pedro Tlaquepaque", recamaras: 3, banos: 3, construccion: 103, terrenoM2: 113, estac: 2,
  },
  {
    img: GALERIA_ALMATERRA_PP[0],
    galeria: GALERIA_ALMATERRA_PP,
    name: "Almaterra Residencial",
    direccion: "Almaterra 1118, Int. 88D, Almaterra Residencial, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras · Primer piso",
    price: "$1,062,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1725347",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Almaterra+1118,+Almaterra+Residencial,+Zapopan,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"], ["Piso", "1"]],
    descripcion: "Departamento en primer piso en Almaterra Residencial, Zapopan. Listo para habitar.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 1062000, gastosNum: 1132000, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 48, terrenoM2: 48, estac: 1,
  },
  {
    img: GALERIA_VALLE_DEL_SUR[0],
    galeria: GALERIA_VALLE_DEL_SUR,
    name: "Valle del Sur",
    direccion: "Cto. Valle Grande 120, Residencial Valle del Sur, 45601 San Pedro Tlaquepaque, Jalisco",
    loc: "San Pedro Tlaquepaque, Jalisco",
    detail: "Casa unifamiliar · 3 recámaras",
    price: "$3,590,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1806462",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cto.+Valle+Grande+120,+Residencial+Valle+del+Sur,+Tlaquepaque,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "3"], ["Baños", "2"], ["Cochera", "2"], ["Construcción", "142.5 m²"], ["Terreno", "103.8 m²"]],
    descripcion: "Casa unifamiliar en Residencial Valle del Sur, Tlaquepaque. Lista para habitar.",
    credito: "Recursos propios, Bancario, Cofinavit",
    precioNum: 3590000, gastosNum: 3824000, lat: 20.5964093, lng: -103.4055981, comision: 1.5, estado: "Jalisco", municipio: "San Pedro Tlaquepaque", recamaras: 3, banos: 2, construccion: 142.5, terrenoM2: 103.8, estac: 2,
  },
  {
    img: GALERIA_TERRALZA[0],
    galeria: GALERIA_TERRALZA,
    name: "Terralza",
    direccion: "Ramón Orozco S/N, Loma Chica, Tesistán, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras · Desarrollo nuevo",
    price: "$810,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862245",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Terralza+Residencial,+Tesist%C3%A1n,+Zapopan,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "60 m²"]],
    descripcion: "Departamento en el desarrollo Terralza, en Tesistán, Zapopan. Desarrollo nuevo; las imágenes son ilustrativas del desarrollo.",
    precioNum: 810000, gastosNum: 863000, lat: 20.8069125, lng: -103.487772, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 60, estac: 1,
  },
  {
    img: GALERIA_BALCONES[0],
    galeria: GALERIA_BALCONES,
    name: "Balcones de Santa María",
    direccion: "P.º de los Balcones 3880, Int. 2041, Balcones de Santa María, 45608 San Pedro Tlaquepaque, Jalisco",
    loc: "San Pedro Tlaquepaque, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$2,500,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1549991",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Paseo+de+los+Balcones+3880,+Balcones+de+Santa+Mar%C3%ADa,+Tlaquepaque,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "2"], ["Cajón de estacionamiento", "1"], ["Construcción", "68 m²"]],
    descripcion: "Departamento en Balcones de Santa María, Tlaquepaque, en torre con alberca. Listo para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 2500000, gastosNum: 2663000, lat: 20.6119167, lng: -103.3948611, comision: 3.5, estado: "Jalisco", municipio: "San Pedro Tlaquepaque", recamaras: 2, banos: 2, construccion: 68, estac: 1,
  },
  {
    img: GALERIA_MEZCALES[0],
    galeria: GALERIA_MEZCALES,
    name: "Condominio San José, Mezcales",
    direccion: "C. 20 de Noviembre 40, Hermosa Provincia I, 63735 Mezcales, Nay.",
    loc: "Bahía de Banderas, Nayarit",
    detail: "Departamento · 2 recámaras",
    price: "$2,800,000 MXN",
    ficha: "https://www.inmuebles24.com/propiedades/clasificado/veclappa-departamento-en-venta-en-san-jose-mezcales-bahia-de-151763411.html",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=C.+20+de+Noviembre+40,+Hermosa+Provincia,+Mezcales,+Nayarit",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "66.40 m²"], ["Piso", "1"]],
    descripcion: "Departamento 2 en Condominio San José, Mezcales, Bahía de Banderas: cocina integral, balcón, jacuzzi, área de lavado y estacionamiento privado. Recurso propio y crédito bancario. Listo para habitar.",
    precioNum: 2800000, estado: "Nayarit", municipio: "Bahía de Banderas", recamaras: 2, banos: 1, construccion: 66.4, estac: 1,
  },
  {
    img: GALERIA_HACIENDA_SANTA_FE[0],
    galeria: GALERIA_HACIENDA_SANTA_FE,
    name: "Hacienda Santa Fe",
    direccion: "Av. Pacura 154, Hacienda Santa Fe, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa unifamiliar · 2 recámaras",
    price: "$1,050,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1781276",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Av.+Pacura+154,+Hacienda+Santa+Fe,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "90 m²"], ["Terreno", "90 m²"]],
    descripcion: "Casa unifamiliar en Hacienda Santa Fe, Tlajomulco. Lista para habitar.",
    credito: "Recursos propios, Infonavit",
    precioNum: 1050000, gastosNum: 1119000, lat: 20.5121749, lng: -103.3836867, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 90, terrenoM2: 90, estac: 1,
  },
  {
    img: GALERIA_COLINAS_TONALA[0],
    galeria: GALERIA_COLINAS_TONALA,
    name: "Colinas de Tonalá",
    direccion: "Colina Alegre 68, Colinas de Tonalá, 45422 Tonalá, Jalisco",
    loc: "Tonalá, Jalisco",
    detail: "Casa unifamiliar · 3 recámaras",
    price: "$1,790,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1710908",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Colina+Alegre+68,+Colinas+de+Tonal%C3%A1,+Tonal%C3%A1,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "3"], ["Baños", "2"], ["Cochera", "2"], ["Construcción", "76 m²"], ["Terreno", "80 m²"]],
    descripcion: "Casa unifamiliar en Colinas de Tonalá. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 1790000, gastosNum: 1907000, lat: 20.6143611, lng: -103.2083333, comision: 2.5, estado: "Jalisco", municipio: "Tonalá", recamaras: 3, banos: 2, construccion: 76, terrenoM2: 80, estac: 2,
  },
  {
    img: GALERIA_MIRADOR_OLIVA[0],
    galeria: GALERIA_MIRADOR_OLIVA,
    name: "Mirador del Bosque",
    direccion: "Oliva 3N, Carr. a Colotlán KM 8.5, Copalita, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 1 recámara",
    price: "$1,038,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/975348",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Mirador+del+Bosque,+Zapopan,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "1"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "40 m²"]],
    descripcion: "Departamento en Mirador del Bosque, por Carr. a Colotlán, Zapopan. Entrega en 90 días.",
    precioNum: 1038000, gastosNum: 1106000, lat: 20.8577609, lng: -103.4517541, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 1, banos: 1, construccion: 40, estac: 1,
  },
  {
    img: GALERIA_MIRADOR_NARDO[0],
    galeria: GALERIA_MIRADOR_NARDO,
    name: "Mirador del Bosque",
    direccion: "Nardo N1, Carr. a Colotlán KM 8.5, Copalita, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$1,012,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862181",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Mirador+del+Bosque,+Zapopan,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"]],
    descripcion: "Departamento en Mirador del Bosque, por Carr. a Colotlán, Zapopan. Listo para habitar.",
    precioNum: 1012000, gastosNum: 1078000, lat: 20.8577609, lng: -103.4517541, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 44, estac: 1,
  },
  {
    img: GALERIA_CHULAVISTA[0],
    galeria: GALERIA_CHULAVISTA,
    name: "Chulavista VI",
    direccion: "Cerro de la Campana 170, Chulavista, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa unifamiliar · 2 recámaras",
    price: "$1,028,661 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1730662",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cerro+de+la+Campana+170,+Chulavista,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "47 m²"], ["Terreno", "90 m²"]],
    descripcion: "Casa unifamiliar en Chulavista, Tlajomulco, libre de gravamen. Lista para habitar.",
    credito: "Infonavit, Cofinavit, Bancario, IPEJAL, Recursos Propios",
    precioNum: 1028661, gastosNum: 1096000, lat: 20.5052948, lng: -103.3619791, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 47, terrenoM2: 90, estac: 1,
  },
  {
    img: GALERIA_HACIENDA_SANTA_FE_COFRADIA[0],
    galeria: GALERIA_HACIENDA_SANTA_FE_COFRADIA,
    name: "Hacienda Santa Fe",
    direccion: "Condominio La Cofradía 72, Hacienda Santa Fe, 45654 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 3 recámaras",
    price: "$1,627,534 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1740505",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Hacienda+Santa+Fe,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "3"], ["Baños", "2"], ["Cochera", "2"], ["Construcción", "79 m²"], ["Terreno", "85 m²"]],
    descripcion: "Casa en condominio en Hacienda Santa Fe, Tlajomulco, remodelada y con balcón. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 1627534, gastosNum: 1734000, lat: 20.5275, lng: -103.3674722, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 3, banos: 2, construccion: 79, terrenoM2: 85, estac: 2,
  },
  {
    img: GALERIA_VALLE_ENCINOS[0],
    galeria: GALERIA_VALLE_ENCINOS,
    name: "Valle de los Encinos",
    direccion: "Cto. Valle de Melia 116 Int. A, Valle de los Encinos, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$830,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1654847",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cto.+Valle+de+Melia+116,+Valle+de+los+Encinos,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "50 m²"], ["Terreno", "50 m²"]],
    descripcion: "Casa en condominio en Valle de los Encinos, Tlajomulco, remodelada. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 830000, gastosNum: 884000, lat: 20.4815278, lng: -103.39475, comision: 3, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 50, terrenoM2: 50, estac: 1,
  },
  {
    img: GALERIA_PEDREGAL_SANTA_MARTA[0],
    galeria: GALERIA_PEDREGAL_SANTA_MARTA,
    name: "Pedregal Santa Marta",
    direccion: "Calle Barro Petatillo 51, Pedregal de Santa Marta, 45422 Tonalá, Jalisco",
    loc: "Tonalá, Jalisco",
    detail: "Casa unifamiliar · 2 recámaras",
    price: "$1,172,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1764425",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Calle+Barro+Petatillo+51,+Pedregal+de+Santa+Marta,+Tonal%C3%A1,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "54 m²"], ["Terreno", "92 m²"]],
    descripcion: "Casa unifamiliar en Pedregal de Santa Marta, Tonalá. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 1172000, gastosNum: 1249000, lat: 20.605821, lng: -103.174287, comision: 2, estado: "Jalisco", municipio: "Tonalá", recamaras: 2, banos: 1, construccion: 54, terrenoM2: 92, estac: 1,
  },
  {
    img: GALERIA_PUERTA_SERENA[0],
    galeria: GALERIA_PUERTA_SERENA,
    name: "Puerta Serena",
    direccion: "Calle Hoja Roja 22, Puerta Serena, 45134 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$1,868,640 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1725173",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Calle+Hoja+Roja+22,+Puerta+Serena,+Zapopan,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1.5"], ["Cochera", "1"], ["Construcción", "76 m²"], ["Terreno", "66 m²"]],
    descripcion: "Casa en condominio en Puerta Serena, Zapopan, con llaves en mano. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Fovissste, Cofinavit",
    precioNum: 1868640, gastosNum: 1991000, lat: 20.7759722, lng: -103.43225, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 76, terrenoM2: 66, estac: 1,
  },
  {
    img: GALERIA_LA_PROVIDENCIA[0],
    galeria: GALERIA_LA_PROVIDENCIA,
    name: "La Providencia",
    direccion: "Av. Zumpango Mz 4 Lt 11, No. 40, La Providencia, 54783 Cuautitlán, Estado de México",
    loc: "Cuautitlán, Estado de México",
    detail: "Casa unifamiliar · 2 recámaras",
    price: "$1,009,800 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1745704",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Av.+Zumpango+40,+La+Providencia,+Cuautitl%C3%A1n,+Estado+de+M%C3%A9xico",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "64 m²"], ["Terreno", "52 m²"]],
    descripcion: "Casa unifamiliar en La Providencia, Cuautitlán. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 1009800, gastosNum: 1091000, lat: 19.7613611, lng: -99.1479167, comision: 2, estado: "Estado de México", municipio: "Cuautitlán", recamaras: 2, banos: 1, construccion: 64, terrenoM2: 52, estac: 1,
  },
  {
    img: GALERIA_ALBEREDA[0],
    galeria: GALERIA_ALBEREDA,
    name: "Albereda Residencial",
    direccion: "Circuito Ébano 7, Torre 7, Depto. 404, Albereda Residencial, 45685 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$710,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1561663",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Albereda+Residencial,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "42 m²"]],
    descripcion: "Departamento en Albereda Residencial, Tlajomulco, piso 3. Listo para habitar.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 710000, gastosNum: 757000, lat: 20.4847222, lng: -103.24725, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 42, estac: 1,
  },
  {
    img: GALERIA_VISTAS_PEDREGAL[0],
    galeria: GALERIA_VISTAS_PEDREGAL,
    name: "Vistas del Pedregal",
    direccion: "Escritores 20, Depto. 2, Vistas del Pedregal, 45422 Tonalá, Jalisco",
    loc: "Tonalá, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$758,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1743669",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Escritores+20,+Vistas+del+Pedregal,+Tonal%C3%A1,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "45 m²"], ["Terreno", "60 m²"]],
    descripcion: "Casa dúplex en Vistas del Pedregal, Tonalá. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 758000, gastosNum: 808000, lat: 20.5988889, lng: -103.1691389, comision: 2, estado: "Jalisco", municipio: "Tonalá", recamaras: 2, banos: 1, construccion: 45, terrenoM2: 60, estac: 1,
  },
  {
    img: GALERIA_LOS_CANTAROS[0],
    galeria: GALERIA_LOS_CANTAROS,
    name: "Los Cántaros",
    direccion: "Circuito Azulejo Mayolica 249 Int. 23-4, Los Cántaros, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$675,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1586010",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Circuito+Azulejo+Mayolica+249,+Los+C%C3%A1ntaros,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "50 m²"], ["Terreno", "50 m²"]],
    descripcion: "Casa dúplex en Los Cántaros, Tlajomulco, planta alta. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 675000, gastosNum: 719000, lat: 20.51425, lng: -103.3388056, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 50, terrenoM2: 50, estac: 1,
  },
  {
    img: GALERIA_LOMAS_DEL_SUR[0],
    galeria: GALERIA_LOMAS_DEL_SUR,
    name: "Lomas del Sur",
    direccion: "C. Loma de Andorra 574 Int. 36, Lomas del Sur, 45659 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa unifamiliar · 1 recámara",
    price: "$690,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1789750",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=C.+Loma+de+Andorra+574,+Lomas+del+Sur,+Tlajomulco+de+Z%C3%BA%C3%B1iga,+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "1"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "35 m²"], ["Terreno", "70 m²"]],
    descripcion: "Casa unifamiliar en Lomas del Sur, Tlajomulco. Lista para habitar.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 690000, gastosNum: 735000, lat: 20.4837778, lng: -103.4083611, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 1, banos: 1, construccion: 35, terrenoM2: 70, estac: 1,
  },
  {
    img: GALERIA_LAS_LILAS[0],
    galeria: GALERIA_LAS_LILAS,
    name: "Las Lilas",
    direccion: "Espirea 63, Fracc. Las Lilas, 45680 El Salto, Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$535,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1849918",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Espirea%2063%2C%20Las%20Lilas%2C%20El%20Salto%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "45.85 m²"]],
    descripcion: "Departamento en planta alta en Las Lilas, El Salto. Se acepta crédito bancario y recursos propios.",
    credito: "Recursos propios, Bancario",
    precioNum: 535000, gastosNum: 570000, lat: 20.5014313, lng: -103.196301, comision: 1.5, estado: "Jalisco", municipio: "El Salto", recamaras: 2, banos: 1, construccion: 46, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Los Cántaros · Escultores",
    direccion: "Circuito Escultores 1424 Int. 3, Los Cántaros, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$571,200 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1679182",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Circuito%20Escultores%201424%2C%20Los%20C%C3%A1ntaros%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "45 m²"], ["Terreno", "45 m²"]],
    descripcion: "Departamento en Los Cántaros, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 571200, gastosNum: 609000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 45, terrenoM2: 45, estac: 1,
  },
  {
    img: GALERIA_LOS_CANTAROS_PINTORES[0],
    galeria: GALERIA_LOS_CANTAROS_PINTORES,
    name: "Los Cántaros · Pintores",
    direccion: "Circuito Pintores 677 Int. 55-5, Los Cántaros, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$576,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1740920",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Circuito%20Pintores%20677%2C%20Los%20C%C3%A1ntaros%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1 + 1 medio"], ["Cajón de estacionamiento", "1"], ["Construcción", "45 m²"], ["Terreno", "45 m²"]],
    descripcion: "Departamento remodelado en Los Cántaros, Tlajomulco, con balcón. Se acepta Infonavit, crédito bancario, Cofinavit y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 576000, gastosNum: 614000, lat: 20.5046757, lng: -103.3355485, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 45, terrenoM2: 45, estac: 1,
  },
  {
    img: GALERIA_QUINTAS_DEL_VALLE[0],
    galeria: GALERIA_QUINTAS_DEL_VALLE,
    name: "Quintas del Valle",
    direccion: "Quinta Chillán 778 F, Quintas del Valle, 45655 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$596,700 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1658079",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Quinta%20Chill%C3%A1n%20778%2C%20Quintas%20del%20Valle%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "43 m²"], ["Terreno", "43 m²"]],
    descripcion: "Departamento en Quintas del Valle, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 596700, gastosNum: 636000, lat: 20.5388889, lng: -103.3251389, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 43, terrenoM2: 43, estac: 1,
  },
  {
    img: GALERIA_ARVENTO[0],
    galeria: GALERIA_ARVENTO,
    name: "Arvento",
    direccion: "Boulevard Arvento 680 Int. 1, Arvento, 45670 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$605,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1738681",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Boulevard%20Arvento%20680%2C%20Arvento%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"], ["Terreno", "48 m²"]],
    descripcion: "Departamento en Arvento, Tlajomulco, en primer piso. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 605000, gastosNum: 645000, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 48, terrenoM2: 48, estac: 1,
  },
  {
    img: GALERIA_VALLE_DE_TEHUACAN[0],
    galeria: GALERIA_VALLE_DE_TEHUACAN,
    name: "Valle de Tehuacán",
    direccion: "Valle de Tehuacán 263, Hacienda Santa Fe, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$615,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1763390",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Valle%20de%20Tehuac%C3%A1n%20263%2C%20Hacienda%20Santa%20Fe%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "45 m²"], ["Terreno", "45 m²"]],
    descripcion: "Departamento en Hacienda Santa Fe, Tlajomulco, con balcón. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 615000, gastosNum: 655000, lat: 20.5037778, lng: -103.3711944, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 45, terrenoM2: 45, estac: 1,
  },
  {
    img: GALERIA_CANADAS_DEL_BOSQUE[0],
    galeria: GALERIA_CANADAS_DEL_BOSQUE,
    name: "Cañadas del Bosque",
    direccion: "Villa París 29 Int. 48-E, Cañadas del Bosque, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$615,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1767618",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Villa%20Par%C3%ADs%2029%2C%20Ca%C3%B1adas%20del%20Bosque%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "47 m²"], ["Terreno", "47 m²"]],
    descripcion: "Departamento en Cañadas del Bosque, Tlajomulco. Se acepta Infonavit, crédito bancario, Cofinavit y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 615000, gastosNum: 655000, lat: 20.4973333, lng: -103.3428056, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 47, terrenoM2: 47, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Valle de las Moras",
    direccion: "Valle de las Moras 95, Valle de los Encinos, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$617,100 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1659628",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Valle%20de%20las%20Moras%2095%2C%20Valle%20de%20los%20Encinos%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "46 m²"], ["Terreno", "47 m²"]],
    descripcion: "Departamento en Valle de los Encinos, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 617100, gastosNum: 658000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 46, terrenoM2: 47, estac: 1,
  },
  {
    img: GALERIA_HACIENDA_LOS_FRESNOS[0],
    galeria: GALERIA_HACIENDA_LOS_FRESNOS,
    name: "Hacienda Los Fresnos",
    direccion: "Circuito de Rosas 202 Int. 23, Hacienda Los Fresnos, 45654 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$640,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1700768",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Circuito%20de%20Rosas%20202%2C%20Hacienda%20Los%20Fresnos%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "43 m²"], ["Terreno", "46 m²"]],
    descripcion: "Casa dúplex en Hacienda Los Fresnos, Tlajomulco. Se acepta crédito bancario y recursos propios.",
    credito: "Bancario, Recursos propios",
    precioNum: 640000, gastosNum: 682000, lat: 20.5146389, lng: -103.3940278, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 43, terrenoM2: 46, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Villa Fontana Aqua",
    direccion: "Villa Xcaret 911 Int. A, Villa Fontana Aqua, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$652,800 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1629295",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Villa%20Xcaret%20911%2C%20Villa%20Fontana%20Aqua%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"], ["Terreno", "44 m²"]],
    descripcion: "Departamento en Villa Fontana Aqua, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recurso propio, Infonavit, Bancario",
    precioNum: 652800, gastosNum: 696000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 44, estac: 1,
  },
  {
    img: GALERIA_VALLE_DE_LA_HUASTECA[0],
    galeria: GALERIA_VALLE_DE_LA_HUASTECA,
    name: "Valle de la Huasteca",
    direccion: "Valle de la Huasteca 68, Valle de Tejeda, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$660,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1781099",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Valle%20de%20la%20Huasteca%2068%2C%20Valle%20de%20Tejeda%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"], ["Terreno", "48 m²"]],
    descripcion: "Departamento en Valle de Tejeda, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 660000, gastosNum: 703000, lat: 20.5097778, lng: -103.3750556, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 48, estac: 1,
  },
  {
    img: GALERIA_VILLA_LIVERPOOL[0],
    galeria: GALERIA_VILLA_LIVERPOOL,
    name: "Villa Liverpool",
    direccion: "Circuito Villa Liverpool 245-5 Int. F, Residencial Villa Fontana, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$660,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1758743",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Circuito%20Villa%20Liverpool%20245-5%2C%20Villa%20Fontana%2C%20Tlajomulco%20de%20Z%C3%BA%C3%B1iga%2C%20Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "42 m²"], ["Terreno", "45.5 m²"]],
    descripcion: "Departamento remodelado en Villa Fontana, Tlajomulco. Se acepta Infonavit, crédito bancario, Cofinavit y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 660000, gastosNum: 703000, lat: 20.5056667, lng: -103.3371667, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 42, terrenoM2: 45.5, estac: 1,
  },
  {
    img: GALERIA_CIMA_SAN_MIGUEL[0],
    galeria: GALERIA_CIMA_SAN_MIGUEL,
    name: "Cima San Miguel",
    direccion: "Av. Cima Serena 108 Int. 45-C, Cima San Miguel, 45685 El Salto, Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$660,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1329730",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Av.+Cima+Serena+108%2C+Cima+San+Miguel%2C+El+Salto%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "46 m²"]],
    descripcion: "Departamento remodelado en Cima San Miguel, El Salto. Se acepta Infonavit, crédito bancario y Cofinavit.",
    credito: "Infonavit, Bancario, Cofinavit",
    precioNum: 660000, gastosNum: 703000, lat: 20.521878, lng: -103.2273212, estado: "Jalisco", municipio: "El Salto", recamaras: 2, banos: 1, construccion: 46, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Mar Blanco",
    direccion: "Circuito Mar Blanco 205 Int. 9, Hacienda Santa Fe, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$663,480 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1739406",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Circuito+Mar+Blanco+205%2C+Hacienda+Santa+Fe%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "41 m²"], ["Terreno", "41 m²"]],
    descripcion: "Departamento en Hacienda Santa Fe, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 663480, gastosNum: 707000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 41, terrenoM2: 41, estac: 1,
  },
  {
    img: GALERIA_LAS_MORAS[0],
    galeria: GALERIA_LAS_MORAS,
    name: "Las Moras",
    direccion: "Paseo de las Moras 410, Las Moras, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$669,900 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1738303",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Paseo+de+las+Moras+410%2C+Las+Moras%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "42 m²"], ["Terreno", "42 m²"]],
    descripcion: "Departamento en Las Moras, Tlajomulco. Se acepta crédito bancario y recursos propios.",
    credito: "Recursos propios, Bancario",
    precioNum: 669900, gastosNum: 714000, lat: 20.5074927, lng: -103.3434242, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 42, terrenoM2: 42, estac: 1,
  },
  {
    img: GALERIA_VILLA_FONTANA_AQUA_LEGANES[0],
    galeria: GALERIA_VILLA_FONTANA_AQUA_LEGANES,
    name: "Villa Leganés",
    direccion: "Villa Leganés 62 Int. 316-D, Villa Fontana Aqua, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$670,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1709835",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Villa+Legan%C3%A9s+62%2C+Villa+Fontana+Aqua%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1 + 1 medio"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"]],
    descripcion: "Departamento en Villa Fontana Aqua, Tlajomulco. Se acepta crédito bancario y recursos propios.",
    credito: "Recursos propios, Bancario",
    precioNum: 670000, gastosNum: 714000, lat: 20.4953385, lng: -103.3454426, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, estac: 1,
  },
  {
    img: GALERIA_VALLE_DEL_NOGAL[0],
    galeria: GALERIA_VALLE_DEL_NOGAL,
    name: "Valle del Nogal",
    direccion: "Cto. Valle del Nogal 1, Valle de los Encinos, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$685,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1782148",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Valle+del+Nogal%2C+Valle+de+los+Encinos%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "46 m²"], ["Terreno", "46 m²"]],
    descripcion: "Departamento en Valle de los Encinos, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 685000, gastosNum: 730000, lat: 20.4845711, lng: -103.3927305, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 46, terrenoM2: 46, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Villa Benavente",
    direccion: "Villa Benavente 1016-C, Villa Fontana Aqua, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$693,600 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1825851",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Villa+Benavente+1016%2C+Villa+Fontana+Aqua%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1 + 1 medio"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"], ["Terreno", "44 m²"]],
    descripcion: "Departamento en Villa Fontana Aqua, Tlajomulco, con balcón. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 693600, gastosNum: 739000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 44, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Arvento 6",
    direccion: "Arvento, 45670 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$700,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1802886",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Arvento%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1 + 1 medio"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"]],
    descripcion: "Departamento en Arvento, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 700000, gastosNum: 746000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 48, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Paseo la Albereda",
    direccion: "Cerrada de Haya 5-B Int. 103, Paseo la Albereda, 45694 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$708,900 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1678403",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cerrada+de+Haya+5%2C+Paseo+la+Albereda%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "50 m²"], ["Terreno", "50 m²"]],
    descripcion: "Departamento en Paseo la Albereda, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 708900, gastosNum: 755000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 50, terrenoM2: 50, estac: 1,
  },
  {
    img: GALERIA_VILLA_DE_BURDEOS[0],
    galeria: GALERIA_VILLA_DE_BURDEOS,
    name: "Villa de Burdeos",
    direccion: "Villa de Burdeos 3000 Int. 31-C, Cañadas del Bosque, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$719,100 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1671294",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Villa+de+Burdeos+3000%2C+Ca%C3%B1adas+del+Bosque%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"], ["Terreno", "44 m²"]],
    descripcion: "Departamento en Cañadas del Bosque, Tlajomulco, con balcón. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 719100, gastosNum: 766000, lat: 20.4950043, lng: -103.3408871, comision: 2.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 44, estac: 1,
  },
  {
    img: GALERIA_CANADAS_DEL_BOSQUE_849[0],
    galeria: GALERIA_CANADAS_DEL_BOSQUE_849,
    name: "Cañadas del Bosque 849",
    direccion: "Cañadas del Bosque, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$720,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1761186",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Ca%C3%B1adas+del+Bosque%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "57 m²"], ["Terreno", "57 m²"]],
    descripcion: "Departamento en Cañadas del Bosque, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 720000, gastosNum: 767000, lat: 20.4966935, lng: -103.3402966, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 57, terrenoM2: 57, estac: 1,
  },
  {
    img: GALERIA_SAN_JOSE_DEL_CASTILLO[0],
    galeria: GALERIA_SAN_JOSE_DEL_CASTILLO,
    name: "San José del Castillo",
    direccion: "Condominio Arándano 320 Int. 96, San José del Castillo, 45685 El Salto, Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$729,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1677273",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Condominio+Ar%C3%A1ndano+320%2C+San+Jos%C3%A9+del+Castillo%2C+El+Salto%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"], ["Terreno", "50 m²"]],
    descripcion: "Departamento en San José del Castillo, El Salto, con balcón. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 729000, gastosNum: 777000, lat: 20.5145543, lng: -103.2288025, comision: 2, estado: "Jalisco", municipio: "El Salto", recamaras: 2, banos: 1, construccion: 48, terrenoM2: 50, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Sierra Izaña",
    direccion: "Sierra Izaña 112, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$739,500 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1712617",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Sierra+Iza%C3%B1a+112%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "55 m²"]],
    descripcion: "Departamento en Sierra Izaña, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 739500, gastosNum: 788000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 55, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Orfebre",
    direccion: "Orfebre 211 Int. 6, Arvento, 45670 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$739,500 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1475187",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Orfebre+211%2C+Arvento%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1 + 1 medio"], ["Cajón de estacionamiento", "1"], ["Construcción", "49 m²"], ["Terreno", "49 m²"]],
    descripcion: "Departamento en Arvento, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 739500, gastosNum: 788000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 49, terrenoM2: 49, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Diana Central",
    direccion: "Diana Central 450 Int. 12-D, Quintas del Valle, 45655 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$739,500 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1715939",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Diana+Central+450%2C+Quintas+del+Valle%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1 + 1 medio"], ["Cajón de estacionamiento", "1"], ["Construcción", "45 m²"]],
    descripcion: "Departamento en Quintas del Valle, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 739500, gastosNum: 788000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 45, estac: 1,
  },
  {
    img: GALERIA_FUENTE_CALIZA[0],
    galeria: GALERIA_FUENTE_CALIZA,
    name: "Fuente Caliza",
    direccion: "Fuente Caliza 12-G, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$750,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1779167",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Fuente+Caliza%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Construcción", "42 m²"]],
    descripcion: "Departamento en Fuente Caliza, Zapopan, con balcón. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 750000, gastosNum: 799000, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 42,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Paseo de los Agaves",
    direccion: "Coto Rigel 99, Paseo de los Agaves, 45675 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 1 recámara",
    price: "$757,960 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1835377",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Coto+Rigel+99%2C+Paseo+de+los+Agaves%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "1"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "40 m²"], ["Terreno", "55 m²"]],
    descripcion: "Casa en condominio en Paseo de los Agaves, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 757960, gastosNum: 808000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 1, banos: 1, construccion: 40, terrenoM2: 55, estac: 1,
  },
  {
    img: GALERIA_LA_AZUCENA[0],
    galeria: GALERIA_LA_AZUCENA,
    name: "La Azucena",
    direccion: "Av. Los Robles 2710, Fracc. La Azucena, 45680 El Salto, Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$757,960 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1808986",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Av.+Los+Robles+2710%2C+La+Azucena%2C+El+Salto%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "47 m²"], ["Terreno", "47 m²"]],
    descripcion: "Departamento en La Azucena, El Salto. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 757960, gastosNum: 808000, lat: 20.505359, lng: -103.200543, comision: 2, estado: "Jalisco", municipio: "El Salto", recamaras: 2, banos: 1, construccion: 47, terrenoM2: 47, estac: 1,
  },
  {
    img: GALERIA_CASTANA[0],
    galeria: GALERIA_CASTANA,
    name: "Castaña",
    direccion: "Macademia 178 Int. 18-H, Fracc. Castaña, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$760,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1628288",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Macademia+178%2C+Casta%C3%B1a%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1 + 1 medio"], ["Cajón de estacionamiento", "1"], ["Construcción", "51 m²"]],
    descripcion: "Departamento en Castaña, Tlajomulco. Se acepta Infonavit, crédito bancario, Cofinavit y recursos propios.",
    credito: "Bancario, COFINAVIT, INFONAVIT para todos, Recursos Propios",
    precioNum: 760000, gastosNum: 810000, lat: 20.4803483, lng: -103.402585, comision: 3.5, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 51, estac: 1,
  },
  {
    img: GALERIA_JARDIN_DE_LA_PRIMAVERA[0],
    galeria: GALERIA_JARDIN_DE_LA_PRIMAVERA,
    name: "Jardín de la Primavera",
    direccion: "Calle Primavera 230 Int. 1, Arvento, 45670 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$763,375 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1810561",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Calle+Primavera+230%2C+Arvento%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"], ["Terreno", "48 m²"]],
    descripcion: "Departamento en el condominio Jardín de la Primavera, Arvento, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 763375, gastosNum: 813000, lat: 20.4454758, lng: -103.3032306, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 48, terrenoM2: 48, estac: 1,
  },
  {
    img: GALERIA_PARQUES_DEL_CASTILLO[0],
    galeria: GALERIA_PARQUES_DEL_CASTILLO,
    name: "Parques del Castillo",
    direccion: "Castillo Monzón 547 Int. 13, Parques del Castillo, 45685 El Salto, Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$765,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1646711",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Castillo+Monz%C3%B3n+547%2C+Parques+del+Castillo%2C+El+Salto%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "55 m²"]],
    descripcion: "Departamento en Parques del Castillo, El Salto. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 765000, gastosNum: 815000, lat: 20.5215988, lng: -103.2428995, comision: 2.5, estado: "Jalisco", municipio: "El Salto", recamaras: 2, banos: 1, construccion: 55, estac: 1,
  },
  {
    img: GALERIA_VILLA_SUR_MARSELLA_TN[0],
    galeria: GALERIA_VILLA_SUR_MARSELLA_TN,
    name: "Villa Sur · Marsella TN",
    direccion: "Boulevard Granada 755, Villa Fontana, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$773,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862151",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Boulevard+Granada+755%2C+Villa+Fontana%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "42 m²"]],
    descripcion: "Departamento en el desarrollo Villa Sur, Villa Fontana, Tlajomulco. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 773000, gastosNum: 824000, lat: 20.4990148, lng: -103.3443482, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 42, estac: 1,
  },
  {
    img: GALERIA_VILLA_SUR_MARSELLA_SN[0],
    galeria: GALERIA_VILLA_SUR_MARSELLA_SN,
    name: "Villa Sur · Marsella SN",
    direccion: "Boulevard Granada 755, Villa Fontana, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$774,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/861993",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Boulevard+Granada+755%2C+Villa+Fontana%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "42 m²"]],
    descripcion: "Departamento en el desarrollo Villa Sur, Villa Fontana, Tlajomulco. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 774000, gastosNum: 825000, lat: 20.4990148, lng: -103.3443482, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 42, estac: 1,
  },
  {
    img: GALERIA_MIRADOR_ENCINOS_MARSELLA_SN[0],
    galeria: GALERIA_MIRADOR_ENCINOS_MARSELLA_SN,
    name: "Mirador de los Encinos · Marsella SN",
    direccion: "Carretera a Unión del Cuatro S/N, Jardines de la Cruz Oriente, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$776,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862039",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Carretera+a+Uni%C3%B3n+del+Cuatro%2C+Jardines+de+la+Cruz+Oriente%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "45 m²"]],
    descripcion: "Casa en condominio en el desarrollo Mirador de los Encinos, Tlajomulco. Entrega en 90 días. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 776000, gastosNum: 827000, lat: 20.471564, lng: -103.412682, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 45, estac: 1,
  },
  {
    img: GALERIA_MIRADOR_ENCINOS_MARSELLA_1N[0],
    galeria: GALERIA_MIRADOR_ENCINOS_MARSELLA_1N,
    name: "Mirador de los Encinos · Marsella 1N",
    direccion: "Carretera a Unión del Cuatro S/N, Jardines de la Cruz Oriente, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$776,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862077",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Carretera+a+Uni%C3%B3n+del+Cuatro%2C+Jardines+de+la+Cruz+Oriente%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Construcción", "45 m²"]],
    descripcion: "Departamento en el desarrollo Mirador de los Encinos, Tlajomulco. Entrega en 90 días. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 776000, gastosNum: 827000, lat: 20.471564, lng: -103.412682, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 45,
  },
  {
    img: GALERIA_VILLA_BURDEOS_1800[0],
    galeria: GALERIA_VILLA_BURDEOS_1800,
    name: "Villa Burdeos 1800",
    direccion: "Villa Burdeos 1800 Int. 6-A, Cañadas del Bosque, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$780,912 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1583078",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Villa+Burdeos+1800%2C+Ca%C3%B1adas+del+Bosque%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"], ["Terreno", "44 m²"]],
    descripcion: "Departamento en Cañadas del Bosque, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Infonavit, Bancario, recurso propio",
    precioNum: 780912, gastosNum: 832000, lat: 20.4925656, lng: -103.33981, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 44, estac: 1,
  },
  {
    img: GALERIA_HACIENDA_COPALA_QUETZAL_2N[0],
    galeria: GALERIA_HACIENDA_COPALA_QUETZAL_2N,
    name: "Hacienda Copala · Quetzal 2N",
    direccion: "Carretera a Colotlán Km 10, Hacienda Copala, 45134 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$780,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862002",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Carretera+a+Colotl%C3%A1n+Km+10%2C+Hacienda+Copala%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"]],
    descripcion: "Departamento en el desarrollo Hacienda Copala, Zapopan. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 780000, gastosNum: 831000, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 48, estac: 1,
  },
  {
    img: GALERIA_HACIENDA_COPALA_QUETZAL_3N[0],
    galeria: GALERIA_HACIENDA_COPALA_QUETZAL_3N,
    name: "Hacienda Copala · Quetzal 3N",
    direccion: "Carretera a Colotlán Km 10, Hacienda Copala, 45134 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$780,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862003",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Carretera+a+Colotl%C3%A1n+Km+10%2C+Hacienda+Copala%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"]],
    descripcion: "Departamento en el desarrollo Hacienda Copala, Zapopan. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 780000, gastosNum: 831000, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 48, estac: 1,
  },
  {
    img: GALERIA_VILLA_SUR_MARSELLA_PN[0],
    galeria: GALERIA_VILLA_SUR_MARSELLA_PN,
    name: "Villa Sur · Marsella PN",
    direccion: "Boulevard Granada 755, Villa Fontana, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$785,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862065",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Boulevard+Granada+755%2C+Villa+Fontana%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "47 m²"]],
    descripcion: "Departamento en el desarrollo Villa Sur, Villa Fontana, Tlajomulco. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 785000, gastosNum: 837000, lat: 20.4990148, lng: -103.3443482, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 47, estac: 1,
  },
  {
    img: GALERIA_RINCONADA_DE_LA_ESPERANZA[0],
    galeria: GALERIA_RINCONADA_DE_LA_ESPERANZA,
    name: "Rinconada de la Esperanza",
    direccion: "Reforma 19 Int. 201, Fracc. Rinconada de la Esperanza, 45680 El Salto, Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$792,101 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1791146",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Reforma+19%2C+Rinconada+de+la+Esperanza%2C+El+Salto%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "50 m²"], ["Terreno", "57 m²"]],
    descripcion: "Departamento en Rinconada de la Esperanza, El Salto. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 792101, gastosNum: 844000, lat: 20.5218723, lng: -103.1737602, comision: 2, estado: "Jalisco", municipio: "El Salto", recamaras: 2, banos: 1, construccion: 50, terrenoM2: 57, estac: 1,
  },
  {
    img: GALERIA_VILLA_FONTANA_DIAMANTE[0],
    galeria: GALERIA_VILLA_FONTANA_DIAMANTE,
    name: "Villa Fontana Diamante",
    direccion: "Fuente Crisola 8935 Int. 16, Villa Fontana Diamante, Tesistán, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$795,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1631149",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Fuente+Crisola+8935%2C+Villa+Fontana+Diamante%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"]],
    descripcion: "Departamento en Villa Fontana Diamante, Tesistán, Zapopan. Se aceptan recursos propios.",
    credito: "Recursos propios",
    precioNum: 795000, gastosNum: 847000, lat: 20.773674, lng: -103.475409, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 44, estac: 1,
  },
  {
    img: GALERIA_LA_CASTELLANA[0],
    galeria: GALERIA_LA_CASTELLANA,
    name: "La Castellana",
    direccion: "Antonio de Segovia 12, La Castellana, 45400 Tonalá, Jalisco",
    loc: "Tonalá, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$800,010 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1616996",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Antonio+de+Segovia+12%2C+La+Castellana%2C+Tonal%C3%A1%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "46 m²"], ["Terreno", "52 m²"]],
    descripcion: "Departamento en La Castellana, Tonalá. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 800010, gastosNum: 853000, lat: 20.633474, lng: -103.220525, comision: 2, estado: "Jalisco", municipio: "Tonalá", recamaras: 2, banos: 1, construccion: 46, terrenoM2: 52, estac: 1,
  },
  {
    img: GALERIA_CIMA_SANTA_LUCIA[0],
    galeria: GALERIA_CIMA_SANTA_LUCIA,
    name: "Cima Santa Lucía",
    direccion: "Cima Serena Mz 28, Condominio Cima Santa Lucía, 45685 El Salto, Jalisco",
    loc: "El Salto, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$810,500 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1793500",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cima+Serena%2C+Cima+Santa+Luc%C3%ADa%2C+El+Salto%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "46 m²"], ["Terreno", "46 m²"]],
    descripcion: "Departamento en Cima Santa Lucía, El Salto. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 810500, gastosNum: 864000, lat: 20.521685, lng: -103.223223, comision: 2, estado: "Jalisco", municipio: "El Salto", recamaras: 2, banos: 1, construccion: 46, terrenoM2: 46, estac: 1,
  },
  {
    img: GALERIA_VALLE_DE_LOS_MOLINOS[0],
    galeria: GALERIA_VALLE_DE_LOS_MOLINOS,
    name: "Valle de los Molinos",
    direccion: "Mendoza 1658 Int. 6, Valle de los Molinos, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$815,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1710399",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Mendoza+1658%2C+Valle+de+los+Molinos%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "45 m²"], ["Terreno", "45 m²"]],
    descripcion: "Departamento en Valle de los Molinos, Zapopan. Se acepta Infonavit, crédito bancario, Cofinavit y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 815000, gastosNum: 868000, lat: 20.8551584, lng: -103.4303838, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 45, terrenoM2: 45, estac: 1,
  },
  {
    img: GALERIA_VALLE_DEL_CIPRES[0],
    galeria: GALERIA_VALLE_DEL_CIPRES,
    name: "Valle del Ciprés",
    direccion: "Valle del Ciprés 95-D, Valle de los Encinos, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$815,241 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1738461",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Valle+del+Cipr%C3%A9s+95%2C+Valle+de+los+Encinos%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "50 m²"], ["Terreno", "50 m²"]],
    descripcion: "Casa dúplex en Valle de los Encinos, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 815241, gastosNum: 869000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 50, terrenoM2: 50, estac: 1,
  },
  {
    img: GALERIA_CHULAVISTA_CERRO_MOCTEZUMA[0],
    galeria: GALERIA_CHULAVISTA_CERRO_MOCTEZUMA,
    name: "Chulavista · Cerro Moctezuma",
    direccion: "Cerro Moctezuma 156, Chulavista, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa · 1 recámara",
    price: "$816,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1771092",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cerro+Moctezuma+156%2C+Chulavista%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "1"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "60 m²"], ["Terreno", "60 m²"]],
    descripcion: "Casa en Chulavista, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 816000, gastosNum: 870000, lat: 20.4988211, lng: -103.3653632, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 1, banos: 1, construccion: 60, terrenoM2: 60, estac: 1,
  },
  {
    img: GALERIA_VILLA_SUR_MARSELLA_PB[0],
    galeria: GALERIA_VILLA_SUR_MARSELLA_PB,
    name: "Villa Sur · Marsella PB",
    direccion: "Boulevard Granada 755, Villa Fontana, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$821,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862104",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Boulevard+Granada+755%2C+Villa+Fontana%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "47 m²"]],
    descripcion: "Departamento en el desarrollo Villa Sur, Villa Fontana, Tlajomulco. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 821000, gastosNum: 875000, lat: 20.4990148, lng: -103.3443482, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 47, estac: 1,
  },
  {
    img: GALERIA_JARDINES_DE_SAN_SEBASTIAN[0],
    galeria: GALERIA_JARDINES_DE_SAN_SEBASTIAN,
    name: "Jardines de San Sebastián",
    direccion: "Calle Alondra 352-A, Jardines de San Sebastián, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa dúplex · 2 recámaras",
    price: "$826,200 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1791548",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Calle+Alondra+352%2C+Jardines+de+San+Sebasti%C3%A1n%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "47 m²"], ["Terreno", "47 m²"]],
    descripcion: "Casa dúplex en Jardines de San Sebastián, Tlajomulco, con llaves. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 826200, gastosNum: 880000, lat: 20.5167508, lng: -103.4233857, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 47, terrenoM2: 47, estac: 1,
  },
  {
    img: GALERIA_TERRALZA_SN[0],
    galeria: GALERIA_TERRALZA_SN,
    name: "Terralza · SN",
    direccion: "Ramón Orozco S/N, Loma Chica, Tesistán, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$830,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862244",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Ram%C3%B3n+Orozco%2C+Loma+Chica%2C+Tesist%C3%A1n%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Construcción", "48 m²"]],
    descripcion: "Departamento en el desarrollo Terralza Residencial, Tesistán, Zapopan. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 830000, gastosNum: 884000, lat: 20.805435, lng: -103.4860879, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 48,
  },
  {
    img: GALERIA_MIRADOR_ENCINOS_MARSELLA_PB[0],
    galeria: GALERIA_MIRADOR_ENCINOS_MARSELLA_PB,
    name: "Mirador de los Encinos · Marsella PB",
    direccion: "Carretera a Unión del Cuatro S/N, Jardines de la Cruz Oriente, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$837,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862206",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Carretera+a+Uni%C3%B3n+del+Cuatro%2C+Jardines+de+la+Cruz+Oriente%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "2"], ["Construcción", "45 m²"]],
    descripcion: "Departamento en el desarrollo Mirador de los Encinos, Tlajomulco. Entrega en 90 días. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 837000, gastosNum: 892000, lat: 20.471564, lng: -103.412682, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 45, estac: 2,
  },
  {
    img: GALERIA_VILLA_PALENCIA[0],
    galeria: GALERIA_VILLA_PALENCIA,
    name: "Villa Palencia",
    direccion: "Villa Palencia 118 Int. C, Villa Fontana Aqua, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$839,040 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1719279",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Villa+Palencia+118%2C+Villa+Fontana+Aqua%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"], ["Terreno", "44 m²"]],
    descripcion: "Departamento en Villa Fontana Aqua, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 839040, gastosNum: 894000, lat: 20.49369, lng: -103.3473, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 44, estac: 1,
  },
  {
    img: GALERIA_MIRADOR_ENCINOS_VERONA_PA[0],
    galeria: GALERIA_MIRADOR_ENCINOS_VERONA_PA,
    name: "Mirador de los Encinos · Verona PA",
    direccion: "Carretera a Unión del Cuatro S/N, Jardines de la Cruz Oriente, 45650 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$845,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862040",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Carretera+a+Uni%C3%B3n+del+Cuatro%2C+Jardines+de+la+Cruz+Oriente%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "50 m²"]],
    descripcion: "Casa en condominio en el desarrollo Mirador de los Encinos, Tlajomulco. Entrega en 90 días. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 845000, gastosNum: 900000, lat: 20.471564, lng: -103.412682, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 50, estac: 1,
  },
  {
    img: GALERIA_PRIVANZA_DE_LA_CEIBA[0],
    galeria: GALERIA_PRIVANZA_DE_LA_CEIBA,
    name: "Privanza de la Ceiba",
    direccion: "Privada Rosa Norte 35-A, Privanza de la Ceiba, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$850,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1806880",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Privanza+de+la+Ceiba%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"], ["Terreno", "57 m²"]],
    descripcion: "Departamento en Privanza de la Ceiba, Zapopan. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 850000, gastosNum: 906000, lat: 20.818189, lng: -103.468769, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 57, estac: 1,
  },
  {
    img: GALERIA_ISLA_PENA[0],
    galeria: GALERIA_ISLA_PENA,
    name: "Isla Peña",
    direccion: "Isla Peña 233, Arvento, 45670 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa · 1 recámara",
    price: "$850,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1767284",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Isla+Pe%C3%B1a+233%2C+Arvento%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "1"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "34 m²"], ["Terreno", "92 m²"]],
    descripcion: "Casa en Arvento, Tlajomulco, con terreno amplio. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 850000, gastosNum: 906000, lat: 20.4465703, lng: -103.3037478, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 1, banos: 1, construccion: 34, terrenoM2: 92, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Camino de los Castaños",
    direccion: "Camino de los Castaños 2, Arvento, 45670 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$861,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1632837",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Camino+de+los+Casta%C3%B1os+2%2C+Arvento%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"], ["Terreno", "48 m²"]],
    descripcion: "Departamento en Arvento, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recurso propio, Infonavit, Bancario",
    precioNum: 861000, gastosNum: 917000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 48, terrenoM2: 48, estac: 1,
  },
  {
    img: GALERIA_MIRADOR_DEL_BOSQUE_NARDO_4N[0],
    galeria: GALERIA_MIRADOR_DEL_BOSQUE_NARDO_4N,
    name: "Mirador del Bosque · Nardo 4N",
    direccion: "Carr. a Colotlán Km 8.5, Copalita, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$866,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/862193",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Carr.+a+Colotl%C3%A1n+Km+8.5%2C+Copalita%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"]],
    descripcion: "Departamento en el desarrollo Mirador del Bosque, Copalita, Zapopan. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 866000, gastosNum: 923000, lat: 20.8564868, lng: -103.4437312, comision: 2.5, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 44, estac: 1,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Real del Sol",
    direccion: "Galaxia 195 Int. 63-D, Real del Sol, 45654 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa en condominio · 2 recámaras",
    price: "$866,241 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1757867",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Galaxia+195%2C+Real+del+Sol%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "44 m²"], ["Terreno", "45 m²"]],
    descripcion: "Casa en condominio en Real del Sol, Tlajomulco. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 866241, gastosNum: 923000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 45, estac: 1,
  },
  {
    img: GALERIA_CHULAVISTA_CERRO_DEL_TEZONTLE[0],
    galeria: GALERIA_CHULAVISTA_CERRO_DEL_TEZONTLE,
    name: "Chulavista · Cerro del Tezontle",
    direccion: "Cerro del Tezontle 252, Chulavista, 45653 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa · 1 recámara",
    price: "$866,241 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1737412",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Cerro+del+Tezontle+252%2C+Chulavista%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "1"], ["Baños", "1 + 1 medio"], ["Construcción", "36 m²"], ["Terreno", "60 m²"]],
    descripcion: "Casa en Chulavista, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 866241, gastosNum: 923000, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 1, banos: 1, construccion: 36, terrenoM2: 60,
  },
  {
    img: logoLlave,
    galeria: [logoLlave],
    name: "Mirador del Bosque 611",
    direccion: "Mirador del Bosque 611, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Casa · 2 recámaras",
    price: "$870,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1754678",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Mirador+del+Bosque+611%2C+Zapopan%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1 + 1 medio"], ["Cochera", "1"], ["Construcción", "48 m²"], ["Terreno", "47 m²"]],
    descripcion: "Casa en Mirador del Bosque, Zapopan. Fotos en actualización. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Infonavit, Bancario, Recurso Propio",
    precioNum: 870000, gastosNum: 927000, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 48, terrenoM2: 47, estac: 1,
  },
  {
    img: GALERIA_HACIENDA_COPALA_QUETZAL_RG[0],
    galeria: GALERIA_HACIENDA_COPALA_QUETZAL_RG,
    name: "Hacienda Copala · Quetzal RG",
    direccion: "Carretera a Colotlán Km 9.5, Hacienda Copala, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$880,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/975367",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Carretera+a+Colotl%C3%A1n+Km+9.5%2C+Hacienda+Copala%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "48 m²"]],
    descripcion: "Departamento en el desarrollo Hacienda Copala, Zapopan. Entrega en 90 días. Las imágenes son ilustrativas del desarrollo. Pregunta por las formas de pago.",
    precioNum: 880000, gastosNum: 938000, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 48, estac: 1,
  },
  {
    img: GALERIA_FUENTE_BRILLANTE[0],
    galeria: GALERIA_FUENTE_BRILLANTE,
    name: "Fuente Brillante",
    direccion: "Fuente Brillante 1436 Int. 95-C, Villa Fontana Diamante, 45200 Zapopan, Jalisco",
    loc: "Zapopan, Jalisco",
    detail: "Departamento · 2 recámaras",
    price: "$883,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1764262",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Fuente+Brillante+1436%2C+Villa+Fontana+Diamante%2C+Zapopan%2C+Jalisco",
    tipo: "Departamentos",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cajón de estacionamiento", "1"], ["Construcción", "44 m²"], ["Terreno", "44 m²"]],
    descripcion: "Departamento en Villa Fontana Diamante, Zapopan. Se acepta Infonavit, crédito bancario, Cofinavit y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario, Cofinavit",
    precioNum: 883000, gastosNum: 941000, lat: 20.777258, lng: -103.4710935, comision: 2, estado: "Jalisco", municipio: "Zapopan", recamaras: 2, banos: 1, construccion: 44, terrenoM2: 44, estac: 1,
  },
  {
    img: GALERIA_LA_NORIA_III[0],
    galeria: GALERIA_LA_NORIA_III,
    name: "La Noria III",
    direccion: "Calle Mercurio 1, Fracc. La Noria III, 45670 Tlajomulco de Zúñiga, Jalisco",
    loc: "Tlajomulco de Zúñiga, Jalisco",
    detail: "Casa · 2 recámaras",
    price: "$888,000 MXN",
    ficha: "https://brokers.tuhabi.mx/propiedad/1804160",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Calle+Mercurio+1%2C+La+Noria+III%2C+Tlajomulco+de+Z%C3%BA%C3%B1iga%2C+Jalisco",
    tipo: "Casas",
    specs: [["Recámaras", "2"], ["Baños", "1"], ["Cochera", "1"], ["Construcción", "60 m²"], ["Terreno", "60 m²"]],
    descripcion: "Casa en La Noria III, Tlajomulco. Se acepta Infonavit, crédito bancario y recursos propios.",
    credito: "Recursos propios, Infonavit, Bancario",
    precioNum: 888000, gastosNum: 946000, lat: 20.4581084, lng: -103.4201384, comision: 2, estado: "Jalisco", municipio: "Tlajomulco de Zúñiga", recamaras: 2, banos: 1, construccion: 60, terrenoM2: 60, estac: 1,
  },
];

// Orden por defecto (regla de Ivan, 1 ene 2027): primero las de 4.5% de comision
// (siempre hay pocas, sin importar el precio); despues las de $1,500,000 o menos
// por ganancia (precio x % de comision) y al final el resto tambien por ganancia.
// De desempate en cada grupo, el precio mayor.
const grupoOrden = (p: Property) => ((p.comision ?? 0) >= 4.5 ? 0 : p.precioNum <= 1500000 ? 1 : 2);
properties.sort((a, b) => {
  const ga = grupoOrden(a);
  const gb = grupoOrden(b);
  if (ga !== gb) return ga - gb;
  const pa = a.precioNum * (a.comision ?? 0);
  const pb = b.precioNum * (b.comision ?? 0);
  if (pb !== pa) return pb - pa;
  return b.precioNum - a.precioNum;
});

const idDe = (p: Property) => {
  const m = p.ficha.match(/(\d{5,})/);
  return m ? m[1] : p.name;
};

const categories = ["Todos", "Casas", "Departamentos", "Terrenos", "Oportunidad"] as const;

const precioRangos = [
  { label: "Hasta $750,000", test: (n: number) => n <= 750000 },
  { label: "$750,001 a $1,000,000", test: (n: number) => n > 750000 && n <= 1000000 },
  { label: "Más de $1,000,000", test: (n: number) => n > 1000000 },
] as const;

const construccionRangos = [
  { label: "Hasta 50 m²", test: (n: number) => n <= 50 },
  { label: "Más de 50 m²", test: (n: number) => n > 50 },
] as const;

const terrenoRangos = [
  { label: "Hasta 60 m²", test: (n: number) => n <= 60 },
  { label: "61 a 100 m²", test: (n: number) => n > 60 && n <= 100 },
  { label: "Más de 100 m²", test: (n: number) => n > 100 },
] as const;

function Inmuebles() {
  const [cat, setCat] = useState<(typeof categories)[number]>("Todos");
  const [filtrosMovil, setFiltrosMovil] = useState(false);
  const [vistaMapa, setVistaMapa] = useState(false);
  const [selected, setSelected] = useState<(typeof properties)[number] | null>(null);
  const [fotoIdx, setFotoIdx] = useState(0);
  const [fEstado, setFEstado] = useState<string[]>([]);
  const [fMuni, setFMuni] = useState<string[]>([]);
  const [fPrecio, setFPrecio] = useState<number[]>([]);
  const [fRec, setFRec] = useState<number[]>([]);
  const [fBanos, setFBanos] = useState<number[]>([]);
  const [fConst, setFConst] = useState<number[]>([]);
  const [fTerr, setFTerr] = useState<number[]>([]);
  const [fEstac, setFEstac] = useState<number[]>([]);
  const [openSec, setOpenSec] = useState<string[]>([]);
  const [favs, setFavs] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("lm-favoritos") || "[]") as string[];
    } catch {
      return [];
    }
  });
  const [soloFavs, setSoloFavs] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem("lm-favoritos", JSON.stringify(favs));
    } catch {}
  }, [favs]);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("ficha");
    if (q) {
      const p = properties.find((x) => idDe(x) === q);
      if (p) setSelected(p);
    }
  }, []);
  const toggleFav = (p: (typeof properties)[number]) => {
    const id = idDe(p);
    setFavs(favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]);
  };
  const compartir = async (p: (typeof properties)[number]) => {
    const url = `${window.location.origin}/inmuebles?ficha=${idDe(p)}`;
    const texto = `${p.name} — ${p.price} — ${p.loc}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: p.name, text: texto, url });
      } catch {}
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${texto}: ${url}`)}`, "_blank");
    }
  };

  const toggleIn = (arr: string[], v: string, set: (x: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const toggleN = (arr: number[], v: number, set: (x: number[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const toggleSec = (s: string) => setOpenSec(openSec.includes(s) ? openSec.filter((x) => x !== s) : [...openSec, s]);

  const estados = [...new Set(properties.map((p) => p.estado))];
  const municipios = [...new Set(properties.map((p) => p.municipio))];
  const recOpts = [...new Set(properties.map((p) => p.recamaras).filter((n): n is number => n != null))].sort();
  const banosOpts = [...new Set(properties.map((p) => p.banos).filter((n): n is number => n != null))].sort();

  const hayFiltros = fEstado.length + fMuni.length + fPrecio.length + fRec.length + fBanos.length + fConst.length + fTerr.length + fEstac.length > 0;
  const limpiar = () => { setFEstado([]); setFMuni([]); setFPrecio([]); setFRec([]); setFBanos([]); setFConst([]); setFTerr([]); setFEstac([]); };

  const base =
    cat === "Todos"
      ? properties
      : cat === "Oportunidad"
        ? []
        : properties.filter((p) => p.tipo === cat);
  const list = base.filter((p) => {
    if (soloFavs && !favs.includes(idDe(p))) return false;
    if (fEstado.length && !fEstado.includes(p.estado)) return false;
    if (fMuni.length && !fMuni.includes(p.municipio)) return false;
    if (fPrecio.length && !fPrecio.some((i) => precioRangos[i].test(p.precioNum))) return false;
    if (fRec.length && (p.recamaras == null || !fRec.includes(p.recamaras))) return false;
    if (fBanos.length && (p.banos == null || !fBanos.includes(p.banos))) return false;
    if (fConst.length && (p.construccion == null || !fConst.some((i) => construccionRangos[i].test(p.construccion!)))) return false;
    if (fTerr.length && (p.terrenoM2 == null || !fTerr.some((i) => terrenoRangos[i].test(p.terrenoM2!)))) return false;
    if (fEstac.length && (p.estac == null || !fEstac.some((n) => (n === 2 ? p.estac! >= 2 : p.estac === n)))) return false;
    return true;
  });

  const checkRow = (checked: boolean, label: string, onChange: () => void) => (
    <label key={label} className="flex items-center gap-3 py-1.5 cursor-pointer text-sm text-muted-foreground hover:text-foreground transition-colors">
      <input type="checkbox" checked={checked} onChange={onChange} className="w-4 h-4 accent-[var(--terracota)]" />
      {label}
    </label>
  );

  const iconos: Record<string, React.ReactNode> = {
    Estado: <Map size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Municipio: <Building2 size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Precio: <Tag size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Recámaras: <BedDouble size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Baños: <Bath size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Construcción: <Ruler size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Terreno: <LandPlot size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
    Estacionamiento: <Car size={16} className="text-accent group-hover:text-[var(--lino)] shrink-0 transition-colors duration-500" />,
  };
  const seccion = (titulo: string, contenido: React.ReactNode) => (
    <div key={titulo} className="group border-b border-border/60 py-4 px-3 -mx-3 hover:bg-[var(--terracota)] transition-colors duration-500">
      <button onClick={() => toggleSec(titulo)} className="w-full flex items-center justify-between text-left">
        <span className="flex items-center gap-2.5 text-sm font-medium tracking-wide group-hover:text-[var(--lino)] transition-colors duration-500">{iconos[titulo]}{titulo}</span>
        <ChevronDown size={16} className={`text-muted-foreground group-hover:text-[var(--lino)] transition-all duration-300 ${openSec.includes(titulo) ? "rotate-180" : ""}`} />
      </button>
      {openSec.includes(titulo) && <div className="mt-3">{contenido}</div>}
    </div>
  );

  return (
    <>
      <section className="pt-40 pb-12">
        <div className="container-edit">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-accent">— Inmuebles</span>
            <h1 className="font-display text-5xl md:text-7xl mt-8 leading-[1] text-balance max-w-4xl">
              Propiedades <em className="italic">en venta.</em>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-edit">
          <div className="flex flex-nowrap lg:flex-wrap gap-2 mb-12 border-b border-border/60 pb-4 lg:pb-6 overflow-x-auto lg:overflow-visible sticky top-20 lg:static z-30 bg-[var(--lino)] lg:bg-transparent -mx-4 px-4 lg:mx-0 lg:px-0 pt-3 lg:pt-0">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => { setCat(c); setSelected(null); }}
                className={`shrink-0 whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  cat === c ? "bg-foreground text-[var(--lino)]" : "text-muted-foreground hover:bg-[var(--terracota)] hover:text-[var(--lino)]"
                }`}
              >
                {c}
              </button>
            ))}
            <button
              onClick={() => { setSoloFavs(!soloFavs); setSelected(null); }}
              className={`shrink-0 whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 inline-flex items-center gap-1.5 ${
                soloFavs ? "bg-[var(--terracota)] text-[var(--lino)]" : "text-muted-foreground hover:bg-[var(--terracota)] hover:text-[var(--lino)]"
              }`}
            >
              <Heart size={12} fill={soloFavs ? "currentColor" : "none"} /> Favoritos{favs.length > 0 ? ` (${favs.length})` : ""}
            </button>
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
                          <div className="absolute right-3 top-3 z-10 flex gap-2">
                            <button
                              onClick={() => toggleFav(selected)}
                              aria-label="Guardar en favoritos"
                              title="Guardar en favoritos"
                              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/90 shadow hover:bg-[var(--terracota)] hover:text-white transition-colors text-foreground"
                            >
                              <Heart size={18} fill={favs.includes(idDe(selected)) ? "var(--terracota)" : "none"} className={favs.includes(idDe(selected)) ? "text-[var(--terracota)]" : ""} />
                            </button>
                            {selected.mapa && (
                              <a
                                href={selected.mapa}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Ver ubicación"
                                title="Ver ubicación"
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/90 shadow hover:bg-[var(--terracota)] hover:text-white transition-colors text-foreground"
                              >
                                <MapPin size={18} />
                              </a>
                            )}
                            <button
                              onClick={() => compartir(selected)}
                              aria-label="Compartir"
                              title="Compartir"
                              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/90 shadow hover:bg-[var(--terracota)] hover:text-white transition-colors text-foreground"
                            >
                              <Share2 size={18} />
                            </button>
                          </div>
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
                  {selected.direccion && (
                    <p className="text-sm text-muted-foreground mt-2">{selected.direccion}</p>
                  )}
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
                      className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-[var(--lino)] text-[11px] uppercase tracking-[0.2em] hover:bg-[var(--terracota)] transition-colors duration-500"
                    >
                      Quiero esta casa <ArrowRight size={13} />
                    </a>
                    {selected.mapa && (
                      <a
                        href={selected.mapa}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em] hover:bg-[var(--terracota)] hover:border-[var(--terracota)] hover:text-[var(--lino)] transition-colors duration-500"
                      >
                        <MapPin size={13} /> Cómo llegar
                      </a>
                    )}
                  </div>
                </div>
              </div>
              {(selected.credito || selected.construccion || selected.gastosNum) && (
                <div className="mt-12 border-t border-border/60 pt-8">
                  <h3 className="font-display text-2xl">Inversión y crédito</h3>
                  <div className="mt-6 grid gap-8 sm:grid-cols-3">
                    {selected.construccion ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Precio por m² construido</p>
                        <p className="mt-2 font-display text-xl">${Math.round(selected.precioNum / selected.construccion).toLocaleString("es-MX")}</p>
                      </div>
                    ) : null}
                    {selected.credito ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Tipo de crédito aceptado</p>
                        <p className="mt-2 font-medium leading-relaxed">{selected.credito}</p>
                      </div>
                    ) : null}
                    {selected.gastosNum ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Precio estimado con gastos notariales</p>
                        <p className="mt-2 font-display text-xl">${selected.gastosNum.toLocaleString("es-MX")} MXN</p>
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          ) : (
          <>
          {cat === "Oportunidad" && (
            <p className="mb-10 max-w-2xl text-muted-foreground">
              Oportunidades de remate hipotecario, venta al contado.
            </p>
          )}

          <div className="flex gap-3 mb-6 lg:hidden">
            <button onClick={() => setFiltrosMovil(!filtrosMovil)} className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em]">
              <SlidersHorizontal size={14} /> Filtros <ChevronDown size={14} className={`transition-transform duration-300 ${filtrosMovil ? "rotate-180" : ""}`} />
            </button>
            <button onClick={() => setVistaMapa(!vistaMapa)} className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em]">
              {vistaMapa ? <><List size={14} /> Listado</> : <><Map size={14} /> Mapa</>}
            </button>
          </div>
          <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-10 items-start">
            <aside className={`${filtrosMovil ? "block" : "hidden"} lg:block lg:sticky lg:top-28`}>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl flex items-center gap-2.5"><SlidersHorizontal size={20} className="text-foreground shrink-0" />Filtros</h2>
                {hayFiltros && (
                  <button onClick={limpiar} className="text-[11px] uppercase tracking-[0.2em] text-accent hover:text-foreground transition-colors">
                    Limpiar
                  </button>
                )}
              </div>
              <div className="mt-2 border-t border-border/60">
                {seccion("Estado", estados.map((m) => checkRow(fEstado.includes(m), m, () => toggleIn(fEstado, m, setFEstado))))}
                {seccion("Municipio", municipios.map((m) => checkRow(fMuni.includes(m), m, () => toggleIn(fMuni, m, setFMuni))))}
                {seccion("Precio", precioRangos.map((r, i) => checkRow(fPrecio.includes(i), r.label, () => toggleN(fPrecio, i, setFPrecio))))}
                {seccion("Recámaras", recOpts.map((n) => checkRow(fRec.includes(n), `${n} recámaras`, () => toggleN(fRec, n, setFRec))))}
                {seccion("Baños", banosOpts.map((n) => checkRow(fBanos.includes(n), `${n} baño${n > 1 ? "s" : ""}`, () => toggleN(fBanos, n, setFBanos))))}
                {seccion("Estacionamiento", [1, 2].map((n) => checkRow(fEstac.includes(n), n === 2 ? "2 o más" : "1", () => toggleN(fEstac, n, setFEstac))))}
                {seccion("Construcción", construccionRangos.map((r, i) => checkRow(fConst.includes(i), r.label, () => toggleN(fConst, i, setFConst))))}
                {seccion("Terreno", terrenoRangos.map((r, i) => checkRow(fTerr.includes(i), r.label, () => toggleN(fTerr, i, setFTerr))))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{list.length} inmueble{list.length === 1 ? "" : "s"}</p>
            </aside>
            <div>
          <div className="hidden lg:flex justify-end mb-6">
            <button onClick={() => setVistaMapa(!vistaMapa)} className="inline-flex items-center gap-2 px-5 py-3 border border-foreground/30 text-[11px] uppercase tracking-[0.2em] hover:bg-[var(--terracota)] hover:border-[var(--terracota)] hover:text-[var(--lino)] transition-colors">
              {vistaMapa ? <><List size={14} /> Ver en listado</> : <><Map size={14} /> Ver en mapa</>}
            </button>
          </div>
          {vistaMapa && list.length > 0 ? (
            <div>
              <MapaInmuebles
                items={list.filter((p) => p.lat && p.lng).map((p) => ({ ficha: p.ficha, name: p.name, price: p.price, lat: p.lat as number, lng: p.lng as number }))}
                onVerFicha={(f) => { const p = list.find((x) => x.ficha === f); if (p) { setSelected(p); setFotoIdx(0); setVistaMapa(false); } }}
              />
              {list.some((p) => !p.lat || !p.lng) && (
                <p className="mt-3 text-xs text-muted-foreground">{list.filter((p) => !p.lat || !p.lng).length} propiedad{list.filter((p) => !p.lat || !p.lng).length === 1 ? "" : "es"} sin ubicación exacta no se muestra{list.filter((p) => !p.lat || !p.lng).length === 1 ? "" : "n"} en el mapa; sí aparece{list.filter((p) => !p.lat || !p.lng).length === 1 ? "" : "n"} en el listado.</p>
              )}
            </div>
          ) : list.length === 0 ? (
            cat === "Oportunidad" && !hayFiltros ? (
              <div className="py-24 text-center">
                <h2 className="font-display text-4xl md:text-5xl leading-tight">Próximamente</h2>
                <p className="mt-4 text-muted-foreground text-lg">Estamos preparando esta sección.</p>
              </div>
            ) : (
              <div className="py-24 text-center">
                <h2 className="font-display text-3xl md:text-4xl leading-tight">Ningún inmueble coincide con esos filtros</h2>
                <p className="mt-4 text-muted-foreground text-lg">Quita algún filtro o dale a Limpiar para ver todo.</p>
              </div>
            )
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
              {list.map((p, i) => (
                <Reveal key={p.ficha} delay={i * 60}>
                  <article className="group">
                    <div
                      className="relative overflow-hidden aspect-[4/3] cursor-pointer"
                      onClick={() => { setSelected(p); setFotoIdx(0); }}
                    >
                      <img src={p.img} alt={p.name} loading="lazy" width={900} height={675} className="w-full h-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                    </div>
                    <div className="mt-3 md:mt-5">
                      <p className="flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        <MapPin size={12} /> {p.loc}
                      </p>
                      <h3
                        className="font-display text-base leading-tight md:text-2xl mt-2 cursor-pointer hover:text-accent transition-colors"
                        onClick={() => { setSelected(p); setFotoIdx(0); }}
                      >
                        {p.name}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground mt-1">{p.detail}</p>
                      <p className="font-display text-lg md:text-2xl mt-2 md:mt-4">{p.price}</p>
                      <div className="mt-3 md:mt-5 hidden md:flex flex-nowrap gap-3">
                        <button
                          onClick={() => { setSelected(p); setFotoIdx(0); }}
                          className="hidden md:inline-flex items-center justify-center gap-2 px-3 md:px-4 py-3 bg-[var(--terracota)] text-[var(--lino)] text-[10px] uppercase tracking-[0.15em] whitespace-nowrap hover:bg-[var(--lino)] hover:text-[var(--negro)] transition-colors duration-500 w-full md:w-auto"
                        >
                          Ver ficha <ArrowRight size={13} />
                        </button>
                        <a
                          href={`https://wa.me/523332016859?text=${encodeURIComponent(`Hola, quiero esta casa: ${p.name}, ${p.loc}, ${p.price}. ¿Me pueden dar información?`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="hidden md:inline-flex items-center gap-2 px-4 py-3 border border-foreground/30 text-[10px] uppercase tracking-[0.15em] whitespace-nowrap hover:bg-[var(--terracota)] hover:border-[var(--terracota)] hover:text-[var(--lino)] transition-colors duration-500"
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
            </div>
          </div>
          </>
          )}
        </div>
      </section>
    </>
  );
}
