'use client';

import { useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageCircle,
  Bot,
  CheckCircle2,
  Loader2,
  Radio,
  Sparkles,
} from 'lucide-react';
import { LogEntry, TipoLog, Unidad } from '@/lib/types';
import { MENSAJE_WHATSAPP_SIMULADO, unidadMonterrey } from '@/lib/mockData';

interface AutomationMonitorProps {
  /** Se invoca cuando la secuencia termina y se debe agregar la nueva unidad al mapa */
  onNewUnit: (unidad: Unidad) => void;
}

// ─── Estilos por tipo de log ──────────────────────────────────────────────────

const logStyles: Record<
  TipoLog,
  {
    accent: string;
    badge: string;
    badgeLabel: string;
    icon: React.ReactNode;
  }
> = {
  received: {
    accent: 'border-l-green-500',
    badge: 'bg-green-100 text-green-700',
    badgeLabel: 'WhatsApp',
    icon: <MessageCircle size={14} className="text-green-600" />,
  },
  processing: {
    accent: 'border-l-brand-500',
    badge: 'bg-brand-100 text-brand-700',
    badgeLabel: 'IA',
    icon: <Bot size={14} className="text-brand-600" />,
  },
  success: {
    accent: 'border-l-green-600',
    badge: 'bg-green-600 text-white',
    badgeLabel: 'Éxito',
    icon: <CheckCircle2 size={14} className="text-green-600" />,
  },
};

// ─── Helper: timestamp HH:MM:SS ───────────────────────────────────────────────

function ahora(): string {
  return new Date().toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

let idCounter = 0;
function nextId(): string {
  idCounter += 1;
  return `log-${Date.now()}-${idCounter}`;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export default function AutomationMonitor({ onNewUnit }: AutomationMonitorProps) {
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'seed-1',
      hora: ahora(),
      mensaje:
        'Sistema de automatización listo. Esperando mensajes de WhatsApp…',
      tipo: 'processing',
    },
  ]);
  const [simulando, setSimulando] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const pushLog = useCallback((mensaje: string, tipo: TipoLog) => {
    setLogs((prev) => [
      { id: nextId(), hora: ahora(), mensaje, tipo },
      ...prev,
    ]);
  }, []);

  const handleSimular = useCallback(() => {
    if (simulando) return;
    setSimulando(true);

    // a) Mensaje recibido (t = 0)
    pushLog(
      `📥 Mensaje recibido: '${MENSAJE_WHATSAPP_SIMULADO}'`,
      'received',
    );

    // b) Parseando con IA (t = 300ms)
    timersRef.current.push(
      setTimeout(() => {
        pushLog('🤖 Parseando datos con IA...', 'processing');
      }, 300),
    );

    // c) Unidad registrada (t = 1800ms → 1.5s después del "parseando")
    timersRef.current.push(
      setTimeout(() => {
        pushLog('✅ Unidad registrada automáticamente', 'success');
      }, 1800),
    );

    // d) Actualizar mapa (t = 1900ms)
    timersRef.current.push(
      setTimeout(() => {
        onNewUnit(unidadMonterrey);
        setSimulando(false);
      }, 1900),
    );
  }, [simulando, pushLog, onNewUnit]);

  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* ── Header ───────────────────────────────────────────────── */}
      <div className="border-b border-slate-200 px-4 py-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50">
              <Radio size={16} className="text-brand-700" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Monitor de Automatización
              </h2>
              <p className="text-[11px] text-slate-400">
                Webhook de WhatsApp en tiempo real
              </p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
            </span>
            En vivo
          </span>
        </div>
      </div>

      {/* ── Botón simular ────────────────────────────────────────── */}
      <div className="border-b border-slate-200 bg-gradient-to-br from-green-50 to-brand-50 px-4 py-3">
        <button
          type="button"
          onClick={handleSimular}
          disabled={simulando}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {simulando ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Procesando mensaje…
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Simular Mensaje Entrante (WhatsApp)
            </>
          )}
        </button>
        <p className="mt-1.5 text-center text-[11px] text-slate-500">
          Demo: recibe, parsea con IA y registra la unidad sin formularios.
        </p>
      </div>

      {/* ── Feed de logs ─────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Feed de eventos
        </p>
        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {logs.map((log) => {
              const s = logStyles[log.tipo];
              return (
                <motion.div
                  key={log.id}
                  layout
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className={`rounded-lg border border-slate-200 border-l-4 ${s.accent} bg-white px-3 py-2.5 shadow-sm`}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${s.badge}`}
                    >
                      {s.icon}
                      {s.badgeLabel}
                    </span>
                    <span className="text-[10px] font-medium tabular-nums text-slate-400">
                      {log.hora}
                    </span>
                  </div>
                  <p className="text-[13px] leading-snug text-slate-700">
                    {log.mensaje}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Footer informativo ───────────────────────────────────── */}
      <div className="border-t border-slate-200 px-4 py-3">
        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <Bot size={13} />
          <span>
            IA parser: extrae ciudad, tipo de unidad y proveedor del mensaje.
          </span>
        </div>
      </div>
    </div>
  );
}