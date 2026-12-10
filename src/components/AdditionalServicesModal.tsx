import React, { useState, useEffect } from 'react';
import { X, ArrowRight, PlusCircle, Sparkles, ShieldCheck, Info } from 'lucide-react';
import { AdditionalServiceItem } from '../types';

export const ADDITIONAL_SERVICES_ITEMS: AdditionalServiceItem[] = [
  // 1. Serviços Adicionais
  {
    id: 'busca-entrega',
    name: 'Taxa de ir buscar e entregar o veículo',
    price: 'R$ 7,00',
    category: 'adicionais',
    categoryLabel: 'Serviços Adicionais',
  },
  {
    id: 'lavacao-barcos',
    name: 'Lavação de barcos',
    price: 'R$ 60,00 à R$ 90,00',
    category: 'adicionais',
    categoryLabel: 'Serviços Adicionais',
  },
  {
    id: 'lubrificacao-caminhonete',
    name: 'Lubrificação de caminhonete',
    price: 'a partir de R$ 30,00',
    category: 'adicionais',
    categoryLabel: 'Serviços Adicionais',
  },
  {
    id: 'pulverizacao-chassis',
    name: 'Pulverização de chassis com óleo protetivo',
    price: 'R$ 35,00',
    category: 'adicionais',
    categoryLabel: 'Serviços Adicionais',
  },
  {
    id: 'descontaminacao-pintura-adicional',
    name: 'Descontaminação de pintura',
    price: 'R$ 70,00',
    category: 'adicionais',
    categoryLabel: 'Serviços Adicionais',
  },
  {
    id: 'limpeza-rodas-pneus-pretinho',
    name: 'Limpeza de rodas e pneus + aplicação de pretinho',
    price: 'R$ 30,00',
    category: 'adicionais',
    categoryLabel: 'Serviços Adicionais',
  },
  {
    id: 'veiculo-muito-sujo',
    name: 'Veículo muito sujo (adicional)',
    price: 'a partir de R$ 40,00',
    note: 'Cobrado adicional conforme o nível de sujeira do veículo.',
    category: 'adicionais',
    categoryLabel: 'Serviços Adicionais',
  },

  // 2. Cuidados Internos
  {
    id: 'higienizacao-bancos',
    name: 'Higienização somente nos bancos',
    price: 'R$ 180,00',
    category: 'cuidados-internos',
    categoryLabel: 'Cuidados Internos',
  },
  {
    id: 'hidratacao-couro',
    name: 'Hidratação de couro',
    price: 'R$ 80,00',
    note: 'Bancos e volante.',
    category: 'cuidados-internos',
    categoryLabel: 'Cuidados Internos',
  },
  {
    id: 'remocao-manchas-estofados',
    name: 'Remoção de manchas leves em estofados',
    price: 'R$ 40,00',
    category: 'cuidados-internos',
    categoryLabel: 'Cuidados Internos',
  },
  {
    id: 'higienizacao-ar-condicionado',
    name: 'Higienização de ar condicionado',
    price: 'R$ 125,00',
    note: 'Não incluso a troca do filtro.',
    category: 'cuidados-internos',
    categoryLabel: 'Cuidados Internos',
  },
  {
    id: 'aspiracao-interna-completa',
    name: 'Aspiração interna completa',
    price: 'R$ 40,00',
    category: 'cuidados-internos',
    categoryLabel: 'Cuidados Internos',
  },
  {
    id: 'limpeza-paineis-plasticos',
    name: 'Limpeza de painéis e plásticos internos',
    price: 'R$ 60,00',
    category: 'cuidados-internos',
    categoryLabel: 'Cuidados Internos',
  },
  {
    id: 'limpeza-vidros-interno-externo',
    name: 'Limpeza de vidros (interno e externo)',
    price: 'R$ 20,00',
    category: 'cuidados-internos',
    categoryLabel: 'Cuidados Internos',
  },

  // 3. Lavação e Cuidados Externos
  {
    id: 'descontaminacao-pintura-externa',
    name: 'Descontaminação de pintura (Cuidados Externos)',
    price: 'R$ 70,00',
    category: 'lavacao-externa',
    categoryLabel: 'Lavação e Cuidados Externos',
  },
  {
    id: 'enceramento-manual',
    name: 'Enceramento manual',
    price: 'a partir de R$ 60,00',
    category: 'lavacao-externa',
    categoryLabel: 'Lavação e Cuidados Externos',
  },
  {
    id: 'coating-ceramico-hidroreativo',
    name: 'Aplicação de Coating Cerâmico Hidroreativo',
    price: 'R$ 70,00',
    category: 'lavacao-externa',
    categoryLabel: 'Lavação e Cuidados Externos',
  },
  {
    id: 'revitalizacao-plasticos-externos',
    name: 'Revitalização de plásticos externos',
    price: 'R$ 45,00',
    category: 'lavacao-externa',
    categoryLabel: 'Lavação e Cuidados Externos',
  },
  {
    id: 'cristalizador-vidros',
    name: 'Cristalizador de vidros',
    price: 'R$ 70,00',
    category: 'lavacao-externa',
    categoryLabel: 'Lavação e Cuidados Externos',
  },
  {
    id: 'verniz-motor',
    name: 'Aplicação de verniz de motor',
    price: 'R$ 150,00',
    category: 'lavacao-externa',
    categoryLabel: 'Lavação e Cuidados Externos',
  },
];

