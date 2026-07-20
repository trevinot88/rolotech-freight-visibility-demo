'use client';

import { useState } from 'react';
import {
  Bot,
  Terminal,
  Brain,
  Zap,
  CheckCircle2,
  ArrowRight,
  Cpu,
} from 'lucide-react';

// Log técnico simulado de peticiones API
const logApi = [
  {
    hora: '11:48:02',
    metodo: 'POST',
    endpoint: '/api/webhooks/whatsapp',
    status: 200,
    ms: 142,
    detalle: 'Mensaje recibido de +52 81 1234 5678',
  },
  {
    hora: '11:48:02',
    metodo: 'POST',
    endpoint: '/api/ia/parse-nlp',
    status: 200,
    ms: 891,
    detalle: 'Extracción: tipo=Caja Seca 53 FT, ciudad=MTY, proveedor=Transportes Treviño',
  },
  {
    hora: '11:48:03',
    metodo: 'POST',
    endpoint: '/api/unidades',
    status: 201,
    ms: 64,
    detalle: 'Unidad creada · ID: MTY-CS53-044',
  },
  {
    hora: '11:47:15',
    metodo: 'POST',
    endpoint: '/api/webhooks/whatsapp',
    status: 200,
    ms: 118,
    detalle: 'Mensaje recibido de +52 55 9876 5432',
  },
  {
    hora: '11:47:16',
    metodo: 'POST',
    endpoint: '/api/ia/parse-nlp',
    status: 200,
    ms: 1024,
    detalle: 'Extracción: tipo=Plataforma 48 FT, ciudad=GDL, proveedor=Logística del Centro',
  },
  {
    hora: '11:47:16',
    metodo: 'POST',
    endpoint: '/api/unidades',
    status: 201,
    ms: 58,
    detalle: 'Unidad creada · ID: GDL-PLT-031',
  },
];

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

        {/* ─── Log técnico de API ────────────────────────────────── */}
        <div className="lg:col-span-3 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
            <div className="flex items-center gap-2">
              <Terminal size={16} className="text-green-400" />
              <h3 className="text-sm font-semibold text-slate-200">
                Log de Peticiones API
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <span className="text-[11px] font-medium text-green-400">
                En vivo
              </span>
            </div>
          </div>
          <div className="max-h-[460px] space-y-1 overflow-y-auto p-4 font-mono text-xs">
            {logApi.map((log, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-md px-2 py-1.5 hover:bg-slate-900"
              >
                <span className="shrink-0 text-slate-500">{log.hora}</span>
                <span
                  className={`shrink-0 font-bold ${
                    log.metodo === 'POST' ? 'text-amber-400' : 'text-blue-400'
                  }`}
                >
                  {log.metodo}
                </span>
                <span className="shrink-0 text-slate-300">{log.endpoint}</span>
                <span className="shrink-0 font-semibold text-green-400">
                  {log.status}
                </span>
                <span className="shrink-0 text-slate-500">{log.ms}ms</span>
                <span className="min-w-0 flex-1 truncate text-slate-400">
                  {log.detalle}
                </span>
              </div>
            ))}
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
            { paso: '2', titulo: 'Webhook', desc: 'Se recibe el payload en /api/webhooks' },
            { paso: '3', titulo: 'IA / NLP', desc: 'Extracción de entidades' },
            { paso: '4', titulo: 'Registro', desc: 'Nueva unidad en la base de datos' },
            { paso: '5', titulo: 'Mapa', desc: 'Pin aparece automáticamente' },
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