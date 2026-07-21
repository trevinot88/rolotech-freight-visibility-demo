'use client';

import {
  Target,
  Clock,
  DollarSign,
  Bot,
  TrendingUp,
  TrendingDown,
  Route,
  Truck,
  Trophy,
  AlertTriangle,
  PackageX,
  Loader2,
  Gauge,
} from 'lucide-react';

// ─── KPIs Superiores (4 tarjetas estratégicas) ────────────────────────────────
const kpis = [
  {
    id: 'fill-rate',
    label: 'Fill Rate de Solicitudes',
    value: '94.2',
    suffix: '%',
    meta: 'Meta >90% · +3.1% este mes',
    icon: <Target size={20} />,
    tone: 'brand' as const,
    trend: 'up' as const,
    trendValue: '+3.1%',
  },
  {
    id: 'tiempo-respuesta',
    label: 'Tiempo Resp. por Proveedor',
    value: '18',
    suffix: 'min',
    meta: 'Promedio de confirmación de unidad',
    icon: <Clock size={20} />,
    tone: 'green' as const,
    trend: 'down' as const,
    trendValue: '-2 min',
  },
  {
    id: 'costo-ruta',
    label: 'Costo Prom. GDL ➔ MTY',
    value: '$24,500',
    suffix: 'MXN',
    meta: 'Benchmark de ruta',
    icon: <DollarSign size={20} />,
    tone: 'amber' as const,
    trend: 'up' as const,
    trendValue: '+1.2%',
  },
  {
    id: 'horas-ahorradas',
    label: 'Horas Ahorradas (IA/Docs)',
    value: '142',
    suffix: 'hrs/mes',
    meta: 'Automatización Carta Porte',
    icon: <Bot size={20} />,
    tone: 'green' as const,
    trend: 'up' as const,
    trendValue: '+18 hrs',
  },
];

// ─── Matriz de Disponibilidad y Costo por Ruta ────────────────────────────────
const rutas = [
  {
    id: 'gdl-mty',
    ruta: 'GDL ➔ MTY',
    disponibles: 5,
    transito: 3,
    tiempoRespuesta: '14 min',
    proveedorTop: 'AMG Flota Propia',
    costo: '$24,500',
  },
  {
    id: 'cdmx-gdl',
    ruta: 'CDMX ➔ GDL',
    disponibles: 3,
    transito: 2,
    tiempoRespuesta: '22 min',
    proveedorTop: 'Transportes Treviño',
    costo: '$19,800',
  },
  {
    id: 'mty-laredo',
    ruta: 'MTY ➔ Laredo',
    disponibles: 2,
    transito: 4,
    tiempoRespuesta: '31 min',
    proveedorTop: 'Logística del Norte',
    costo: '$32,400',
  },
  {
    id: 'tij-mex',
    ruta: 'TIJ ➔ MEX',
    disponibles: 1,
    transito: 2,
    tiempoRespuesta: '45 min',
    proveedorTop: 'Logística del Norte',
    costo: '$45,200',
  },
  {
    id: 'pue-ver',
    ruta: 'PUE ➔ VER',
    disponibles: 4,
    transito: 1,
    tiempoRespuesta: '12 min',
    proveedorTop: 'AMG Flota Propia',
    costo: '$12,650',
  },
];

// ─── Ranking de Confiabilidad de Proveedores (Carrier Scorecard) ──────────────
const proveedores = [
  {
    id: 'amg',
    nombre: 'AMG Flota Propia',
    fillRate: 98.5,
    puntualidad: 96.2,
    fletesCompletados: 142,
    score: 97.4,
    destacado: true,
  },
  {
    id: 'trevino',
    nombre: 'Transportes Treviño',
    fillRate: 94.1,
    puntualidad: 91.8,
    fletesCompletados: 87,
    score: 93.0,
    destacado: false,
  },
  {
    id: 'norte',
    nombre: 'Logística del Norte',
    fillRate: 89.3,
    puntualidad: 85.5,
    fletesCompletados: 64,
    score: 87.4,
    destacado: false,
  },
  {
    id: 'express',
    nombre: 'Express Cargo MX',
    fillRate: 82.7,
    puntualidad: 78.4,
    fletesCompletados: 41,
    score: 80.6,
    destacado: false,
  },
];

// ─── Ecosistema Transportista (Carrier Insights) ──────────────────────────────
const carrierInsights = [
  {
    id: 'dias-muertos',
    label: 'Días Muertos por Unidad',
    value: '0.8',
    suffix: 'días',
    descripcion: 'Tiempo promedio sin generar ingresos',
    icon: <PackageX size={18} />,
    tone: 'amber' as const,
  },
  {
    id: 'carga-descarga',
    label: 'Tiempo Prom. Carga/Descarga',
    value: '3.8',
    suffix: 'hrs',
    descripcion: 'Alerta de demoras > 4 hrs',
    icon: <AlertTriangle size={18} />,
    tone: 'red' as const,
  },
  {
    id: 'km-vacio',
    label: 'Índice de KM Vacío',
    value: '12.4',
    suffix: '%',
    descripcion: 'Oportunidad de carga de regreso',
    icon: <Route size={18} />,
    tone: 'brand' as const,
  },
];

const toneMap = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-200',
  green: 'bg-green-50 text-green-700 ring-green-200',
  amber: 'bg-amber-50 text-amber-700 ring-amber-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
} as const;

const scoreTone = (score: number) => {
  if (score >= 95) return 'bg-green-500';
  if (score >= 85) return 'bg-brand-500';
  if (score >= 75) return 'bg-amber-500';
  return 'bg-red-500';
};

