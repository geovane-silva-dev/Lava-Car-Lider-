import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, Car, Sparkles, Info } from 'lucide-react';
import { CommercialWashPackage } from '../types';
import { PickupIcon, SuvIcon } from './VehicleIcons';

export const COMMERCIAL_WASH_PACKAGES: CommercialWashPackage[] = [
  {
    id: 'lavacao-1-0',
    name: 'Lavação 1.0',
    version: '1.0',
    features: [
      'Lavação externa simples (lata) com shampoo automotivo.',
      'Limpeza dos tapetes.',
      'Secagem externa da lataria.',
      'Secagem e limpeza dos contornos de portas.',
      'Selagem dos pneus.',
    ],
    prices: {
      carro: 'R$ 45,00',
      suv: 'R$ 55,00',
      caminhonete: 'R$ 65,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
  {
    id: 'lavacao-1-2',
    name: 'Lavação 1.2',
    version: '1.2',
    features: [
      'Lavação externa (lata e por baixo) com shampoo automotivo.',
      'Limpeza dos tapetes.',
      'Secagem externa.',
      'Secagem e limpeza dos contornos de portas.',
      'Selagem dos pneus.',
    ],
    prices: {
      carro: 'R$ 75,00',
      suv: 'R$ 85,00',
      caminhonete: 'R$ 95,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
  {
    id: 'lavacao-1-4',
    name: 'Lavação 1.4',
    version: '1.4',
    features: [
      'Aspiração interna e limpeza dos tapetes.',
      'Lavação externa simples (lata) com shampoo automotivo.',
      'Secagem externa.',
      'Limpeza na parte interna (vidros, painel, contorno de portas, porta-malas...).',
      'Condicionamento dos plásticos internos.',
      'Selagem dos pneus.',
    ],
    prices: {
      carro: 'R$ 75,00',
      suv: 'R$ 85,00',
      caminhonete: 'R$ 95,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
  {
    id: 'lavacao-1-6',
    name: 'Lavação 1.6',
    version: '1.6',
    subtitle: 'A preferida em lavações comerciais rápidas!',
    features: [
      'Aspiração interna completa, limpeza dos tapetes e cofre do estepe.',
      'Lavação externa (lata e por baixo) com shampoo automotivo.',
      'Limpeza das caixas de roda.',
      'Secagem externa total.',
      'Limpeza detalhada dos emblemas, cantos e frisos.',
      'Limpeza na parte interna (vidros, painel, contorno de portas, porta-malas...).',
      'Condicionamento nos plásticos internos.',
      'Limpeza simples e hidratação nos bancos de couro (se possuir).',
      'Revitalização dos plásticos externos.',
      'Selagem dos pneus.',
    ],
    prices: {
      carro: 'R$ 95,00',
      suv: 'R$ 115,00',
      caminhonete: 'R$ 130,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
  {
    id: 'lavacao-1-8',
    name: 'Lavação 1.8',
    version: '1.8',
    features: [
      'Aspiração interna completa, limpeza dos tapetes e cofre do estepe.',
      'Lavação externa (lata e por baixo) com shampoo automotivo.',
      'Lavação de motor.',
      'Limpeza das caixas de roda.',
      'Limpeza detalhada dos emblemas, cantos e frisos.',
      'Limpeza na parte interna (vidros, painel, contorno de portas, porta-malas...).',
      'Condicionamento nos plásticos internos.',
      'Limpeza simples e hidratação nos bancos de couro (se possuir).',
      'Revitalização dos plásticos externos.',
      'Selagem dos pneus.',
    ],
    prices: {
      carro: 'R$ 120,00',
      suv: 'R$ 135,00',
      caminhonete: 'R$ 150,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
  {
    id: 'lavacao-2-0',
    name: 'Lavação 2.0',
    version: '2.0',
    features: [
      'Aspiração interna completa, limpeza dos tapetes e cofre do estepe.',
      'Lavação externa (lata e por baixo) com shampoo automotivo.',
      'Limpeza das caixas de roda.',
      'Limpeza na parte interna (vidros, painel, contorno de portas, porta-malas).',
      'Revitalização nos plásticos internos.',
      'Limpeza e hidratação nos bancos de couro (se possuir).',
      'Revitalização dos plásticos externos.',
      'Selagem dos pneus.',
    ],
    highlightFeature: '+ Aplicação de cera premium na lataria',
    prices: {
      carro: 'R$ 160,00',
      suv: 'R$ 175,00',
      caminhonete: 'R$ 200,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
  {
    id: 'lavacao-3-0',
    name: 'Lavação 3.0',
    version: '3.0',
    features: [
      'Aspiração interna completa, limpeza dos tapetes e cofre do estepe.',
      'Lavação externa (lata e por baixo) com shampoo automotivo.',
      'Lavação de motor.',
      'Limpeza das caixas de roda.',
      'Limpeza na parte interna (vidros, painel, contorno de portas, porta-malas).',
      'Revitalização nos plásticos internos.',
      'Limpeza e hidratação nos bancos de couro (se possuir).',
      'Revitalização dos plásticos externos.',
      'Selagem dos pneus.',
    ],
    highlightFeature: '+ Aplicação de cera premium na lataria',
    prices: {
      carro: 'R$ 175,00',
      suv: 'R$ 195,00',
      caminhonete: 'R$ 230,00',
    },
    note: 'Os valores poderão ser ajustados conforme o nível de sujeira do veículo.',
  },
];

interface CommercialWashModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (packageLabel: string) => void;
}

export const CommercialWashModal: React.FC<CommercialWashModalProps> = ({
  isOpen,
  onClose,
  onRequestQuote,
}) => {
  const [activeVersion, setActiveVersion] = useState<string>('todas');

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
    activeVersion === 'todas'
      ? COMMERCIAL_WASH_PACKAGES
      : COMMERCIAL_WASH_PACKAGES.filter((pkg) => pkg.version === activeVersion);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="commercial-wash-modal-title"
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
                Categoria 01 · Padrão Líder
              </span>
              <h3
                id="commercial-wash-modal-title"
                className="text-2xl sm:text-3xl font-black font-display text-white uppercase tracking-tight mt-1"
              >
                Lavação Comercial — Modelos e Valores
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Escolha o nível de cuidado ideal para o seu veículo e solicite seu orçamento diretamente.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/70 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 shrink-0"
              aria-label="Fechar opções de lavação comercial"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveVersion('todas')}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap ${
                activeVersion === 'todas'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              Todas (1.0 a 3.0)
            </button>
            {COMMERCIAL_WASH_PACKAGES.map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setActiveVersion(pkg.version)}
                className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap ${
                  activeVersion === pkg.version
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
                {/* Left: Title & Description Checklist */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h4 className="text-xl sm:text-2xl font-black font-display text-white uppercase tracking-tight">
                        {pkg.name}
                      </h4>
                      <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-zinc-900 border border-zinc-700 text-zinc-300 rounded-sm">
                        Versão {pkg.version}
                      </span>
                    </div>
                    {pkg.subtitle && (
                      <p className="text-xs sm:text-sm font-semibold text-[#DC2626] uppercase tracking-wide mt-1">
                        {pkg.subtitle}
                      </p>
                    )}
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

                    {pkg.highlightFeature && (
                      <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 bg-red-950/35 border border-red-800/60 rounded-sm text-xs sm:text-sm font-bold text-white uppercase tracking-wide">
                        <Sparkles className="w-4 h-4 text-[#DC2626] shrink-0" />
                        <span>{pkg.highlightFeature}</span>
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
