// Estado de cada propiedad del inventario de /inmuebles (una entrada por propiedad).
// Al agregar una propiedad nueva en inmuebles.tsx, agregar aquí su estado;
// el contador "Estados con presencia" de /nosotros se calcula solo.
export const estadosInventario: string[] = [
  "Jalisco", // Galaxia Bonito Jalisco
  "Jalisco", // Valle de Tejeda
  "Jalisco", // Cima del Sol II
  "Jalisco", // Terravista
  "Jalisco", // Rancho de la Cruz
  "Jalisco", // Almaterra 33H
  "Jalisco", // Terreno Marcelino García Barragán
  "Jalisco", // Los Ruiseñores
  "Jalisco", // Villa Fontana
  "Jalisco", // Infonavit Estadio
  "Jalisco", // Real del Valle
  "Jalisco", // Real Casa Blanca
  "Jalisco", // Colinas de Los Robles
  "Jalisco", // Atlas
];

export const totalEstados = new Set(estadosInventario).size;
