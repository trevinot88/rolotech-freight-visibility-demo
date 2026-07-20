'use client';

import { useState } from 'react';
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
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      {renderView()}
    </div>
  );
}