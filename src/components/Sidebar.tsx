'use client';

import {
  Radar,
  Truck,
  MapPinned,
  Bot,
  FileBarChart,
  Settings,
  CircleDot,
} from 'lucide-react';

interface NavItem {
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
  active?: boolean;
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    sublabel: 'Panel principal',
    icon: <Radar size={18} strokeWidth={2} />,
  },
  {
    label: 'Mapa de Disponibilidad',
    sublabel: 'Flota en tiempo real',
    icon: <MapPinned size={18} strokeWidth={2} />,
    active: true,
  },
  {
    label: 'Automatización',
    sublabel: 'Webhook WhatsApp',
    icon: <Bot size={18} strokeWidth={2} />,
  },
  {
    label: 'Reportes',
    sublabel: 'Métricas operativas',
    icon: <FileBarChart size={18} strokeWidth={2} />,
  },
  {
    label: 'Configuración',
    sublabel: 'Integraciones',
    icon: <Settings size={18} strokeWidth={2} />,
  },
];

export default function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-brand-950 text-white">
      {/* ── Branding ───────────────────────────────────────────── */}
      <div className="border-b border-white/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 shadow-lg shadow-brand-600/30">
            <Truck size={20} strokeWidth={2.5} className="text-white" />
          </div>
          <div>
            <h1 className="text-[15px] font-semibold tracking-tight leading-none">
              RoloTech
            </h1>
            <p className="mt-1 text-[11px] font-medium text-brand-300 leading-none">
              Logistics
            </p>
          </div>
        </div>
      </div>

      {/* ── Navegación ─────────────────────────────────────────── */}
      <nav className="flex-1 space-y-1 px-3 py-5">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-brand-400">
          Operación
        </p>
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
              item.active
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-brand-200 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className={item.active ? 'text-white' : 'text-brand-400'}>
              {item.icon}
            </span>
            <div className="flex flex-col">
              <span className="leading-tight">{item.label}</span>
              {item.sublabel && (
                <span
                  className={`text-[11px] leading-tight ${
                    item.active ? 'text-brand-100' : 'text-brand-400'
                  }`}
                >
                  {item.sublabel}
                </span>
              )}
            </div>
          </button>
        ))}
      </nav>

      {/* ── Footer / estado en vivo ────────────────────────────── */}
      <div className="border-t border-white/10 px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          <p className="text-[11px] font-medium text-brand-300">
            Webhook activo · En vivo
          </p>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <CircleDot size={11} className="text-brand-500" />
          <p className="text-[10px] text-brand-400">v0.1.0 · Demo</p>
        </div>
      </div>
    </aside>
  );
}