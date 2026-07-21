'use client';

import { useState } from 'react';
import {
  Bot,
  Brain,
  Zap,
  CheckCircle2,
  ArrowRight,
  Cpu,
  MessageCircle,
  Smartphone,
  Sparkles,
  Plus,
  Pencil,
  Trash2,
  Clock,
} from 'lucide-react';

interface Disponibilidad {
  id: string;
  ruta: string;
  tipoCaja: string;
  proveedor: string;
  hora: string;
  origen: 'ia' | 'manual';
}

const mockDisponibilidades: Disponibilidad[] = [
  {
    id: '1',
    ruta: 'Monterrey → Laredo',
    tipoCaja: 'Caja Seca 53 FT',
    proveedor: 'Transportes Treviño',
    hora: 'Hace 2 min',
    origen: 'ia',
  },
  {
    id: '2',
    ruta: 'Querétaro → CDMX',
    tipoCaja: 'Refrigerado 48 FT',
    proveedor: 'Logística del Bajío',
    hora: 'Hace 18 min',
    origen: 'ia',
  },
  {
    id: '3',
    ruta: 'Guadalajara → Manzanillo',
    tipoCaja: 'Plataforma 40 FT',
    proveedor: 'Carga Express',
    hora: 'Hace 45 min',
    origen: 'manual',
  },
  {
    id: '4',
    ruta: 'San Luis Potosí → Monterrey',
    tipoCaja: 'Caja Seca 53 FT',
    proveedor: 'Treviño Logistics',
    hora: 'Hace 1 h',
    origen: 'ia',
  },
  {
    id: '5',
    ruta: 'Altamira → Tampico',
    tipoCaja: 'Tolva 42 FT',
    proveedor: 'Grupo Norte Logística',
    hora: 'Hace 2 h',
    origen: 'manual',
  },
];

