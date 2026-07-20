'use client';

import {
  Settings,
  MessageCircle,
  Webhook,
  KeyRound,
  Building2,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

const integraciones = [
  {
    id: 'whatsapp',
    nombre: 'WhatsApp Business API',
    descripcion: 'Recepción de mensajes de transportistas',
    estatus: 'Conectado',
    icon: <MessageCircle size={20} />,
    detalle: 'Número: +52 81 1234 5678',
  },
  {
    id: 'webhook',
    nombre: 'Webhook Endpoint',
    descripcion: 'Endpoint público para recibir payloads',
    estatus: 'Activo',
    icon: <Webhook size={20} />,
    detalle: 'https://api.amg.com/webhooks/whatsapp',
  },
  {
    id: 'pac',
    nombre: 'PAC · Timbrado SAT',
    descripcion: 'Proveedor autorizado de certificación',
    estatus: 'Conectado',
    icon: <KeyRound size={20} />,
    detalle: 'Comercio Digital · Vigente',
  },
  {
    id: 'erp',
    nombre: 'ERP · Sistema Interno',
    descripcion: 'Sincronización de órdenes y facturas',
    estatus: 'Conectado',
    icon: <Building2 size={20} />,
    detalle: 'Sincronización cada 5 min',
  },
];

export default function ConfiguracionView() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      {/* ─── Título ─────────────────────────────────────────────── */}
      <div>
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl">
          <Settings size={22} className="text-brand-700" />
          Configuración
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Integraciones y conexiones del sistema · Demo
        </p>
      </div>

      {/* ─── Integraciones ──────────────────────────────────────── */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-4">
          <h3 className="text-base font-semibold text-slate-900">
            Integraciones Activas
          </h3>
          <p className="text-xs text-slate-400">
            Conexiones que mantienen el flujo de automatización
          </p>
        </div>
        <div className="grid grid-cols-1 gap-px bg-slate-100 sm:grid-cols-2">
          {integraciones.map((int) => (
            <div
              key={int.id}
              className="flex items-start gap-4 bg-white p-5 transition-colors hover:bg-slate-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                {int.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate text-sm font-semibold text-slate-900">
                    {int.nombre}
                  </h4>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-700 ring-1 ring-green-200">
                    <CheckCircle2 size={10} />
                    {int.estatus}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  {int.descripcion}
                </p>
                <p className="mt-1.5 truncate font-mono text-[11px] text-slate-400">
                  {int.detalle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Tarjeta informativa ────────────────────────────────── */}
      <div className="flex items-start gap-4 rounded-2xl border border-brand-200 bg-brand-50/50 p-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
          <ArrowUpRight size={20} />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-brand-900">
            Modo Demostración
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-brand-700">
            Esta es una vista de configuración simulada para fines de demo.
            En producción, aquí se gestionarían las credenciales de WhatsApp
            Business API, los webhooks, las llaves del PAC y la conexión al
            ERP del cliente.
          </p>
        </div>
      </div>
    </div>
  );
}