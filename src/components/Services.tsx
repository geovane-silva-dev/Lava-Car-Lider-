import React from 'react';
import {
  Sparkles,
  Truck,
  Droplets,
  Disc,
  Wind,
  Bike,
  PlusCircle,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { ServiceItem } from '../types';
import { buildWhatsAppUrl } from '../config/company';

/**
 * =========================================================================
 * CATEGORIAS OFICIAIS DE SERVIÇOS - LAVA CAR LÍDER
 * =========================================================================
 * 1. Lavagem comercial
 * 2. Lavagem detalhada
 * 3. Higienização interna
 * 4. Polimentos
 * 5. Lavagem de motos
 * 6. Serviços adicionais
 * =========================================================================
 */
export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'lavagem-comercial',
    number: '01',
    title: 'Lavagem comercial',
    shortDescription:
      'Atendimento ágil e padronizado para veículos de passeio, utilitários, frotas e caminhões no dia a dia.',
    category: 'comercial',
    iconName: 'truck',
  },
  {
    id: 'lavagem-detalhada',
    number: '02',
    title: 'Lavagem detalhada',
    shortDescription:
      'Limpeza técnica minuciosa de carroceria, cantos, emblemas, caixas de roda e acabamentos externos.',
    category: 'detalhada',
    iconName: 'droplets',
  },
  {
    id: 'higienizacao-interna',
    number: '03',
    title: 'Higienização interna',
    shortDescription:
      'Limpeza e cuidado completo do interior do veículo: bancos, carpetes, painéis e superfícies internas.',
    category: 'higienizacao',
    iconName: 'wind',
  },
  {
    id: 'polimentos',
    number: '04',
    title: 'Polimentos',
    shortDescription:
      'Restauração de brilho, remoção de marcas superficiais e tratamento técnico da pintura automotiva.',
    category: 'polimentos',
    iconName: 'disc',
  },
  {
    id: 'lavagem-de-motos',
    number: '05',
    title: 'Lavagem de motos',
    shortDescription:
      'Cuidado específico para motocicletas, respeitando componentes mecânicos, cromados e carenagens.',
    category: 'motos',
    iconName: 'bike',
  },
  {
    id: 'servicos-adicionais',
    number: '06',
    title: 'Serviços adicionais',
    shortDescription:
      'Serviços individuais, cuidados internos e proteção externa sob medida para complementar o cuidado com seu veículo.',
    category: 'adicionais',
    iconName: 'plus',
  },
];

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
  onOpenCommercialWash?: () => void;
  onOpenDetailedWash?: () => void;
  onOpenInteriorHygiene?: () => void;
  onOpenPolishing?: () => void;
  onOpenMotoWash?: () => void;
  onOpenAdditionalServices?: () => void;
}

