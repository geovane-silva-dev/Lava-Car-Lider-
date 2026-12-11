import React, { useState, useRef, useCallback } from 'react';
import { MoveHorizontal, ArrowRight, RotateCcw } from 'lucide-react';

import beforeInteriorImg from '../assets/images/before_interior_hygiene_1796925127843.jpg';
import afterInteriorImg from '../assets/images/interior_detailing_craft_1790713386307.jpg';

import beforeTruckImg from '../assets/images/before_truck_wash_1796925129457.jpg';
import afterTruckImg from '../assets/images/truck_detailing_lider_1790713375941.jpg';

interface BeforeAfterCase {
  id: string;
  tabLabel: string;
  categoryLabel: string;
  title: string;
  description: string;
  serviceName: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  highlights: string[];
}

const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'interior',
    tabLabel: 'Higienização Interna',
    categoryLabel: 'Cabine & Couro',
    title: 'Remoção de sujeira, poeira e hidratação completa',
    description:
      'Limpeza bactericida de painéis, tela multimídia, console e bancos em couro, devolvendo o toque seco e acabamento acetinado original.',
    serviceName: 'Higienização interna',
    beforeImage: beforeInteriorImg,
    afterImage: afterInteriorImg,
    beforeAlt: 'Interior automotivo com poeira, manchas nos bancos de couro e marcas na tela antes da higienização',
    afterAlt: 'Interior automotivo higienizado com bancos de couro hidratados e console limpo após atendimento',
    highlights: [
      'Limpeza profunda com produto bactericida',
      'Hidratação de bancos e acabamentos em couro',
      'Desengorduramento seguro de telas e console',
    ],
  },
  {
    id: 'caminhao',
    tabLabel: 'Linha Pesada',
    categoryLabel: 'Caminhões & Frotas',
    title: 'Lavação pesada de cabine, grade cromada e chassi',
    description:
      'Estrutura preparada para veículos de carga: remoção de barro de rodovia, limpeza técnica de metais e visibilidade total nos vidros.',
    serviceName: 'Lavação comercial',
    beforeImage: beforeTruckImg,
    afterImage: afterTruckImg,
    beforeAlt: 'Caminhão com barro de estrada na grade, para-choque e cabine antes da lavação pesada',
    afterAlt: 'Caminhão limpo com grade cromada e pintura brilhante após lavação na Lava Car Líder',
    highlights: [
      'Rampa e estrutura dimensionada para caminhões',
      'Remoção de lama pesada e resíduos de rodovia',
      'Limpeza cuidadosa de cromados, tanques e vidros',
    ],
  },
];

interface BeforeAfterProps {
  onOpenQuoteModal?: (serviceName?: string) => void;
}

export const BeforeAfter: React.FC<BeforeAfterProps> = ({ onOpenQuoteModal }) => {
  const [activeCaseId, setActiveCaseId] = useState<string>(BEFORE_AFTER_CASES[0].id);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase =
    BEFORE_AFTER_CASES.find((item) => item.id === activeCaseId) || BEFORE_AFTER_CASES[0];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, rawPercent));
    setSliderPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  const handleSelectCase = (id: string) => {
    setActiveCaseId(id);
    setSliderPosition(50);
  };

  return (
    <section
      id="antes-e-depois"
      className="py-20 lg:py-28 bg-[#0D0E12] border-t border-b border-zinc-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#DC2626] font-bold">
              Comparativo Interativo
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white uppercase tracking-tight mt-2">
              Antes e Depois
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Arraste a barra central sobre a imagem para comparar o veículo antes do atendimento e o resultado final no Padrão Líder.
            </p>
          </div>

          {/* Case Selector Tabs */}
          <div
            role="tablist"
            aria-label="Exemplos de Antes e Depois"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#090A0C] border border-zinc-800 rounded-sm self-start lg:self-auto"
          >
            {BEFORE_AFTER_CASES.map((item) => {
              const isActive = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCase(item.id)}
                  className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#DC2626] text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Comparison Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Split Image Slider */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full aspect-[4/3] overflow-hidden rounded-sm border border-zinc-800 bg-zinc-950 select-none touch-none cursor-ew-resize group"
            >
              {/* AFTER Layer (Full width base) */}
              <img
                src={activeCase.afterImage}
                alt={activeCase.afterAlt}
                draggable={false}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />

              {/* BEFORE Layer (Clipped from right based on sliderPosition) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                }}
              >
                <img
                  src={activeCase.beforeImage}
                  alt={activeCase.beforeAlt}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>

              {/* Corner Labels */}
              <div
                className={`absolute top-4 left-4 z-10 px-3 py-1 bg-black/80 border border-zinc-700/80 text-[11px] font-bold uppercase tracking-widest text-zinc-200 rounded-sm pointer-events-none transition-opacity duration-150 ${
                  sliderPosition < 14 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                Antes
              </div>
              <div
                className={`absolute top-4 right-4 z-10 px-3 py-1 bg-[#DC2626]/95 border border-red-500/60 text-[11px] font-bold uppercase tracking-widest text-white rounded-sm pointer-events-none transition-opacity duration-150 ${
                  sliderPosition > 86 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                Depois
              </div>

              {/* Divider Line & Draggable Handle */}
              <div
                className="absolute inset-y-0 z-20 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.9)] pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#DC2626] border-2 border-white text-white shadow-xl flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              {/* Accessible Range Input Overlay for keyboard navigation */}
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(sliderPosition)}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                aria-label={`Comparar antes e depois: ${activeCase.tabLabel}`}
                className="sr-only"
              />
            </div>

            {/* Quick Comparison Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSliderPosition(100)}
                  className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm border transition-colors whitespace-nowrap ${
                    sliderPosition >= 95
                      ? 'bg-zinc-800 border-zinc-600 text-white'
                      : 'bg-[#090A0C] border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  Só Antes
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPosition(50)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm border bg-[#090A0C] border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Dividir 50 / 50</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPosition(0)}
                  className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm border transition-colors whitespace-nowrap ${
                    sliderPosition <= 5
                      ? 'bg-[#DC2626] border-[#DC2626] text-white'
                      : 'bg-[#090A0C] border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  Só Depois
                </button>
              </div>

              <span className="text-xs font-mono tabular-nums text-zinc-400">
                Antes {Math.round(sliderPosition)}% · Depois {100 - Math.round(sliderPosition)}%
              </span>
            </div>
          </div>

          {/* Right: Context & Details Card */}
          <div className="lg:col-span-4 bg-[#111218] border border-zinc-800 rounded-sm p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                <span className="text-[#DC2626]">{activeCase.tabLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCase.categoryLabel}</span>
              </div>

              <h3 className="text-2xl font-black font-display text-white uppercase tracking-tight leading-tight">
                {activeCase.title}
              </h3>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {activeCase.description}
              </p>

              <div className="pt-3 border-t border-zinc-800/80 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  O que é tratado neste processo
                </div>
                <ul className="space-y-2">
                  {activeCase.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                    >
                      <span className="text-[#DC2626] font-bold mt-0.5">—</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-zinc-800/80">
              <button
                type="button"
                onClick={() =>
                  onOpenQuoteModal && onOpenQuoteModal(activeCase.serviceName)
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] rounded-sm transition-colors shadow-md group whitespace-nowrap"
              >
                <span>Solicitar este serviço</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Imagens ilustrativas demonstrando a comparação visual de antes e depois dos tratamentos executados no Padrão Líder.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
