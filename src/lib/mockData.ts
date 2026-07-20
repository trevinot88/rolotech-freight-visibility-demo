import { Unidad } from './types';

// ─── Mock data: 10 unidades disponibles ───────────────────────────────────────
// Distribuidas en ciudades clave de México. Mezcla de flota propia y proveedores externos.
// Cubre los 8 tipos de unidad del catálogo del cliente:
//   1.5 Tons · 3.5 Caja Seca · 3.5 Plataforma · Rabón Caja Seca · Tortón
//   Plataforma 48 FT · Plataforma 53 FT · Caja Seca 53 FT

export const unidadesIniciales: Unidad[] = [
  {
    id: 'RT-001',
    tipo_unidad: 'Caja Seca 53 FT',
    ubicacion: { lat: 19.4326, lng: -99.1332, ciudad_nombre: 'Ciudad de México' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-002',
    tipo_unidad: 'Plataforma 48 FT',
    ubicacion: { lat: 19.2433, lng: -99.6089, ciudad_nombre: 'Toluca' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-003',
    tipo_unidad: 'Tortón',
    ubicacion: { lat: 20.6597, lng: -103.3496, ciudad_nombre: 'Guadalajara' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Transportes del Bajío',
    origen: 'inicial',
  },
  {
    id: 'RT-004',
    tipo_unidad: 'Rabón Caja Seca',
    ubicacion: { lat: 20.5888, lng: -100.3899, ciudad_nombre: 'Querétaro' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-005',
    tipo_unidad: '3.5 Caja Seca',
    ubicacion: { lat: 22.1565, lng: -100.9855, ciudad_nombre: 'San Luis Potosí' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Grupo Norte Carga',
    origen: 'inicial',
  },
  {
    id: 'RT-006',
    tipo_unidad: '3.5 Plataforma',
    ubicacion: { lat: 21.1619, lng: -101.6921, ciudad_nombre: 'León' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-007',
    tipo_unidad: '1.5 Tons',
    ubicacion: { lat: 25.4232, lng: -101.0053, ciudad_nombre: 'Saltillo' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Transportes Treviño',
    origen: 'inicial',
  },
  {
    id: 'RT-008',
    tipo_unidad: 'Plataforma 53 FT',
    ubicacion: { lat: 19.1738, lng: -96.1342, ciudad_nombre: 'Veracruz' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Logística del Golfo',
    origen: 'inicial',
  },
  {
    id: 'RT-009',
    tipo_unidad: 'Caja Seca 53 FT',
    ubicacion: { lat: 32.5149, lng: -117.0382, ciudad_nombre: 'Tijuana' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-010',
    tipo_unidad: 'Tortón',
    ubicacion: { lat: 25.6726, lng: -100.3078, ciudad_nombre: 'Monterrey' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Línea Motorizada del Norte',
    origen: 'inicial',
  },
];

// ─── Mensaje simulado de WhatsApp ─────────────────────────────────────────────
// El mismo que aparece en el feed del Monitor de Automatización.

export const MENSAJE_WHATSAPP_SIMULADO =
  "Qué onda, tengo caja de 53 libre en MTY - Transportes Treviño";

// ─── Unidad generada a partir del mensaje simulado ────────────────────────────
// Coordenadas de Monterrey, NL. Se agrega al mapa automáticamente tras la secuencia IA.

export const unidadMonterrey: Unidad = {
  id: 'WA-MTY-001',
  tipo_unidad: 'Caja Seca 53 FT',
  ubicacion: { lat: 25.6866, lng: -100.3161, ciudad_nombre: 'Monterrey' },
  estatus: 'Disponible',
  tipo_propiedad: 'Proveedor Externo',
  proveedor_nombre: 'Transportes Treviño',
  origen: 'whatsapp',
};