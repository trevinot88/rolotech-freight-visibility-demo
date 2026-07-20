# RoloTech Logistics · Visibilidad Operativa en Tiempo Real

Demo interactivo (prototipo frontend) de un sistema de **Freight Forwarding** que muestra
visibilidad operativa de flota propia y de terceros, **100% automatizada vía integraciones
de WhatsApp**.

## 🚀 Cómo correr

```bash
npm install
npm run dev      # http://localhost:3000
# o build de producción:
npm run build && npm start
```

## 🧩 Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** (paleta corporativa azul oscuro / slate / verde)
- **Lucide React** (iconografía)
- **react-leaflet** + Leaflet (mapa interactivo)
- **Framer Motion** (transiciones del feed de automatización)

## 🗺️ Regla técnica crítica (SSR)

`react-leaflet` accede a `window` al importarse, lo que rompe la hidratación de Next.js.
Por eso el mapa se importa con `next/dynamic` y `ssr: false`:

```tsx
// src/components/AvailabilityMap.tsx
const AvailabilityMapView = dynamic(() => import('./AvailabilityMapView'), {
  ssr: false,
});
```

## 📁 Estructura

```
src/
├── app/
│   ├── globals.css        # Tailwind + estilos Leaflet
│   ├── layout.tsx         # Root layout (fuente Inter)
│   └── page.tsx           # Dashboard: sidebar + mapa (70%) + monitor (30%)
├── components/
│   ├── Sidebar.tsx                 # Branding + navegación
│   ├── FiltersBar.tsx              # Filtros: ciudad, tipo, flota propia/terceros
│   ├── AvailabilityMap.tsx         # Wrapper dinámico (ssr:false)
│   ├── AvailabilityMapView.tsx     # Mapa Leaflet con pines y popups
│   └── AutomationMonitor.tsx       # Feed webhook WhatsApp + botón simular
└── lib/
    ├── types.ts          # Unidad, LogEntry, Filtros
    └── mockData.ts       # 9 unidades iniciales + mensaje/unidad de Monterrey
```

## ⚙️ Flujo del demo (gancho de venta)

1. El mapa carga con **9 unidades** distribuidas en México.
2. El usuario presiona **"Simular Mensaje Entrante (WhatsApp)"**.
3. El Monitor de Automatización muestra la secuencia:
   - `📥 Mensaje recibido: 'Qué onda, tengo caja de 53 libre en MTY - Transportes Treviño'`
   - `🤖 Parseando datos con IA...` (1.5 s)
   - `✅ Unidad registrada automáticamente`
4. **El mapa se actualiza solo**: aparece un pin verde pulsante en **Monterrey** — sin
   tocar ningún formulario.

## 🎨 Diseño

- Paleta profesional: blancos / grises (`slate`) + primario `brand` (azul oscuro).
- Pines codificados por color: **azul** = flota propia, **ámbar** = tercero,
  **verde pulsante** = unidad nueva vía WhatsApp.
- Notificaciones tipo alertas de sistema modernas con acento verde para éxito.