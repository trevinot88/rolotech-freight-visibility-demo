'use client';

import {
  Clock,
  Target,
  Truck,
  ShieldCheck,
  TrendingUp,
  MapPin,
  PackageCheck,
} from 'lucide-react';

// KPIs del dashboard (mezcla operativos + de negocio)
const kpis = [
  {
    id: 'horas',
    label: 'Horas Hombre Ahorradas',
    value: '142',
    suffix: 'hrs',
    icon: <Clock size={20} />,
    tone: 'brand' as const,
  },
  {
    id: 'ia',
    label: 'Precisión IA',
    value: '99.2',
    suffix: '%',
    icon: <Target size={20} />,
    tone: 'green' as const,
  },
  {
    id: 'unidades',
    label: 'Unidades Activas',
    value: '9',
    suffix: '',
    icon: <Truck size={20} />,
    tone: 'amber' as const,
  },
  {
    id: 'fugas',
    label: 'Fugas Prevenidas',
    value: '$12,400',
    suffix: '',
    icon: <ShieldCheck size={20} />,
    tone: 'green' as const,
  },
];

// Volumen por ciudad (datos simulados para gráfica de barras)
const volumenCiudad = [
  { ciudad: 'CDMX', volumen: 38, color: 'bg-brand-600' },
  { ciudad: 'MTY', volumen: 27, color: 'bg-brand-500' },
  { ciudad: 'GDL', volumen: 19, color: 'bg-brand-400' },
  { ciudad: 'QRO', volumen: 12, color: 'bg-brand-300' },
  { ciudad: 'TIJ', volumen: 8, color: 'bg-brand-300' },
];

// Últimos fletes completados
const fletesCompletados = [
  {
    folio: 'CP-2026-0841',
    ruta: 'MTY → CDMX',
    proveedor: 'Transportes Treviño',
    monto: '$28,400',
    hora: '11:32',
  },
  {
    folio: 'CP-2026-0840',
    ruta: 'GDL → QRO',
    proveedor: 'RoloTech Flota Propia',
    monto: '$19,800',
    hora: '10:15',
  },
  {
    folio: 'CP-2026-0839',
    ruta: 'TIJ → MEX',
    proveedor: 'Logística del Norte',
    monto: '$45,200',
    hora: '09:48',
  },
  {
    folio: 'CP-2026-0838',
    ruta: 'PUE → VER',
    proveedor: 'RoloTech Flota Propia',
    monto: '$12,650',
    hora: '08:20',
  },
];

const toneMap = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-200',
  green: 'bg-green-50 text-green-700 ring-green-200',
  amber: 'bg-amber-50 text-amber-700 ring-amber-200',
} as const;

export default function DashboardView() {
  const maxVolumen = Math.max(...volumenCiudad.map((v) => v.volumen));

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      {/* ─── Título ─────────────────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Dashboard Operativo
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Indicadores de negocio y operación · Actualizado en tiempo real
        </p>
      </div>

      {/* ─── KPIs ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${toneMap[kpi.tone]}`}
              >
                {kpi.icon}
              </div>
              <TrendingUp size={16} className="text-green-500" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {kpi.label}
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {kpi.value}
              {kpi.suffix && (
                <span className="ml-1 text-base font-medium text-slate-400">
                  {kpi.suffix}
                </span>
              )}
            </p>
          </div>
        ))}
      </div>

      {/* ─── Gráfica + Fletes ───────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Gráfica de barras: Volumen por ciudad */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Volumen por Ciudad
              </h3>
              <p className="text-xs text-slate-400">
                Fletes completados · Últimos 7 días
              </p>
            </div>
            <MapPin size={18} className="text-brand-600" />
          </div>
          <div className="flex h-56 items-end justify-around gap-3 sm:gap-6">
            {volumenCiudad.map((item) => (
              <div
                key={item.ciudad}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-bold text-slate-700">
                  {item.volumen}
                </span>
                <div className="flex w-full flex-1 items-end">
                  <div
                    className={`w-full rounded-t-lg ${item.color} transition-all duration-500 hover:opacity-80`}
                    style={{ height: `${(item.volumen / maxVolumen) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {item.ciudad}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Últimos fletes completados */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Últimos Fletes Completados
              </h3>
              <p className="text-xs text-slate-400">Hoy</p>
            </div>
            <PackageCheck size={18} className="text-green-600" />
          </div>
          <div className="space-y-3">
            {fletesCompletados.map((flete) => (
              <div
                key={flete.folio}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 transition-colors hover:bg-slate-100"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {flete.ruta}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {flete.folio} · {flete.proveedor}
                  </p>
                </div>
                <div className="ml-3 shrink-0 text-right">
                  <p className="text-sm font-bold text-slate-900">
                    {flete.monto}
                  </p>
                  <p className="text-[11px] text-slate-400">{flete.hora}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}