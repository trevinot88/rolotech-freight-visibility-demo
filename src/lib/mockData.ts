import { Unidad } from './types';

// ─── Mock data: 9 unidades disponibles ────────────────────────────────────────
// Distribuidas en ciudades clave de México. Mezcla de flota propia y proveedores externos.

export const unidadesIniciales: Unidad[] = [
  {
    id: 'RT-001',
    tipo_unidad: 'Caja Seca 53',
    ubicacion: { lat: 19.4326, lng: -99.1332, ciudad_nombre: 'Ciudad de México' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-002',
    tipo_unidad: 'Plataforma',
    ubicacion: { lat: 19.2433, lng: -99.6089, ciudad_nombre: 'Toluca' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-003',
    tipo_unidad: 'Caja Seca 53',
    ubicacion: { lat: 20.6597, lng: -103.3496, ciudad_nombre: 'Guadalajara' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Transportes del Bajío',
    origen: 'inicial',
  },
  {
    id: 'RT-004',
    tipo_unidad: 'Caja Seca 53',
    ubicacion: { lat: 20.5888, lng: -100.3899, ciudad_nombre: 'Querétaro' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-005',
    tipo_unidad: 'Plataforma',
    ubicacion: { lat: 22.1565, lng: -100.9855, ciudad_nombre: 'San Luis Potosí' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Grupo Norte Carga',
    origen: 'inicial',
  },
  {
    id: 'RT-006',
    tipo_unidad: 'Caja Seca 53',
    ubicacion: { lat: 21.1619, lng: -101.6921, ciudad_nombre: 'León' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
    origen: 'inicial',
  },
  {
    id: 'RT-007',
    tipo_unidad: 'Caja Seca 53',
    ubicacion: { lat: 25.4232, lng: -101.0053, ciudad_nombre: 'Saltillo' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Transportes Treviño',
    origen: 'inicial',
  },
  {
    id: 'RT-008',
    tipo_unidad: 'Plataforma',
    ubicacion: { lat: 19.1738, lng: -96.1342, ciudad_nombre: 'Veracruz' },
    estatus: 'Disponible',
    tipo_propiedad: 'Proveedor Externo',
    proveedor_nombre: 'Logística del Golfo',
    origen: 'inicial',
  },
  {
    id: 'RT-009',
    tipo_unidad: 'Caja Seca 53',
    ubicacion: { lat: 32.5149, lng: -117.0382, ciudad_nombre: 'Tijuana' },
    estatus: 'Disponible',
    tipo_propiedad: 'Flota Propia',
    proveedor_nombre: 'RoloTech Logistics',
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
  tipo_unidad: 'Caja Seca 53',
  ubicacion: { lat: 25.6866, lng: -100.3161, ciudad_nombre: 'Monterrey' },
  estatus: 'Disponible',
  tipo_propiedad: 'Proveedor Externo',
  proveedor_nombre: 'Transportes Treviño',
  origen: 'whatsapp',
};