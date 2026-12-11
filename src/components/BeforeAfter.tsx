import React, { useState, useRef, useCallback } from 'react';
import { MoveHorizontal, ArrowRight, RotateCcw } from 'lucide-react';

import beforeInteriorImg from '../assets/images/before_interior_hygiene_1796925127843.jpg';
import afterInteriorImg from '../assets/images/interior_detailing_craft_1790713386307.jpg';

import beforeTruckImg from '../assets/images/before_truck_wash_1796925129457.jpg';
import afterTruckImg from '../assets/images/truck_detailing_lider_1790713375941.jpg';

interface BeforeAfterCase {
  id: string;
  number: string;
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
    number: '01',
    tabLabel: 'Higienização Interna',
    categoryLabel: 'Cabine & Couro',
    title: 'Remoção de sujeira, poeira e hidratação completa',
    description:
      'Limpeza bactericida de painéis, tela multimídia, console e bancos em couro, devolvendo o toque seco e acabamento acetinado original.',
    serviceName: 'Higienização interna',
    beforeImage: beforeInteriorImg,
    afterImage: afterInteriorImg,
    beforeAlt:
      'Interior automotivo com poeira, manchas nos bancos de couro e marcas na tela antes da higienização',
    afterAlt:
      'Interior automotivo higienizado com bancos de couro hidratados e console limpo após atendimento',
    highlights: [
      'Limpeza profunda com produto bactericida',
      'Hidratação de bancos e acabamentos em couro',
      'Desengorduramento seguro de telas e console',
    ],
  },
  {
    id: 'caminhao',
    number: '02',
    tabLabel: 'Linha Pesada',
    categoryLabel: 'Caminhões & Frotas',
    title: 'Lavação pesada de cabine, grade cromada e chassi',
    description:
      'Estrutura preparada para veículos de carga: remoção de barro de rodovia, limpeza técnica de metais e visibilidade total nos vidros.',
    serviceName: 'Lavação comercial',
    beforeImage: beforeTruckImg,
    afterImage: afterTruckImg,
    beforeAlt:
      'Caminhão com barro de estrada na grade, para-choque e cabine antes da lavação pesada',
    afterAlt:
      'Caminhão limpo com grade cromada e pintura brilhante após lavação na Lava Car Líder',
    highlights: [
      'Rampa e estrutura dimensionada para caminhões',
      'Remoção de lama pesada e resíduos de rodovia',
      'Limpeza cuidadosa de cromados, tanques e vidros',
    ],
  },
];

interface ComparisonBlockProps {
  item: BeforeAfterCase;
  reversed?: boolean;
  onOpenQuoteModal?: (serviceName?: string) => void;
}

const ComparisonBlock: React.FC<ComparisonBlockProps> = ({
  item,
  reversed = false,
  onOpenQuoteModal,
}) => {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
      {/* Interactive Split Image Slider */}
      <div
        className={`lg:col-span-7 flex flex-col gap-3 ${
          reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full aspect-[4/3] overflow-hidden rounded-sm border border-zinc-800 bg-zinc-950 select-none touch-none cursor-ew-resize group shadow-xl"
        >
          {/* AFTER Layer */}
          <img
            src={item.afterImage}
            alt={item.afterAlt}
            draggable={false}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          {/* BEFORE Layer */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{
              clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            }}
          >
            <img
              src={item.beforeImage}
              alt={item.beforeAlt}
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

          {/* Accessible Range Input */}
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(sliderPosition)}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            aria-label={`Comparar antes e depois: ${item.tabLabel}`}
            className="sr-only"
          />
        </div>

        {/* Quick Comparison Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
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

      {/* Context & Details Card */}
      <div
        className={`lg:col-span-5 bg-[#111218] border border-zinc-800 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6 ${
          reversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-zinc-400 font-semibold uppercase tracking-wider">
              <span className="text-[#DC2626]">{item.tabLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.categoryLabel}</span>
            </div>
            <span className="text-xs font-mono font-bold text-zinc-500 tabular-nums">
              {item.number}
            </span>
          </div>

          <h3 className="text-2xl sm:text-[26px] font-black font-display text-white uppercase tracking-tight leading-tight">
            {item.title}
          </h3>

          <p className="text-sm text-zinc-300 leading-relaxed">
            {item.description}
          </p>

          <div className="pt-4 border-t border-zinc-800/80 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              O que é tratado neste processo
            </div>
            <ul className="space-y-2">
              {item.highlights.map((highlight, idx) => (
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

        <div className="pt-4 border-t border-zinc-800/80">
          <button
            type="button"
            onClick={() => onOpenQuoteModal && onOpenQuoteModal(item.serviceName)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] rounded-sm transition-colors shadow-md group whitespace-nowrap"
          >
            <span>Solicitar este serviço</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface BeforeAfterProps {
  onOpenQuoteModal?: (serviceName?: string) => void;
}

export const BeforeAfter: React.FC<BeforeAfterProps> = ({ onOpenQuoteModal }) => {
  return (
    <section
      id="antes-e-depois"
      className="py-20 lg:py-28 bg-[#0D0E12] border-t border-b border-zinc-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#DC2626] font-bold">
            Comparativo Interativo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white uppercase tracking-tight mt-2">
            Antes e Depois
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
            Arraste a barra central sobre cada imagem para comparar o veículo antes do atendimento e o resultado final no Padrão Líder.
          </p>
        </div>

        {/* Stacked Alternating Showcase (Both Visible Simultaneously) */}
        <div className="space-y-12 lg:space-y-16">
          {BEFORE_AFTER_CASES.map((item, index) => (
            <div
              key={item.id}
              className={
                index > 0 ? 'pt-12 lg:pt-16 border-t border-zinc-800/80' : undefined
              }
            >
              <ComparisonBlock
                item={item}
                reversed={index % 2 === 1}
                onOpenQuoteModal={onOpenQuoteModal}
              />
            </div>
          ))}
        </div>

        {/* Visual Illustration Note */}
        <p className="mt-10 text-center text-[11px] text-zinc-400">
          * Imagens ilustrativas demonstrando a comparação visual de antes e depois dos tratamentos executados no Padrão Líder.
        </p>
      </div>
    </section>
  );
};
