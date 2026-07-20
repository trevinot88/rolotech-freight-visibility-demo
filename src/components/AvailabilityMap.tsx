'use client';

import dynamic from 'next/dynamic';
import { Unidad } from '@/lib/types';

// ─── Regla técnica crítica (SSR) ──────────────────────────────────────────────
// react-leaflet accede a `window` al importarse, lo cual rompe la hidratación
// en Next.js (SSR). Por eso importamos el componente del mapa dinámicamente
// con `ssr: false`: sólo se carga y renderiza en el cliente.

const AvailabilityMapView = dynamic(
  () => import('./AvailabilityMapView'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-slate-100">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <svg
            className="h-8 w-8 animate-spin text-brand-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <p className="text-sm font-medium">Cargando mapa…</p>
        </div>
      </div>
    ),
  },
);

interface AvailabilityMapProps {
  unidades: Unidad[];
  unidadesNuevasIds?: string[];
}

export default function AvailabilityMap({
  unidades,
  unidadesNuevasIds,
}: AvailabilityMapProps) {
  return (
    <div className="h-full w-full overflow-hidden rounded-xl border border-slate-200">
      <AvailabilityMapView
        unidades={unidades}
        unidadesNuevasIds={unidadesNuevasIds}
      />
    </div>
  );
}