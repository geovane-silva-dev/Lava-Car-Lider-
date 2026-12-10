import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, Car, Info } from 'lucide-react';
import { DetailedWashPackage } from '../types';
import { PickupIcon, SuvIcon } from './VehicleIcons';

export const POLISHING_PACKAGES: DetailedWashPackage[] = [
  {
    id: 'tratamento-bronze',
    name: 'Tratamento Bronze',
    subtitle: 'Polimento Comercial',
    badge: '1 Etapa · Carnaúba Tipo 1',
    features: [
      'Lavação externa detalhada com shampoo automotivo.',
      'Limpeza detalhada dos emblemas.',
      'Limpeza e condicionamento das caixas de roda.',
      'Remoção de piche.',
      'Descontaminação ferrosa das rodas.',
      'Selagem dos pneus.',
      'Aspiração interna e limpeza dos tapetes.',
      'Polimento comercial, realizado somente em uma etapa, apenas para dar uma renovada no brilho e remover alguns riscos superficiais.',
      'Aplicação de cera em pasta de carnaúba pura Tipo 1 — protege a pintura por até 3 meses.',
    ],
    prices: {
      carro: 'R$ 550,00',
      suv: 'R$ 630,00',
      caminhonete: 'R$ 750,00',
    },
  },
  {
    id: 'tratamento-titanium',
    name: 'Tratamento Titanium',
    subtitle: 'Polimento Técnico',
    badge: 'Técnico · Repelência',
    features: [
      'Lavação externa detalhada com shampoo automotivo.',
      'Limpeza detalhada dos emblemas, cantos e frisos.',
      'Limpeza e condicionamento das caixas de roda.',
      'Remoção de piche.',
      'Descontaminação da pintura com utilização da claybar.',
      'Descontaminação ferrosa das rodas.',
      'Selagem dos pneus.',
      'Aspiração interna completa e limpeza dos tapetes.',
      'Limpeza superficial dos plásticos internos com produto bactericida (portas, painel e colunas).',
      'Condicionamento dos plásticos internos e externos.',
      'Limpeza simples e hidratação nos bancos de couro (se possuir).',
      'Polimento técnico ou cristalização de pintura — elimina o máximo possível das imperfeições (microriscos e manchas).',
      'Enceramento técnico com cera 100% sintética formulada com tecnologia de repelência semelhante à de vitrificadores.',
      'Cristalização do para-brisas — melhora 90% da visibilidade do motorista em dias de chuva.',
    ],
    prices: {
      carro: 'R$ 1.590,00',
      suv: 'R$ 1.790,00',
      caminhonete: 'R$ 1.990,00',
    },
  },
  {
    id: 'tratamento-ouro',
    name: 'Tratamento Ouro',
    subtitle: 'Polimento Técnico + Vitrificação',
    badge: 'Vitrificação 03 Anos',
    features: [
      'Lavação externa detalhada com shampoo automotivo.',
      'Limpeza detalhada dos emblemas, cantos e frisos.',
      'Limpeza e condicionamento das caixas de roda.',
      'Remoção de piche.',
      'Descontaminação da pintura com utilização da claybar.',
      'Descontaminação ferrosa das rodas.',
      'Selagem dos pneus.',
      'Aspiração interna completa e limpeza dos tapetes.',
      'Limpeza superficial dos plásticos internos com produto bactericida (portas, painel e colunas).',
      'Condicionamento dos plásticos internos e externos.',
      'Limpeza simples e hidratação nos bancos de couro (se possuir).',
      'Polimento técnico ou cristalização de pintura — elimina o máximo possível das imperfeições (microriscos e manchas).',
      'Aplicação de vitrificação na lataria do veículo com duração protetiva de 03 anos (Glass Coating + Fast Coating).',
      'Cristalização nos vidros externos — melhora 90% da visibilidade do motorista em dias de chuva.',
    ],
    prices: {
      carro: 'R$ 2.190,00',
      suv: 'R$ 2.990,00',
      caminhonete: 'R$ 3.190,00',
    },
  },
  {
    id: 'headlight-crystal',
    name: 'Headlight Crystal',
    subtitle: 'Polimento em Faróis Automotivos',
    badge: 'Faróis',
    features: [
      'Lavação externa com shampoo automotivo.',
      'O polimento de faróis é um processo que remove o amarelado e o desgaste da lente do farol.',
      'Ele começa com a limpeza da peça, seguida do lixamento com lixas finas para nivelar a superfície.',
      'Depois, é aplicado um polidor específico com uma politriz.',
      'Em alguns casos, aplica-se também uma proteção UV para manter o resultado por mais tempo.',
    ],
    prices: {
      carro: 'R$ 160,00',
      suv: 'R$ 170,00',
      caminhonete: 'R$ 180,00',
    },
  },
  {
    id: 'acid-crystal',
    name: 'Acid Crystal',
    subtitle: 'Remoção de Chuva Ácida dos Vidros',
    badge: 'Vidros',
    features: [
      'Aspiração interna e limpeza dos tapetes.',
      'Limpeza na parte interna (vidros, painel, contorno de portas, porta-malas).',
      'Lavação externa simples (lata) com shampoo automotivo.',
      'Remoção de chuva ácida dos vidros utilizando um restaurador de vidros específico.',
      'Secagem externa total do veículo.',
      'Aplicação de cristalizador de vidros para ter repelência e aumentar a visibilidade em até 90%.',
      'Condicionamento nos plásticos internos.',
      'Selagem dos pneus.',
    ],
    prices: {
      carro: 'R$ 160,00',
      suv: 'R$ 175,00',
      caminhonete: 'R$ 210,00',
    },
  },
];

