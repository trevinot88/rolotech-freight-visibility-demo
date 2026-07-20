'use client';

import { useMemo, useState } from 'react';
import { MapPinned, Activity, Truck, Zap } from 'lucide-react';
import FiltersBar from '@/components/FiltersBar';
import AvailabilityMap from '@/components/AvailabilityMap';
import AutomationMonitor from '@/components/AutomationMonitor';
import { Filtros, Unidad } from '@/lib/types';

interface MapaDisponibilidadViewProps {
  unidades: Unidad[];
  onNewUnit: (unidad: Unidad) => void;
  unidadesNuevasIds: string[];
}

export default function MapaDisponibilidadView({
  unidades,
  onNewUnit,
  unidadesNuevasIds,
}: MapaDisponibilidadViewProps) {
  const [filtros, setFiltros] = useState<Filtros>({
    ciudad: '',
    tipoUnidad: '',
    tipoPropiedad: '',
  });

  // ─── Filtrado en memoria ──────────────────────────────────────────────────
  const unidadesFiltradas = useMemo(() => {
    return unidades.filter((u) => {
      if (filtros.ciudad && u.ubicacion.ciudad_nombre !== filtros.ciudad)
        return false;
      if (filtros.tipoUnidad && u.tipo_unidad !== filtros.tipoUnidad)
        return false;
      if (filtros.tipoPropiedad && u.tipo_propiedad !== filtros.tipoPropiedad)
        return false;
      return true;
    });
  }, [unidades, filtros]);

  // ─── KPIs rápidos ──────────────────────────────────────────────────────────
  const kpis = useMemo(() => {
    const propias = unidades.filter(
      (u) => u.tipo_propiedad === 'Flota Propia',
    ).length;
    const terceros = unidades.length - propias;
    const automatizadas = unidades.filter(
      (u) => u.origen === 'whatsapp',
    ).length;
    return { total: unidades.length, propias, terceros, automatizadas };
  }, [unidades]);

  return (
    <main className="flex min-w-0 flex-1 flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3.5">
        <div>
          <div className="flex items-center gap-2">
            <MapPinned size={18} className="text-brand-700" />
            <h2 className="text-base font-semibold text-slate-900">
              Mapa de Disponibilidad
            </h2>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
              Tiempo real
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            Visibilidad operativa de flota propia y de terceros ·{' '}
            {kpis.total} unidades activas
          </p>
        </div>

        {/* KPIs */}
        <div className="hidden items-center gap-2 lg:flex">
          <Kpi
            icon={<Truck size={14} />}
            label="Flota Propia"
            value={kpis.propias}
            tone="brand"
          />
          <Kpi
            icon={<Activity size={14} />}
            label="Terceros"
            value={kpis.terceros}
            tone="amber"
          />
          <Kpi
            icon={<Zap size={14} />}
            label="Automatizadas"
            value={kpis.automatizadas}
            tone="green"
          />
        </div>
      </header>

      {/* Contenido: 70% mapa / 30% monitor */}
      <div className="flex min-h-0 flex-1 gap-4 p-4">
        {/* Mapa + filtros (70%) */}
        <section className="flex min-w-0 flex-1 flex-col gap-3 lg:basis-[70%]">
          <FiltersBar
            filtros={filtros}
            onChange={setFiltros}
            unidades={unidades}
            resultadosVisibles={unidadesFiltradas.length}
            totalUnidades={unidades.length}
          />
          <div className="relative min-h-0 flex-1">
            <AvailabilityMap
              unidades={unidadesFiltradas}
              unidadesNuevasIds={unidadesNuevasIds}
            />
            {/* Leyenda */}
            <div className="pointer-events-none absolute bottom-3 left-3 z-[1000] rounded-lg border border-slate-200 bg-white/95 px-3 py-2 shadow-sm backdrop-blur">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Leyenda
              </p>
              <div className="space-y-1">
                <LeyendaItem color="#1e3a8a" label="Flota Propia" />
                <LeyendaItem color="#d97706" label="Proveedor Externo" />
                <LeyendaItem color="#16a34a" label="Nuevo (WhatsApp)" pulse />
              </div>
            </div>
          </div>
        </section>

        {/* Monitor de automatización (30%) */}
        <section className="min-h-0 w-full max-w-md lg:basis-[30%] lg:max-w-none">
          <AutomationMonitor onNewUnit={onNewUnit} />
        </section>
      </div>
    </main>
  );
}

// ─── Subcomponentes de UI ─────────────────────────────────────────────────────

function Kpi({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tone: 'brand' | 'amber' | 'green';
}) {
  const tones = {
    brand: 'bg-brand-50 text-brand-700',
    amber: 'bg-amber-50 text-amber-700',
    green: 'bg-green-50 text-green-700',
  } as const;
  return (
    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5">
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-md ${tones[tone]}`}
      >
        {icon}
      </span>
      <div className="flex flex-col leading-tight">
        <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
          {label}
        </span>
        <span className="text-sm font-bold text-slate-900">{value}</span>
      </div>
    </div>
  );
}

function LeyendaItem({
  color,
  label,
  pulse = false,
}: {
  color: string;
  label: string;
  pulse?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-3 w-3 items-center justify-center">
        {pulse && (
          <span
            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
            style={{ background: color }}
          />
        )}
        <span
          className="relative inline-flex h-3 w-3 rounded-full border-2 border-white"
          style={{ background: color, boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
        />
      </span>
      <span className="text-[11px] font-medium text-slate-600">{label}</span>
    </div>
  );
}