export default function WhatsAppAutomationView() {
  const [modoAutonomo, setModoAutonomo] = useState(true);
  const [disponibilidades] = useState<Disponibilidad[]>(mockDisponibilidades);

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      {/* ─── Título + Toggle ────────────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Panel de Control de IA
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Automatización de disponibilidad vía WhatsApp Business API
          </p>
        </div>
        {/* Toggle Modo Autónomo */}
        <button
          type="button"
          onClick={() => setModoAutonomo((v) => !v)}
          className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 transition-colors ${
            modoAutonomo
              ? 'border-green-200 bg-green-50'
              : 'border-slate-200 bg-white'
          }`}
        >
          <span className="flex items-center gap-2">
            <Cpu
              size={18}
              className={modoAutonomo ? 'text-green-600' : 'text-slate-400'}
            />
            <span className="text-sm font-semibold text-slate-700">
              Modo Autónomo
            </span>
          </span>
          <span
            className={`relative h-6 w-11 rounded-full transition-colors ${
              modoAutonomo ? 'bg-green-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                modoAutonomo ? 'left-[22px]' : 'left-0.5'
              }`}
            />
          </span>
          <span
            className={`text-xs font-bold ${
              modoAutonomo ? 'text-green-600' : 'text-slate-400'
            }`}
          >
            {modoAutonomo ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>

      {/* ─── Banner compacto: Número de WhatsApp de la IA ───────── */}
      <div className="flex flex-col items-stretch gap-3 rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-500 text-white shadow-md shadow-green-500/30">
            <Smartphone size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700">
                Línea IA
              </p>
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
              </span>
            </div>
            <p className="font-mono text-base font-bold text-slate-900 sm:text-lg">
              +52 81 0000 0000
            </p>
            <p className="hidden text-xs text-slate-600 sm:block">
              Compártelo con tus proveedores para reportar disponibilidad
            </p>
          </div>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-700"
        >
          <MessageCircle size={15} />
          Copiar enlace
        </button>
      </div>

      {/* ─── Grid: Concepto NLP + Tarjeta intel ──────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Tarjeta explicativa NLP */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-gradient-to-br from-brand-950 to-brand-800 p-6 text-white shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/40 ring-1 ring-brand-400/30">
            <Brain size={24} className="text-brand-200" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">
            Parseo de Lenguaje Natural (NLP)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-200">
            Cuando un transportista envía un mensaje de WhatsApp, la IA extrae
            automáticamente los campos clave sin importar cómo estén redactados:
          </p>
          <div className="mt-4 space-y-2.5">
            {[
              { campo: 'Tipo de Unidad', ej: "'caja de 53' → Caja Seca 53 FT" },
              { campo: 'Ubicación', ej: "'en MTY' → Monterrey, NL" },
              { campo: 'Disponibilidad', ej: "'tengo libre' → Disponible" },
              { campo: 'Proveedor', ej: "'Transportes Treviño'" },
            ].map((item) => (
              <div
                key={item.campo}
                className="rounded-lg bg-white/5 px-3 py-2"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-300">
                  {item.campo}
                </p>
                <p className="text-xs text-brand-100">{item.ej}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 rounded-lg bg-green-500/15 px-3 py-2 ring-1 ring-green-400/30">
            <Zap size={14} className="text-green-400" />
            <p className="text-xs font-medium text-green-200">
              Precisión del modelo: 99.2%
            </p>
          </div>
        </div>

        {/* Tarjeta ¿Cómo funciona? */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={18} className="text-brand-600" />
            <h3 className="text-base font-semibold text-slate-900">
              ¿Cómo funciona el cerebro de IA?
            </h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 ring-1 ring-brand-200">
                <Sparkles size={14} className="text-brand-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Se adapta al transportista
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Los transportistas comparten su disponibilidad por WhatsApp en
                  texto libre. Este número recibe esos mensajes y el{' '}
                  <span className="font-semibold text-brand-700">
                    cerebro de IA
                  </span>{' '}
                  comprende la información como lo haría un humano.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-green-50 ring-1 ring-green-200">
                <CheckCircle2 size={14} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Sin fricción para el proveedor
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  El proveedor solo agrega el número a su chat y envía su mensaje
                  habitual. No instala apps, no aprende formularios. El sistema se
                  adapta a él.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 ring-1 ring-amber-200">
                <Brain size={14} className="text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Entiende cualquier mensaje
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Reconoce abreviaciones, errores de ortografía y diferentes formas
                  de redactar. Cada mensaje se convierte en un registro estructurado
                  que aparece en el mapa en segundos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Últimas disponibilidades registradas ───────────────── */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Header de la tarjeta */}
        <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-brand-600" />
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Últimas disponibilidades
              </h3>
              <p className="text-xs text-slate-500">
                Registros recientes capturados por IA o de forma manual
              </p>
            </div>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
          >
            <Plus size={16} strokeWidth={2.5} />
            Registro Manual
          </button>
        </div>

        {/* Tabla desktop */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60">
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Ruta
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Tipo de Caja
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Proveedor
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Hora
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Origen
                </th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {disponibilidades.map((d) => (
                <tr key={d.id} className="group transition-colors hover:bg-slate-50">
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-medium text-slate-800">{d.ruta}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-sm text-slate-600">{d.tipoCaja}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-sm text-slate-600">{d.proveedor}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-xs text-slate-500">{d.hora}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <OrigenBadge origen={d.origen} />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        aria-label="Editar registro"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        aria-label="Eliminar registro"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Listado móvil (cards apiladas) */}
        <div className="divide-y divide-slate-100 md:hidden">
          {disponibilidades.map((d) => (
            <div key={d.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-800">
                      {d.ruta}
                    </p>
                    <OrigenBadge origen={d.origen} />
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{d.tipoCaja}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {d.proveedor} · {d.hora}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Editar registro"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Eliminar registro"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Flujo de automatización ────────────────────────────── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Bot size={18} className="text-brand-600" />
          <h3 className="text-base font-semibold text-slate-900">
            Flujo de Automatización
          </h3>
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {[
            { paso: '1', titulo: 'Mensaje WhatsApp', desc: 'El transportista envía disponibilidad' },
            { paso: '2', titulo: 'Cerebro IA', desc: 'Comprende y extrae la información' },
            { paso: '3', titulo: 'Registro', desc: 'Nueva unidad en la base de datos' },
            { paso: '4', titulo: 'Mapa', desc: 'Pin aparece automáticamente' },
          ].map((item, i, arr) => (
            <div key={item.paso} className="flex flex-1 items-center gap-3">
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
                  {item.paso}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800">
                    {item.titulo}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {item.desc}
                  </p>
                </div>
              </div>
              {i < arr.length - 1 && (
                <ArrowRight size={16} className="hidden shrink-0 text-slate-300 sm:block" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2.5 ring-1 ring-green-200">
          <CheckCircle2 size={16} className="text-green-600" />
          <p className="text-xs font-medium text-green-700">
            Cero intervención manual · De WhatsApp al mapa en menos de 3 segundos
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Componente auxiliar: Badge de origen ─────────────────────────────────
function OrigenBadge({ origen }: { origen: 'ia' | 'manual' }) {
  if (origen === 'ia') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-semibold text-green-700 ring-1 ring-green-200">
        <Bot size={11} strokeWidth={2.5} />
        IA (Auto)
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-300">
      <Pencil size={11} strokeWidth={2.5} />
      Manual
    </span>
  );
}