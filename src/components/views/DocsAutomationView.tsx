'use client';

import { useState } from 'react';
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  FileCheck2,
  Stamp,
  Loader2,
  ChevronRight,
} from 'lucide-react';

// Documentos generados recientemente
const documentosGenerados = [
  {
    folio: 'CP-2026-0841',
    proveedor: 'Transportes Treviño',
    tipo: 'Carta Porte + Factura',
    fecha: '20/07/2026',
    estatus: 'Timbrado',
  },
  {
    folio: 'CP-2026-0840',
    proveedor: 'AMG Flota Propia',
    tipo: 'Carta Porte + Factura',
    fecha: '20/07/2026',
    estatus: 'Timbrado',
  },
  {
    folio: 'CP-2026-0839',
    proveedor: 'Logística del Norte',
    tipo: 'Carta Porte',
    fecha: '20/07/2026',
    estatus: 'Timbrado',
  },
  {
    folio: 'CP-2026-0838',
    proveedor: 'Express Guerrero',
    tipo: 'Carta Porte + Factura',
    fecha: '19/07/2026',
    estatus: 'Timbrado',
  },
  {
    folio: 'CP-2026-0837',
    proveedor: 'Transportes Treviño',
    tipo: 'Carta Porte',
    fecha: '19/07/2026',
    estatus: 'Timbrado',
  },
];

export default function DocsAutomationView() {
  const [pipelineActivo, setPipelineActivo] = useState(false);

  const iniciarProcesamiento = () => {
    setPipelineActivo(true);
    // Reset después de 4s para permitir repetir el demo
    setTimeout(() => setPipelineActivo(false), 5000);
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      {/* ─── Título ─────────────────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Carta Porte y Timbrado
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Generación de Carta Porte con complemento y timbrado automático vía PAC SAT
        </p>
      </div>

      {/* ─── Dropzone + Pipeline ────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Dropzone simulada */}
        <div className="lg:col-span-2">
          <div
            onClick={iniciarProcesamiento}
            className="flex h-full min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 text-center transition-colors hover:border-brand-400 hover:bg-brand-50/40"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 ring-1 ring-brand-200">
              <UploadCloud size={30} className="text-brand-600" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-800">
              Arrastra tu archivo aquí
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Formatos soportados: PDF, XML
            </p>
            <button
              type="button"
              className="mt-4 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
            >
              Seleccionar archivo
            </button>
            <p className="mt-3 text-[11px] text-slate-400">
              Click para simular carga de archivo
            </p>
          </div>
        </div>

        {/* Pipeline de estatus visual */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <FileCheck2 size={18} className="text-brand-600" />
            <h3 className="text-base font-semibold text-slate-900">
              Pipeline de Procesamiento
            </h3>
          </div>
          <div className="space-y-4">
            {/* Paso 1 */}
            <PipelineStep
              num="1"
              titulo="Lectura de Archivo"
              desc="Extracción de datos del PDF/XML con OCR"
              icon={<FileText size={18} />}
              activo={pipelineActivo}
              completado={pipelineActivo}
              delay={0}
            />
            {/* Paso 2 */}
            <PipelineStep
              num="2"
              titulo="Generación de Carta Porte con Complemento"
              desc="Estructuración del CFDI 4.0 + complemento carta porte"
              icon={<FileCheck2 size={18} />}
              activo={pipelineActivo}
              completado={pipelineActivo}
              delay={1200}
            />
            {/* Paso 3 */}
            <PipelineStep
              num="3"
              titulo="Timbrado de Factura Exitoso"
              desc="Envío al PAC y recepción del sello digital del SAT"
              icon={<Stamp size={18} />}
              activo={pipelineActivo}
              completado={pipelineActivo}
              delay={2500}
            />
          </div>
          {pipelineActivo && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2.5 ring-1 ring-green-200">
              <Loader2 size={16} className="animate-spin text-green-600" />
              <p className="text-xs font-medium text-green-700">
                Procesando documento… no se requiere intervención manual
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ─── Tabla de documentos generados ──────────────────────── */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <Stamp size={18} className="text-brand-600" />
            <h3 className="text-base font-semibold text-slate-900">
              Últimos Documentos Generados
            </h3>
          </div>
          <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700 ring-1 ring-green-200">
            {documentosGenerados.length} timbrados
          </span>
        </div>
        {/* Tabla responsiva */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-3">Folio</th>
                <th className="px-6 py-3">Proveedor</th>
                <th className="px-6 py-3">Tipo</th>
                <th className="px-6 py-3">Fecha</th>
                <th className="px-6 py-3">Estatus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documentosGenerados.map((doc) => (
                <tr key={doc.folio} className="transition-colors hover:bg-slate-50">
                  <td className="px-6 py-3.5 font-mono text-xs font-semibold text-brand-700">
                    {doc.folio}
                  </td>
                  <td className="px-6 py-3.5 font-medium text-slate-800">
                    {doc.proveedor}
                  </td>
                  <td className="px-6 py-3.5 text-slate-600">{doc.tipo}</td>
                  <td className="px-6 py-3.5 text-slate-500">{doc.fecha}</td>
                  <td className="px-6 py-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700 ring-1 ring-green-200">
                      <CheckCircle2 size={12} />
                      {doc.estatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Subcomponente: PipelineStep ─────────────────────────────────────────────
function PipelineStep({
  num,
  titulo,
  desc,
  icon,
  activo,
  completado,
  delay,
}: {
  num: string;
  titulo: string;
  desc: string;
  icon: React.ReactNode;
  activo: boolean;
  completado: boolean;
  delay: number;
}) {
  const [mostrar, setMostrar] = useState(false);

  // Simula el avance del pipeline con un delay
  useState(() => {
    if (activo) {
      const t = setTimeout(() => setMostrar(true), delay);
      return () => clearTimeout(t);
    } else {
      setMostrar(false);
    }
  });

  const isDone = activo && mostrar;

  return (
    <div className="flex items-start gap-4">
      <div className="relative flex flex-col items-center">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${
            isDone
              ? 'border-green-500 bg-green-500 text-white'
              : 'border-slate-200 bg-slate-50 text-slate-400'
          }`}
        >
          {isDone ? <CheckCircle2 size={20} /> : icon}
        </div>
      </div>
      <div className="flex flex-1 items-center justify-between pb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400">PASO {num}</span>
            {isDone && (
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">
                COMPLETADO
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm font-semibold text-slate-800">{titulo}</p>
          <p className="text-xs text-slate-500">{desc}</p>
        </div>
        <ChevronRight size={16} className="shrink-0 text-slate-300" />
      </div>
    </div>
  );
}