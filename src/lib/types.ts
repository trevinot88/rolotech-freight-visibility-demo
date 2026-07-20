// ─── Tipos del demo de visibilidad de flota ──────────────────────────────────

// Catálogo completo de tipos de unidad del cliente (8 tipos)
export type TipoUnidad =
  | '1.5 Tons'
  | '3.5 Caja Seca'
  | '3.5 Plataforma'
  | 'Rabón Caja Seca'
  | 'Tortón'
  | 'Plataforma 48 FT'
  | 'Plataforma 53 FT'
  | 'Caja Seca 53 FT';

export type EstatusUnidad = 'Disponible';

export type TipoPropiedad = 'Flota Propia' | 'Proveedor Externo';

export interface Unidad {
  id: string;
  tipo_unidad: TipoUnidad;
  ubicacion: {
    lat: number;
    lng: number;
    ciudad_nombre: string;
  };
  estatus: EstatusUnidad;
  tipo_propiedad: TipoPropiedad;
  proveedor_nombre: string;
  /** Origen de registro: mock inicial o vía webhook WhatsApp */
  origen?: 'inicial' | 'whatsapp';
}

// ─── Monitor de automatización (webhook WhatsApp) ─────────────────────────────

export type TipoLog = 'received' | 'processing' | 'success';

export interface LogEntry {
  id: string;
  hora: string; // HH:MM:SS
  mensaje: string;
  tipo: TipoLog;
}

export interface Filtros {
  ciudad: string; // '' = todas
  tipoUnidad: string; // '' = todos
  tipoPropiedad: string; // '' = todos
}

// ─── Navegación del sidebar ───────────────────────────────────────────────────

export type TabId =
  | 'dashboard'
  | 'mapa'
  | 'automatizacion_whatsapp'
  | 'automatizacion_docs'
  | 'configuracion';
