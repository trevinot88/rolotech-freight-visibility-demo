'use client';

import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Unidad } from '@/lib/types';

// ─── Configuración de íconos personalizados ──────────────────────────────────
// Sin esto, leaflet mostraría íconos rotos en bundlers modernos.

const PIN_PROPIA = '#1e3a8a'; // brand-900
const PIN_TERCERO = '#d97706'; // amber-600
const PIN_NUEVO = '#16a34a'; // green-600

function crearIcono(color: string, destacar = false): L.DivIcon {
  const ring = destacar
    ? `<span class="absolute inline-flex h-full w-full animate-pulse-ring rounded-full" style="background:${color};opacity:0.5"></span>`
    : '';
  return L.divIcon({
    className: 'rt-pin',
    html: `
      <div class="relative flex items-center justify-center" style="width:22px;height:22px;">
        ${ring}
        <div class="rt-pin-dot" style="background:${color}"></div>
      </div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    popupAnchor: [0, -12],
  });
}

// ─── Componente auxiliar: recalcula el bounds cuando cambian las unidades ─────

function FitBounds({ unidades }: { unidades: Unidad[] }) {
  const map = useMap();

  useEffect(() => {
    if (unidades.length === 0) return;
    if (unidades.length === 1) {
      const u = unidades[0];
      map.setView([u.ubicacion.lat, u.ubicacion.lng], 7, { animate: true });
      return;
    }
    const bounds = L.latLngBounds(
      unidades.map((u) => [u.ubicacion.lat, u.ubicacion.lng] as [number, number]),
    );
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 7 });
  }, [unidades, map]);

  return null;
}

// ─── Componente principal del mapa ───────────────────────────────────────────

interface AvailabilityMapViewProps {
  unidades: Unidad[];
  /** IDs de unidades recién agregadas (para destacarlas) */
  unidadesNuevasIds?: string[];
}

export default function AvailabilityMapView({
  unidades,
  unidadesNuevasIds = [],
}: AvailabilityMapViewProps) {
  // Pre-calcular íconos por tipo de propiedad
  const iconos = useMemo(() => {
    const prop = crearIcono(PIN_PROPIA);
    const tercero = crearIcono(PIN_TERCERO);
    const nuevo = crearIcono(PIN_NUEVO, true);
    return { prop, tercero, nuevo };
  }, []);

  return (
    <MapContainer
      center={[23.6345, -102.5528]} // Centro de México
      zoom={5}
      scrollWheelZoom
      className="h-full w-full"
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      <FitBounds unidades={unidades} />

      {unidades.map((u) => {
        const esNueva = unidadesNuevasIds.includes(u.id);
        const icono =
          esNueva
            ? iconos.nuevo
            : u.tipo_propiedad === 'Flota Propia'
              ? iconos.prop
              : iconos.tercero;

        return (
          <Marker
            key={u.id}
            position={[u.ubicacion.lat, u.ubicacion.lng]}
            icon={icono}
          >
            <Popup>
              <div className="min-w-[180px]">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-slate-900">
                    {u.id}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      u.tipo_propiedad === 'Flota Propia'
                        ? 'bg-brand-100 text-brand-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {u.tipo_propiedad === 'Flota Propia'
                      ? 'Flota Propia'
                      : 'Tercero'}
                  </span>
                </div>
                <div className="space-y-0.5 text-[12px] text-slate-600">
                  <p>
                    <span className="font-medium text-slate-500">Tipo:</span>{' '}
                    {u.tipo_unidad}
                  </p>
                  <p>
                    <span className="font-medium text-slate-500">Ubicación:</span>{' '}
                    {u.ubicacion.ciudad_nombre}
                  </p>
                  <p>
                    <span className="font-medium text-slate-500">Proveedor:</span>{' '}
                    {u.proveedor_nombre}
                  </p>
                  <p className="pt-0.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                      ● {u.estatus}
                    </span>
                    {u.origen === 'whatsapp' && (
                      <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">
                        via WhatsApp
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}