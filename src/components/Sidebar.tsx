'use client';

import {
  Radar,
  MapPinned,
  Bot,
  FileBarChart,
  Settings,
  CircleDot,
} from 'lucide-react';
import Image from 'next/image';
import { TabId } from '@/lib/types';

interface NavItem {
  id: TabId;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Torre de Control',
    sublabel: 'Métricas estratégicas',
    icon: <Radar size={18} strokeWidth={2} />,
  },
  {
    id: 'mapa',
    label: 'Mapa de Disponibilidad',
    sublabel: 'Flota en tiempo real',
    icon: <MapPinned size={18} strokeWidth={2} />,
  },
  {
    id: 'automatizacion_whatsapp',
    label: 'Automatización',
    sublabel: 'Webhook WhatsApp',
    icon: <Bot size={18} strokeWidth={2} />,
  },
  {
    id: 'automatizacion_docs',
    label: 'Carta Porte y Timbrado',
    sublabel: 'Generación y PAC SAT',
    icon: <FileBarChart size={18} strokeWidth={2} />,
  },
  {
    id: 'configuracion',
    label: 'Configuración',
    sublabel: 'Integraciones',
    icon: <Settings size={18} strokeWidth={2} />,
  },
];

interface SidebarProps {
  activeView: TabId;
  onNavigate: (view: TabId) => void;
}

export default function Sidebar({ activeView, onNavigate }: SidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-brand-950 text-white md:flex">
      {/* ── Branding ───────────────────────────────────────────── */}
      <div className="border-b border-white/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl shadow-lg shadow-brand-600/20">
            <Image
              src="/amg-freight-logo.png"
              alt="AMG Freight Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h1 className="text-[15px] font-semibold tracking-tight leading-none">
              AMG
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
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-brand-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={isActive ? 'text-white' : 'text-brand-400'}>
                {item.icon}
              </span>
              <div className="flex flex-col">
                <span className="leading-tight">{item.label}</span>
                {item.sublabel && (
                  <span
                    className={`text-[11px] leading-tight ${
                      isActive ? 'text-brand-100' : 'text-brand-400'
                    }`}
                  >
                    {item.sublabel}
                  </span>
                )}
              </div>
            </button>
          );
        })}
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
          <p className="text-[10px] text-brand-400">v0.2.0 · Demo</p>
        </div>
      </div>
    </aside>
  );
}