export const Services: React.FC<ServicesProps> = ({
  onSelectService,
  onOpenCommercialWash,
  onOpenDetailedWash,
  onOpenInteriorHygiene,
  onOpenPolishing,
  onOpenMotoWash,
  onOpenAdditionalServices,
}) => {
  const renderIcon = (iconName: ServiceItem['iconName']) => {
    const props = { className: 'w-6 h-6 text-[#DC2626]' };
    switch (iconName) {
      case 'truck':
        return <Truck {...props} />;
      case 'droplets':
        return <Droplets {...props} />;
      case 'wind':
        return <Wind {...props} />;
      case 'disc':
        return <Disc {...props} />;
      case 'bike':
        return <Bike {...props} />;
      case 'plus':
        return <PlusCircle {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <section id="servicos" className="py-20 lg:py-28 bg-[#090A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#DC2626] font-bold">
              Cuidados Especializados
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white uppercase tracking-tight mt-2">
              Serviços
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Categorias estruturadas para atender linha leve, linha pesada e motocicletas dentro do Padrão Líder.
            </p>
          </div>

          <div className="text-xs uppercase tracking-widest text-zinc-400 font-semibold font-mono">
            6 Categorias de Atendimento
          </div>
        </div>

        {/* Services Grid (3x2 balanced grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_CATALOG.map((service) => {
            const isCommercial = service.id === 'lavagem-comercial';
            const isDetailed = service.id === 'lavagem-detalhada';
            const isInterior = service.id === 'higienizacao-interna';
            const isPolishing = service.id === 'polimentos';
            const isMoto = service.id === 'lavagem-de-motos';
            const isAdditional = service.id === 'servicos-adicionais';
            const hasPackageModal =
              isCommercial ||
              isDetailed ||
              isInterior ||
              isPolishing ||
              isMoto ||
              isAdditional;

            const handleCardAction = () => {
              if (isCommercial && onOpenCommercialWash) {
                onOpenCommercialWash();
              } else if (isDetailed && onOpenDetailedWash) {
                onOpenDetailedWash();
              } else if (isInterior && onOpenInteriorHygiene) {
                onOpenInteriorHygiene();
              } else if (isPolishing && onOpenPolishing) {
                onOpenPolishing();
              } else if (isMoto && onOpenMotoWash) {
                onOpenMotoWash();
              } else if (isAdditional && onOpenAdditionalServices) {
                onOpenAdditionalServices();
              } else if (onSelectService) {
                onSelectService(service.title);
              } else {
                window.open(
                  buildWhatsAppUrl(
                    `Olá! Gostaria de um orçamento para: ${service.title}`
                  ),
                  '_blank'
                );
              }
            };

            return (
              <div
                key={service.id}
                onClick={hasPackageModal ? handleCardAction : undefined}
                role={hasPackageModal ? 'button' : undefined}
                tabIndex={hasPackageModal ? 0 : undefined}
                onKeyDown={
                  hasPackageModal
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleCardAction();
                        }
                      }
                    : undefined
                }
                className={`group relative p-7 bg-[#0F1015] border rounded-sm transition-all duration-200 flex flex-col justify-between hover:bg-[#12131A] ${
                  hasPackageModal
                    ? 'border-red-900/60 hover:border-[#DC2626] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600'
                    : 'border-zinc-800/90 hover:border-zinc-700'
                }`}
              >
                <div>
                  {/* Header of Card */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 flex items-center justify-center bg-zinc-900 border border-zinc-800 rounded-sm group-hover:border-zinc-700 transition-colors">
                      {renderIcon(service.iconName)}
                    </div>
                    <div className="flex items-center gap-2">
                      {isCommercial && (
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-950/50 border border-red-800/60 text-red-300 rounded-sm">
                          1.0 a 3.0 · Valores
                        </span>
                      )}
                      {isDetailed && (
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-950/50 border border-red-800/60 text-red-300 rounded-sm">
                          3 Modelos · Valores
                        </span>
                      )}
                      {isInterior && (
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-950/50 border border-red-800/60 text-red-300 rounded-sm">
                          2 Modelos · Valores
                        </span>
                      )}
                      {isPolishing && (
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-950/50 border border-red-800/60 text-red-300 rounded-sm">
                          5 Modelos · Valores
                        </span>
                      )}
                      {isMoto && (
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-950/50 border border-red-800/60 text-red-300 rounded-sm">
                          2 Modelos · Valores
                        </span>
                      )}
                      {isAdditional && (
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-950/50 border border-red-800/60 text-red-300 rounded-sm">
                          20 Opções · Valores
                        </span>
                      )}
                      <span className="text-xs font-bold tracking-widest text-zinc-500 font-mono">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-bold font-display text-white uppercase tracking-tight mb-2.5 group-hover:text-red-400 transition-colors">
                    {service.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Action Button */}
                <div className="pt-4 border-t border-zinc-850 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardAction();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                  >
                    <span>
                      {hasPackageModal
                        ? 'Ver modelos e valores'
                        : 'Solicitar Orçamento'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#DC2626]" />
                  </button>
                  {isCommercial && (
                    <span className="text-[11px] font-mono text-zinc-400">
                      a partir de R$ 45
                    </span>
                  )}
                  {isDetailed && (
                    <span className="text-[11px] font-mono text-zinc-400">
                      a partir de R$ 190
                    </span>
                  )}
                  {isInterior && (
                    <span className="text-[11px] font-mono text-zinc-400">
                      a partir de R$ 380
                    </span>
                  )}
                  {isPolishing && (
                    <span className="text-[11px] font-mono text-zinc-400">
                      a partir de R$ 160
                    </span>
                  )}
                  {isMoto && (
                    <span className="text-[11px] font-mono text-zinc-400">
                      a partir de R$ 45
                    </span>
                  )}
                  {isAdditional && (
                    <span className="text-[11px] font-mono text-zinc-400">
                      a partir de R$ 7
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Informative Note */}
        <div className="mt-10 p-4 bg-zinc-950/80 border border-zinc-850 rounded-sm flex items-start gap-3 text-xs text-zinc-400">
          <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-zinc-300">Atendimento Personalizado:</strong>{' '}
            Para consultar detalhes, combinações de serviços ou condições para frotas, carros, caminhões e motos, fale diretamente com nossa equipe pelo WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
};