const CATEGORY_SECTIONS: {
  id: AdditionalServiceItem['category'];
  title: string;
  subtitle: string;
  icon: 'plus' | 'sparkles' | 'shield';
}[] = [
  {
    id: 'adicionais',
    title: 'Serviços Adicionais',
    subtitle: 'Conveniências, linha pesada, embarcações e cuidados complementares.',
    icon: 'plus',
  },
  {
    id: 'cuidados-internos',
    title: 'Cuidados Internos',
    subtitle: 'Higienização pontual de bancos, couro, ar-condicionado e acabamento interno.',
    icon: 'sparkles',
  },
  {
    id: 'lavacao-externa',
    title: 'Lavação e Cuidados Externos',
    subtitle: 'Proteção de pintura, enceramento, plásticos externos, vidros e motor.',
    icon: 'shield',
  },
];

interface AdditionalServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (itemName: string) => void;
}

export const AdditionalServicesModal: React.FC<AdditionalServicesModalProps> = ({
  isOpen,
  onClose,
  onRequestQuote,
}) => {
  const [activeTab, setActiveTab] = useState<'todos' | AdditionalServiceItem['category']>('todos');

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

  const visibleSections =
    activeTab === 'todos'
      ? CATEGORY_SECTIONS
      : CATEGORY_SECTIONS.filter((sec) => sec.id === activeTab);

  const renderSectionIcon = (icon: 'plus' | 'sparkles' | 'shield') => {
    switch (icon) {
      case 'plus':
        return <PlusCircle className="w-5 h-5 text-[#DC2626]" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-[#DC2626]" />;
      case 'shield':
        return <ShieldCheck className="w-5 h-5 text-[#DC2626]" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="additional-services-modal-title"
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
                Categoria 06 · Serviços Individuais
              </span>
              <h3
                id="additional-services-modal-title"
                className="text-2xl sm:text-3xl font-black font-display text-white uppercase tracking-tight mt-1"
              >
                Serviços Adicionais e Individuais
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Opções avulsas de conveniência, cuidados internos e proteção externa com valores transparentes.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/70 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 shrink-0"
              aria-label="Fechar opções de serviços adicionais"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveTab('todos')}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap ${
                activeTab === 'todos'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              Todos ({ADDITIONAL_SERVICES_ITEMS.length})
            </button>
            {CATEGORY_SECTIONS.map((sec) => {
              const count = ADDITIONAL_SERVICES_ITEMS.filter(
                (item) => item.category === sec.id
              ).length;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveTab(sec.id)}
                  className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap ${
                    activeTab === sec.id
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {sec.title} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Sections */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-8">
          {visibleSections.map((section) => {
            const items = ADDITIONAL_SERVICES_ITEMS.filter(
              (item) => item.category === section.id
            );

            return (
              <div
                key={section.id}
                className="bg-[#111218] border border-zinc-800 rounded-sm p-5 sm:p-6 space-y-5"
              >
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-800/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-[#090A0C] border border-zinc-800 rounded-sm shrink-0">
                      {renderSectionIcon(section.icon)}
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black font-display text-white uppercase tracking-tight">
                        {section.title}
                      </h4>
                      <p className="text-xs text-zinc-400">{section.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    {items.length} opções
                  </span>
                </div>

                {/* Items List */}
                <div className="divide-y divide-zinc-800/70">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-white">
                          {item.name}
                        </div>
                        {item.note && (
                          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                            <Info className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                            <span>{item.note}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <span className="text-sm sm:text-base font-black font-display text-white bg-[#090A0C] border border-zinc-800 px-3 py-1.5 rounded-sm">
                          {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRequestQuote(item.name)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-white bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] rounded-sm transition-colors group"
                        >
                          <span>Solicitar</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