export default function DashboardView() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      {/* ─── Título ───────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Gauge size={22} className="text-brand-600" />
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Torre de Control
          </h2>
        </div>
        <p className="text-sm text-slate-500">
          Métricas estratégicas de alto valor · Fill Rate, Costos, Confiabilidad y
          Automatización
        </p>
      </div>

      {/* ─── 1. KPIs Superiores (Grid 4 col desktop / 1 col mobile) ───────── */}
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
              <div
                className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  kpi.trend === 'up'
                    ? 'bg-green-50 text-green-600'
                    : 'bg-blue-50 text-blue-600'
                }`}
              >
                {kpi.trend === 'up' ? (
                  <TrendingUp size={12} />
                ) : (
                  <TrendingDown size={12} />
                )}
                {kpi.trendValue}
              </div>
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
            <p className="mt-2 text-[11px] text-slate-500">{kpi.meta}</p>
          </div>
        ))}
      </div>

      {/* ─── 2. Matriz de Disponibilidad y Costo por Ruta ─────────────────── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Matriz de Disponibilidad y Costo por Ruta
            </h3>
            <p className="text-xs text-slate-400">
              Origen ➔ Destino · Unidades, respuesta y proveedor asignado
            </p>
          </div>
          <Route size={18} className="text-brand-600" />
        </div>

        {/* Tabla en desktop */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="pb-3 pr-4">Ruta</th>
                <th className="pb-3 pr-4">Disponibles / Tránsito</th>
                <th className="pb-3 pr-4">Tiempo Respuesta</th>
                <th className="pb-3 pr-4">Proveedor Top</th>
                <th className="pb-3 text-right">Costo Prom.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rutas.map((r) => (
                <tr key={r.id} className="group transition-colors hover:bg-slate-50">
                  <td className="py-3.5 pr-4">
                    <span className="font-semibold text-slate-800">{r.ruta}</span>
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 rounded-lg bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">
                        <Truck size={12} />
                        {r.disponibles}
                      </span>
                      <span className="text-slate-300">/</span>
                      <span className="flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
                        <Loader2 size={12} />
                        {r.transito}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-slate-600">{r.tiempoRespuesta}</td>
                  <td className="py-3.5 pr-4 text-slate-600">{r.proveedorTop}</td>
                  <td className="py-3.5 text-right font-bold text-slate-900">
                    {r.costo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cards en mobile */}
        <div className="space-y-3 md:hidden">
          {rutas.map((r) => (
            <div
              key={r.id}
              className="rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-800">{r.ruta}</span>
                <span className="font-bold text-slate-900">{r.costo}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="flex items-center gap-1 rounded-lg bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                  <Truck size={12} />
                  {r.disponibles} Disp.
                </span>
                <span className="flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">
                  <Loader2 size={12} />
                  {r.transito} Tránsito
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                <span>Respuesta: {r.tiempoRespuesta}</span>
                <span className="truncate">{r.proveedorTop}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 3. Ranking de Confiabilidad de Proveedores ───────────────────── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Ranking de Confiabilidad de Proveedores
            </h3>
            <p className="text-xs text-slate-400">
              Carrier Scorecard · Fill Rate y puntualidad
            </p>
          </div>
          <Trophy size={18} className="text-amber-500" />
        </div>

        <div className="space-y-3">
          {proveedores.map((p, idx) => (
            <div
              key={p.id}
              className={`flex items-center gap-4 rounded-xl border p-4 transition-colors ${
                p.destacado
                  ? 'border-brand-200 bg-brand-50'
                  : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
              }`}
            >
              {/* Ranking position */}
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  idx === 0
                    ? 'bg-amber-100 text-amber-700'
                    : idx === 1
                      ? 'bg-slate-200 text-slate-600'
                      : idx === 2
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-slate-100 text-slate-400'
                }`}
              >
                {idx + 1}
              </div>

              {/* Nombre + badges */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {p.nombre}
                  </p>
                  {p.destacado && (
                    <span className="shrink-0 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      TOP
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                  <span>
                    Fill Rate:{' '}
                    <span className="font-semibold text-slate-700">
                      {p.fillRate}%
                    </span>
                  </span>
                  <span>
                    Puntualidad:{' '}
                    <span className="font-semibold text-slate-700">
                      {p.puntualidad}%
                    </span>
                  </span>
                  <span>
                    Fletes:{' '}
                    <span className="font-semibold text-slate-700">
                      {p.fletesCompletados}
                    </span>
                  </span>
                </div>
              </div>

              {/* Score + barra */}
              <div className="shrink-0 text-right">
                <p className="text-lg font-bold text-slate-900">{p.score}</p>
                <div className="mt-1 h-1.5 w-16 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${scoreTone(p.score)}`}
                    style={{ width: `${p.score}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 4. Ecosistema Transportista (Carrier Insights) ───────────────── */}
      <div className="overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-brand-50 p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold text-slate-900">
                Métricas de Flota y Retorno
              </h3>
              <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                CARRIER INSIGHTS
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Ecosistema Transportista · Vista previa de alcance futuro
            </p>
          </div>
          <Truck size={18} className="text-brand-600" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {carrierInsights.map((ci) => (
            <div
              key={ci.id}
              className="rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ring-1 ${toneMap[ci.tone]}`}
                >
                  {ci.icon}
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {ci.label}
                </p>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900">
                {ci.value}
                <span className="ml-1 text-sm font-medium text-slate-400">
                  {ci.suffix}
                </span>
              </p>
              <p className="mt-1.5 text-[11px] text-slate-500">{ci.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}