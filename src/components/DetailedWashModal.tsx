import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, Car, Sparkles, Info } from 'lucide-react';
import { DetailedWashPackage } from '../types';
import { PickupIcon, SuvIcon } from './VehicleIcons';

export const DETAILED_WASH_PACKAGES: DetailedWashPackage[] = [
  {
    id: 'lavacao-4-0',
    name: 'Lavação 4.0',
    subtitle: 'Lavação especial para carros com proteções na lataria (PPF, vitrificação...)',
    badge: 'Proteções · PPF / Vitrificação',
    features: [
      'Aspiração interna completa, limpeza dos tapetes e cofre do estepe.',
      'Lavação externa (lata e por baixo) com shampoo de pH neutro automotivo.',
      'Remoção de piche.',
      'Descontaminação ferrosa das rodas.',
      'Lavação de motor.',
      'Limpeza e condicionamento das caixas de roda.',
      'Limpeza na parte interna (vidros, painel, contorno de portas, porta-malas...).',
      'Condicionamento nos plásticos internos.',
      'Limpeza e hidratação nos bancos de couro (se possuir).',
      'Revitalização dos plásticos externos.',
      'Selagem dos pneus.',
    ],
    highlightFeatures: [
      '+ Aplicação de reconstituidor cerâmico',
      '+ Aplicação de cristalizador nos vidros',
    ],
    prices: {
      carro: 'R$ 190,00',
      suv: 'R$ 220,00',
      caminhonete: 'R$ 260,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
  {
    id: 'tratamento-master',
    name: 'Tratamento Master',
    subtitle: 'Enceramento técnico + cristalização do para-brisa',
    badge: 'Master',
    features: [
      'Aspiração interna completa, limpeza dos tapetes e cofre do estepe.',
      'Lavação externa (lata e por baixo) com shampoo automotivo.',
      'Limpeza detalhada dos emblemas, cantos e frisos.',
      'Limpeza e condicionamento das caixas de roda.',
      'Remoção de piche.',
      'Lavação de motor.',
      'Descontaminação ferrosa das rodas.',
      'Remoção das manchas de chuva ácida dos vidros.',
      'Condicionamento nos plásticos internos.',
      'Limpeza e hidratação nos bancos de couro (se possuir).',
      'Revitalização dos plásticos externos.',
      'Selagem dos pneus.',
      'Cristalização do para-brisas — melhora 90% da visibilidade do motorista em dias de chuva.',
    ],
    highlightFeatures: [
      '+ Aplicação de cera na lataria',
      '+ Aplicação de cristalização nos vidros',
    ],
    prices: {
      carro: 'R$ 240,00',
      suv: 'R$ 265,00',
      caminhonete: 'R$ 295,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
  {
    id: 'tratamento-detalhado',
    name: 'Tratamento Detalhado',
    subtitle: 'Lavação detalhada com enceramento técnico',
    badge: 'Completo',
    features: [
      'Aspiração interna completa, limpeza dos tapetes e cofre do estepe.',
      'Lavação externa (lata e por baixo) com shampoo automotivo.',
      'Limpeza detalhada dos emblemas, cantos e frisos.',
      'Remoção das rodas para limpeza e condicionamento das caixas de roda.',
      'Remoção de piche.',
      'Lavação de motor.',
      'Aplicação de verniz no motor.',
      'Descontaminação ferrosa das rodas.',
      'Remoção das manchas de chuva ácida dos vidros.',
      'Revitalização dos plásticos internos.',
      'Hidratação do couro (se possuir).',
      'Revitalização dos plásticos externos.',
      'Selagem dos pneus.',
      'Enceramento técnico com cera 100% sintética formulada com tecnologia de repelência semelhante à de vitrificadores.',
      'Cristalização do para-brisas — melhora 90% da visibilidade do motorista em dias de chuva.',
    ],
    prices: {
      carro: 'R$ 345,00',
      suv: 'R$ 385,00',
      caminhonete: 'R$ 415,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
];

interface DetailedWashModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (packageLabel: string) => void;
}

export const DetailedWashModal: React.FC<DetailedWashModalProps> = ({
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
      ? DETAILED_WASH_PACKAGES
      : DETAILED_WASH_PACKAGES.filter((pkg) => pkg.id === activePackageId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detailed-wash-modal-title"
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
                Categoria 02 · Padrão Líder
              </span>
              <h3
                id="detailed-wash-modal-title"
                className="text-2xl sm:text-3xl font-black font-display text-white uppercase tracking-tight mt-1"
              >
                Lavação Detalhada — Modelos e Valores
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Opções avançadas de detalhamento, descontaminação e proteção para o seu veículo.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/70 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 shrink-0"
              aria-label="Fechar opções de lavação detalhada"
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
              Todas as Opções
            </button>
            {DETAILED_WASH_PACKAGES.map((pkg) => (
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

                    {pkg.highlightFeatures && pkg.highlightFeatures.length > 0 && (
                      <div className="mt-4 flex flex-col gap-2 items-start">
                        {pkg.highlightFeatures.map((highlight, hIdx) => (
                          <div
                            key={hIdx}
                            className="inline-flex items-center gap-2 px-3.5 py-2 bg-red-950/35 border border-red-800/60 rounded-sm text-xs sm:text-sm font-bold text-white uppercase tracking-wide"
                          >
                            <Sparkles className="w-4 h-4 text-[#DC2626] shrink-0" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    )}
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

                    <div className="flex items-start gap-1.5 text-[11px] text-zinc-400 leading-snug">
                      <Info className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                      <span>{pkg.note}</span>
                    </div>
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
