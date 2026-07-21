'use client';

import { useState } from 'react';
import Image from 'next/image';
import Sidebar from '@/components/Sidebar';
import DashboardView from '@/components/views/DashboardView';
import MapaDisponibilidadView from '@/components/views/MapaDisponibilidadView';
import WhatsAppAutomationView from '@/components/views/WhatsAppAutomationView';
import DocsAutomationView from '@/components/views/DocsAutomationView';
import ConfiguracionView from '@/components/views/ConfiguracionView';
import { unidadesIniciales } from '@/lib/mockData';
import { TabId, Unidad } from '@/lib/types';

export default function Home() {
  const [activeView, setActiveView] = useState<TabId>('mapa');
  const [unidades, setUnidades] = useState<Unidad[]>(unidadesIniciales);
  // IDs de unidades recién agregadas vía WhatsApp (para destacarlas en el mapa)
  const [unidadesNuevasIds, setUnidadesNuevasIds] = useState<string[]>([]);

  // ─── Handler: agregar unidad desde el webhook simulado ─────────────────────
  const handleNewUnit = (unidad: Unidad) => {
    setUnidades((prev) => {
      // Evita duplicados por id
      if (prev.some((u) => u.id === unidad.id)) return prev;
      return [...prev, unidad];
    });
    setUnidadesNuevasIds((prev) => [...prev, unidad.id]);
    // Limpia el "destacado" después de 8s para que deje de parpadear
    setTimeout(() => {
      setUnidadesNuevasIds((prev) => prev.filter((id) => id !== unidad.id));
    }, 8000);
  };

  // ─── Render condicional de la vista activa ─────────────────────────────────
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'mapa':
        return (
          <MapaDisponibilidadView
            unidades={unidades}
            onNewUnit={handleNewUnit}
            unidadesNuevasIds={unidadesNuevasIds}
          />
        );
      case 'automatizacion_whatsapp':
        return <WhatsAppAutomationView />;
      case 'automatizacion_docs':
        return <DocsAutomationView />;
      case 'configuracion':
        return <ConfiguracionView />;
      default:
        return (
          <MapaDisponibilidadView
            unidades={unidades}
            onNewUnit={handleNewUnit}
            unidadesNuevasIds={unidadesNuevasIds}
          />
        );
    }
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-50 md:flex-row">
      {/* Sidebar desktop (hidden on mobile) */}
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      {/* Header móvil */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-brand-950 px-4 py-3 text-white md:hidden">
        <div className="flex items-center gap-2">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg shadow-md">
            <Image
              src="/amg-freight-logo.png"
              alt="AMG Freight Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h1 className="text-sm font-semibold leading-none">AMG</h1>
            <p className="mt-0.5 text-[10px] font-medium text-brand-300 leading-none">
              Logistics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          <span className="text-[10px] font-medium text-brand-300">En vivo</span>
        </div>
      </header>
      {/* Contenido principal scrollable */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        {renderView()}
      </main>
      {/* Bottom nav para móvil */}
      <MobileBottomNav activeView={activeView} onNavigate={setActiveView} />
    </div>
  );
}

// ─── Bottom Navigation para móvil ─────────────────────────────────────────
import {
  Radar,
  MapPinned,
  Bot,
  FileBarChart,
  Settings,
} from 'lucide-react';

function MobileBottomNav({
  activeView,
  onNavigate,
}: {
  activeView: TabId;
  onNavigate: (v: TabId) => void;
}) {
  const items: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Torre', icon: <Radar size={20} /> },
    { id: 'mapa', label: 'Mapa', icon: <MapPinned size={20} /> },
    { id: 'automatizacion_whatsapp', label: 'Auto', icon: <Bot size={20} /> },
    { id: 'automatizacion_docs', label: 'Carta', icon: <FileBarChart size={20} /> },
    { id: 'configuracion', label: 'Config', icon: <Settings size={20} /> },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-slate-200 bg-white/95 px-1 py-1.5 shadow-lg backdrop-blur-sm md:hidden">
      {items.map((item) => {
        const isActive = activeView === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 transition-colors ${
              isActive
                ? 'text-brand-600'
                : 'text-slate-400'
            }`}
          >
            <span className={isActive ? 'text-brand-600' : 'text-slate-400'}>
              {item.icon}
            </span>
            <span
              className={`text-[10px] font-medium leading-none ${
                isActive ? 'text-brand-600' : 'text-slate-400'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