interface PolishingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (packageLabel: string) => void;
}

export const PolishingModal: React.FC<PolishingModalProps> = ({
  isOpen,
  onClose,
  onRequestQuote,
}) => {
  const [activePackageId, setActivePackageId] = useState<string>('todas');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const visiblePackages =
    activePackageId === 'todas'
      ? POLISHING_PACKAGES
      : POLISHING_PACKAGES.filter((pkg) => pkg.id === activePackageId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="polishing-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#0B0C10] border border-zinc-800 rounded-sm shadow-2xl flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="p-5 sm:p-7 border-b border-zinc-800/90 flex flex-col gap-4 bg-[#0F1015] rounded-t-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#DC2626] font-bold">
                Categoria 04 · Padrão Líder
              </span>
              <h3
                id="polishing-modal-title"
                className="text-2xl sm:text-3xl font-black font-display text-white uppercase tracking-tight mt-1"
              >
                Polimentos — Modelos e Valores
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Polimento comercial, polimento técnico, vitrificação de pintura, polimento de faróis e remoção de chuva ácida.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/70 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 shrink-0"
              aria-label="Fechar opções de polimentos"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActivePackageId('todas')}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap ${
                activePackageId === 'todas'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              Todas (5 Opções)
            </button>
            {POLISHING_PACKAGES.map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setActivePackageId(pkg.id)}
                className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap ${
                  activePackageId === pkg.id
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {pkg.name}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Packages List */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          {visiblePackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-[#111218] border border-zinc-800 hover:border-zinc-700 rounded-sm p-5 sm:p-6 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Title, Subtitle & Description Checklist */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="text-xl sm:text-2xl font-black font-display text-white uppercase tracking-tight">
                        {pkg.name}
                      </h4>
                      <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-zinc-900 border border-zinc-700 text-zinc-300 rounded-sm">
                        {pkg.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-300 font-medium mt-1.5">
                      {pkg.subtitle}
                    </p>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#DC2626] mb-2.5">
                      Descrição do Serviço
                    </div>
                    <ul className="space-y-2">
                      {pkg.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right: Starting Prices & Request Quote CTA */}
                <div className="lg:col-span-5 bg-[#090A0C] border border-zinc-800/90 rounded-sm p-4 sm:p-5 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold mb-3">
                      Valores a partir de
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between py-2 px-3 bg-[#111218] border border-zinc-800/80 rounded-sm">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300">
                          <Car className="w-4 h-4 text-zinc-400" />
                          Carro
                        </span>
                        <span className="text-base sm:text-lg font-black font-display text-white">
                          {pkg.prices.carro}
                        </span>
                      </div>

                      <div className="flex items-center justify-between py-2 px-3 bg-[#111218] border border-zinc-800/80 rounded-sm">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300">
                          <SuvIcon className="w-4 h-4 text-zinc-400" />
                          SUV
                        </span>
                        <span className="text-base sm:text-lg font-black font-display text-white">
                          {pkg.prices.suv}
                        </span>
                      </div>

                      <div className="flex items-center justify-between py-2 px-3 bg-[#111218] border border-zinc-800/80 rounded-sm">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300">
                          <PickupIcon className="w-4 h-4 text-[#DC2626]" />
                          Caminhonete
                        </span>
                        <span className="text-base sm:text-lg font-black font-display text-white">
                          {pkg.prices.caminhonete}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-1 space-y-3">
                    <button
                      type="button"
                      onClick={() => onRequestQuote(pkg.name)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] rounded-sm transition-colors shadow-md group"
                    >
                      <span>Solicitar Orçamento</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>

                    {pkg.note && (
                      <div className="flex items-start gap-1.5 text-[11px] text-zinc-400 leading-snug">
                        <Info className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                        <span>{pkg.note}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
