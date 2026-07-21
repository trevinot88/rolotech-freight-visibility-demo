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
} from 'lucide-react';

export default function WhatsAppAutomationView() {
  const [modoAutonomo, setModoAutonomo] = useState(true);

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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* ─── Tarjeta explicativa NLP ───────────────────────────── */}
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

        {/* ─── Concepto: Número de WhatsApp del Cerebro ──────────── */}
        <div className="lg:col-span-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
            <div className="flex items-center gap-2">
              <MessageCircle size={16} className="text-green-600" />
              <h3 className="text-sm font-semibold text-slate-800">
                Número Inteligente de WhatsApp
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <span className="text-[11px] font-medium text-green-600">
                Activo
              </span>
            </div>
          </div>

          <div className="p-6">
            {/* Número destacado */}
            <div className="flex flex-col items-start gap-4 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 p-5 ring-1 ring-green-200 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-500 text-white shadow-md shadow-green-500/30">
                <Smartphone size={26} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700">
                  Línea dedicada del cerebro IA
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
                  +52 81 0000 0000
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Comparte este número con tus proveedores para reportar disponibilidad
                </p>
              </div>
              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-700"
              >
                <MessageCircle size={15} />
                Copiar enlace
              </button>
            </div>

            {/* Explicación del concepto */}
            <div className="mt-5 space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 ring-1 ring-brand-200">
                  <Sparkles size={14} className="text-brand-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    ¿Cómo funciona?
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Hoy la mayoría de los transportistas comparten su disponibilidad
                    por WhatsApp en texto libre. En lugar de pedirles que cambien su
                    forma de trabajar, este número recibe esos mismos mensajes y el
                    <span className="font-semibold text-brand-700"> cerebro de IA </span>
                    comprende la información como lo haría un humano y alimenta la
                    plataforma automáticamente.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-green-50 ring-1 ring-green-200">
                  <CheckCircle2 size={14} className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Sin fricción para el transportista
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    El proveedor solo agrega el número a su chat y envía su mensaje
                    habitual. No instala apps, no aprende formularios, no cambia su
                    rutina. El sistema se adapta a él, no al revés.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 ring-1 ring-amber-200">
                  <Brain size={14} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    El cerebro entiende cualquier mensaje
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