'use client';

import { MapPin, Package, Building2, RotateCcw, Filter } from 'lucide-react';
import { Filtros, Unidad } from '@/lib/types';

interface FiltersBarProps {
  filtros: Filtros;
  onChange: (filtros: Filtros) => void;
  unidades: Unidad[];
  resultadosVisibles: number;
  totalUnidades: number;
}

export default function FiltersBar({
  filtros,
  onChange,
  unidades,
  resultadosVisibles,
  totalUnidades,
}: FiltersBarProps) {
  // Opciones derivadas de las unidades
  const ciudades = Array.from(
    new Set(unidades.map((u) => u.ubicacion.ciudad_nombre)),
  ).sort();
  const tiposUnidad = Array.from(
    new Set(unidades.map((u) => u.tipo_unidad)),
  ).sort();

  const hayFiltrosActivos =
    filtros.ciudad !== '' ||
    filtros.tipoUnidad !== '' ||
    filtros.tipoPropiedad !== '';

  const limpiar = () =>
    onChange({ ciudad: '', tipoUnidad: '', tipoPropiedad: '' });

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="flex items-center gap-2 pr-2">
        <Filter size={16} className="text-brand-700" />
        <span className="text-sm font-semibold text-slate-700">Filtros</span>
      </div>

      {/* Ciudad */}
      <div className="flex items-center gap-2">
        <MapPin size={15} className="text-slate-400" />
        <select
          value={filtros.ciudad}
          onChange={(e) => onChange({ ...filtros, ciudad: e.target.value })}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          <option value="">Todas las ciudades</option>
          {ciudades.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Tipo de unidad */}
      <div className="flex items-center gap-2">
        <Package size={15} className="text-slate-400" />
        <select
          value={filtros.tipoUnidad}
          onChange={(e) =>
            onChange({ ...filtros, tipoUnidad: e.target.value })
          }
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          <option value="">Todos los tipos</option>
          {tiposUnidad.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Tipo de propiedad (segmented) */}
      <div className="flex items-center gap-2">
        <Building2 size={15} className="text-slate-400" />
        <div className="flex items-center rounded-lg border border-slate-300 bg-slate-50 p-0.5">
          {[
            { val: '', label: 'Todos' },
            { val: 'Flota Propia', label: 'Propia' },
            { val: 'Proveedor Externo', label: 'Terceros' },
          ].map((opt) => (
            <button
              key={opt.val}
              type="button"
              onClick={() =>
                onChange({ ...filtros, tipoPropiedad: opt.val })
              }
              className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                filtros.tipoPropiedad === opt.val
                  ? 'bg-white text-brand-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Resultados + limpiar */}
      <div className="ml-auto flex items-center gap-3">
        {hayFiltrosActivos && (
          <button
            type="button"
            onClick={limpiar}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          >
            <RotateCcw size={13} />
            Limpiar
          </button>
        )}
        <span className="flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          {resultadosVisibles} / {totalUnidades} unidades
        </span>
      </div>
    </div>
  );
}