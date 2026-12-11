import React, { useState, useEffect } from 'react';
import { X, Send, Car, Truck, Bike, Anchor } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';
import { COMMERCIAL_WASH_PACKAGES } from './CommercialWashModal';
import { DETAILED_WASH_PACKAGES } from './DetailedWashModal';
import { INTERIOR_HYGIENE_PACKAGES } from './InteriorHygieneModal';
import { POLISHING_PACKAGES } from './PolishingModal';
import { MOTO_WASH_PACKAGES } from './MotoWashModal';
import { ADDITIONAL_SERVICES_ITEMS } from './AdditionalServicesModal';
import { PickupIcon, SuvIcon } from './VehicleIcons';

export type QuoteContext =
  | 'general'
  | 'commercial'
  | 'detailed'
  | 'interior'
  | 'polishing'
  | 'moto'
  | 'additional'
  | 'service';
type VehicleOptionId = 'carro' | 'suv' | 'caminhonete' | 'caminhao' | 'moto' | 'barco';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  quoteContext?: QuoteContext;
}

const VEHICLE_LABELS: Record<VehicleOptionId, string> = {
  carro: 'Carro de Passeio / Sedã / Hatch',
  suv: 'SUV',
  caminhonete: 'Caminhonete / Pick-up',
  caminhao: 'Caminhão / Cavalo Mecânico / Veículo Pesado',
  moto: 'Motocicleta',
  barco: 'Barco / Embarcação',
};

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedService = '',
  quoteContext = 'general',
}) => {
  const [selectedService, setSelectedService] = useState(
    preselectedService ||
      (quoteContext === 'commercial'
        ? 'Lavação 1.0'
        : quoteContext === 'detailed'
          ? 'Lavação 4.0'
          : quoteContext === 'interior'
            ? 'Tratamento Pro'
            : quoteContext === 'polishing'
              ? 'Tratamento Bronze'
              : quoteContext === 'moto'
                ? 'Moto Ride'
                : quoteContext === 'additional'
                  ? ADDITIONAL_SERVICES_ITEMS[0].name
                  : 'Lavação comercial')
  );
  const [commercialModel, setCommercialModel] = useState('Lavação 1.0');
  const [detailedModel, setDetailedModel] = useState('Lavação 4.0');
  const [interiorModel, setInteriorModel] = useState('Tratamento Pro');
  const [polishingModel, setPolishingModel] = useState('Tratamento Bronze');
  const [motoModel, setMotoModel] = useState('Moto Ride');
  const [additionalModel, setAdditionalModel] = useState(ADDITIONAL_SERVICES_ITEMS[0].name);
  const [vehicleType, setVehicleType] = useState<VehicleOptionId>('carro');
  const [vehicleModel, setVehicleModel] = useState('');
  const [clientName, setClientName] = useState('');
  const [notes, setNotes] = useState('');

  const isCommercialFlow =
    quoteContext === 'commercial' ||
    (quoteContext === 'general' && selectedService === 'Lavação comercial');

  const isDetailedFlow =
    quoteContext === 'detailed' ||
    (quoteContext === 'general' && selectedService === 'Lavação detalhada');

  const isInteriorFlow =
    quoteContext === 'interior' ||
    (quoteContext === 'general' && selectedService === 'Higienização interna');

  const isPolishingFlow =
    quoteContext === 'polishing' ||
    (quoteContext === 'general' && selectedService === 'Polimentos');

  const isMotoFlow =
    quoteContext === 'moto' ||
    (quoteContext === 'general' && selectedService === 'Lavação de motos');

  const isAdditionalFlow =
    quoteContext === 'additional' ||
    (quoteContext === 'general' && selectedService === 'Serviços adicionais');

  const currentAdditionalName =
    quoteContext === 'additional' ? selectedService : additionalModel;

  // Determine allowed vehicle options based on context & chosen service (never show Moto when it doesn't apply)
  const getAllowedVehicles = (): VehicleOptionId[] => {
    if (isMotoFlow) {
      return ['moto'];
    }
    if (isAdditionalFlow) {
      if (currentAdditionalName === 'Lavação de barcos') {
        return ['barco'];
      }
      if (currentAdditionalName === 'Lubrificação de caminhonete') {
        return ['caminhonete'];
      }
      return ['carro', 'suv', 'caminhonete', 'caminhao'];
    }
    if (isCommercialFlow || isDetailedFlow || isInteriorFlow || isPolishingFlow) {
      return ['carro', 'suv', 'caminhonete'];
    }
    const activeService = quoteContext === 'service' ? preselectedService : selectedService;
    if (activeService === 'Lavação de motos') {
      return ['moto'];
    }
    return ['carro', 'suv', 'caminhonete', 'caminhao'];
  };

  const allowedVehicles = getAllowedVehicles();

  useEffect(() => {
    if (quoteContext === 'commercial') {
      setSelectedService(preselectedService || 'Lavação 1.0');
      setCommercialModel(preselectedService || 'Lavação 1.0');
    } else if (quoteContext === 'detailed') {
      setSelectedService(preselectedService || 'Lavação 4.0');
      setDetailedModel(preselectedService || 'Lavação 4.0');
    } else if (quoteContext === 'interior') {
      setSelectedService(preselectedService || 'Tratamento Pro');
      setInteriorModel(preselectedService || 'Tratamento Pro');
    } else if (quoteContext === 'polishing') {
      setSelectedService(preselectedService || 'Tratamento Bronze');
      setPolishingModel(preselectedService || 'Tratamento Bronze');
    } else if (quoteContext === 'moto') {
      setSelectedService(preselectedService || 'Moto Ride');
      setMotoModel(preselectedService || 'Moto Ride');
    } else if (quoteContext === 'additional') {
      const initial = preselectedService || ADDITIONAL_SERVICES_ITEMS[0].name;
      setSelectedService(initial);
      setAdditionalModel(initial);
    } else if (quoteContext === 'service') {
      setSelectedService(preselectedService || 'Serviços adicionais');
    } else {
      setSelectedService(preselectedService || 'Lavação comercial');
    }
  }, [preselectedService, quoteContext, isOpen]);

  // Keep vehicleType valid whenever allowedVehicles changes
  useEffect(() => {
    if (!allowedVehicles.includes(vehicleType)) {
      setVehicleType(allowedVehicles[0]);
    }
  }, [selectedService, additionalModel, preselectedService, quoteContext, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeCommercialPkg = COMMERCIAL_WASH_PACKAGES.find(
    (pkg) => pkg.name === (quoteContext === 'commercial' ? selectedService : commercialModel)
  );

  const activeDetailedPkg = DETAILED_WASH_PACKAGES.find(
    (pkg) => pkg.name === (quoteContext === 'detailed' ? selectedService : detailedModel)
  );

  const activeInteriorPkg = INTERIOR_HYGIENE_PACKAGES.find(
    (pkg) => pkg.name === (quoteContext === 'interior' ? selectedService : interiorModel)
  );

  const activePolishingPkg = POLISHING_PACKAGES.find(
    (pkg) => pkg.name === (quoteContext === 'polishing' ? selectedService : polishingModel)
  );

  const activeMotoPkg = MOTO_WASH_PACKAGES.find(
    (pkg) => pkg.name === (quoteContext === 'moto' ? selectedService : motoModel)
  );

  const activeAdditionalItem = ADDITIONAL_SERVICES_ITEMS.find(
    (item) => item.name === currentAdditionalName
  );

  const getSelectedPackagePrice = () => {
    if (isMotoFlow) {
      return activeMotoPkg?.price || null;
    }
    if (isAdditionalFlow) {
      return activeAdditionalItem?.price || null;
    }
    const pkg = isCommercialFlow
      ? activeCommercialPkg
      : isDetailedFlow
        ? activeDetailedPkg
        : isInteriorFlow
          ? activeInteriorPkg
          : isPolishingFlow
            ? activePolishingPkg
            : null;
    if (!pkg) return null;
    if (vehicleType === 'carro') return pkg.prices.carro;
    if (vehicleType === 'suv') return pkg.prices.suv;
    if (vehicleType === 'caminhonete') return pkg.prices.caminhonete;
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let serviceSummary = selectedService;
    if (quoteContext === 'commercial') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Lavação comercial — ${selectedService} (a partir de ${price})`
        : `Lavação comercial — ${selectedService}`;
    } else if (quoteContext === 'detailed') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Lavação detalhada — ${selectedService} (a partir de ${price})`
        : `Lavação detalhada — ${selectedService}`;
    } else if (quoteContext === 'interior') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Higienização interna — ${selectedService} (a partir de ${price})`
        : `Higienização interna — ${selectedService}`;
    } else if (quoteContext === 'polishing') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Polimentos — ${selectedService} (a partir de ${price})`
        : `Polimentos — ${selectedService}`;
    } else if (quoteContext === 'moto') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Lavação de motos — ${selectedService} (a partir de ${price})`
        : `Lavação de motos — ${selectedService}`;
    } else if (quoteContext === 'additional') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Serviços adicionais — ${selectedService} (${price})`
        : `Serviços adicionais — ${selectedService}`;
    } else if (quoteContext === 'general' && selectedService === 'Lavação comercial') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Lavação comercial — ${commercialModel} (a partir de ${price})`
        : `Lavação comercial — ${commercialModel}`;
    } else if (quoteContext === 'general' && selectedService === 'Lavação detalhada') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Lavação detalhada — ${detailedModel} (a partir de ${price})`
        : `Lavação detalhada — ${detailedModel}`;
    } else if (quoteContext === 'general' && selectedService === 'Higienização interna') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Higienização interna — ${interiorModel} (a partir de ${price})`
        : `Higienização interna — ${interiorModel}`;
    } else if (quoteContext === 'general' && selectedService === 'Polimentos') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Polimentos — ${polishingModel} (a partir de ${price})`
        : `Polimentos — ${polishingModel}`;
    } else if (quoteContext === 'general' && selectedService === 'Lavação de motos') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Lavação de motos — ${motoModel} (a partir de ${price})`
        : `Lavação de motos — ${motoModel}`;
    } else if (quoteContext === 'general' && selectedService === 'Serviços adicionais') {
      const price = getSelectedPackagePrice();
      serviceSummary = price
        ? `Serviços adicionais — ${additionalModel} (${price})`
        : `Serviços adicionais — ${additionalModel}`;
    }

    let msg = `Olá! Gostaria de solicitar um orçamento na Lava Car Líder.`;
    if (clientName.trim()) {
      msg += `\n\nNome: ${clientName.trim()}`;
    }
    msg += `\nTipo de Veículo: ${VEHICLE_LABELS[vehicleType]}`;
    if (vehicleModel.trim()) {
      msg += `\nModelo/Ano: ${vehicleModel.trim()}`;
    }
    msg += `\nServiço: ${serviceSummary}`;
    if (notes.trim()) {
      msg += `\nObservações: ${notes.trim()}`;
    }
    msg += `\n\nAguardo orientações sobre disponibilidade e valores.`;

    const url = buildWhatsAppUrl(msg);
    window.open(url, '_blank');
    onClose();
  };

  const renderVehicleButton = (id: VehicleOptionId) => {
    const isSelected = vehicleType === id;
    const baseClass = `flex flex-col items-center justify-center p-3 rounded-sm border text-xs font-semibold transition-colors ${
      isSelected
        ? 'bg-zinc-800 border-[#DC2626] text-white'
        : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-850'
    }`;

    switch (id) {
      case 'carro':
        return (
          <button key={id} type="button" onClick={() => setVehicleType('carro')} className={baseClass}>
            <Car className="w-5 h-5 mb-1.5 text-zinc-300" />
            <span>Carro</span>
          </button>
        );
      case 'suv':
        return (
          <button key={id} type="button" onClick={() => setVehicleType('suv')} className={baseClass}>
            <SuvIcon className="w-5 h-5 mb-1.5 text-zinc-300" />
            <span>SUV</span>
          </button>
        );
      case 'caminhonete':
        return (
          <button key={id} type="button" onClick={() => setVehicleType('caminhonete')} className={baseClass}>
            <PickupIcon className="w-5 h-5 mb-1.5 text-[#DC2626]" />
            <span>Caminhonete</span>
          </button>
        );
      case 'caminhao':
        return (
          <button key={id} type="button" onClick={() => setVehicleType('caminhao')} className={baseClass}>
            <Truck className="w-5 h-5 mb-1.5 text-[#DC2626]" />
            <span>Caminhão</span>
          </button>
        );
      case 'moto':
        return (
          <button key={id} type="button" onClick={() => setVehicleType('moto')} className={baseClass}>
            <Bike className="w-5 h-5 mb-1.5 text-[#DC2626]" />
            <span>Motocicleta</span>
          </button>
        );
      case 'barco':
        return (
          <button key={id} type="button" onClick={() => setVehicleType('barco')} className={baseClass}>
            <Anchor className="w-5 h-5 mb-1.5 text-[#DC2626]" />
            <span>Embarcação / Barco</span>
          </button>
        );
    }
  };

  const gridColsClass =
    allowedVehicles.length === 1
      ? 'grid-cols-1'
      : allowedVehicles.length === 3
        ? 'grid-cols-3'
        : allowedVehicles.length === 4
          ? 'grid-cols-2 sm:grid-cols-4'
          : 'grid-cols-2 sm:grid-cols-5';

  const packagePricePreview = getSelectedPackagePrice();

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#0F1015] border border-zinc-800 rounded-sm shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          aria-label="Fechar modal de orçamento"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest text-[#DC2626] font-bold">
            {quoteContext === 'commercial'
              ? 'Lavação Comercial'
              : quoteContext === 'detailed'
                ? 'Lavação Detalhada'
                : quoteContext === 'interior'
                  ? 'Higienização Interna'
                  : quoteContext === 'polishing'
                    ? 'Polimentos'
                    : quoteContext === 'moto'
                      ? 'Lavação de Motos'
                      : quoteContext === 'additional'
                        ? 'Serviços Adicionais'
                        : 'Simulação de Atendimento'}
          </span>
          <h3 className="text-2xl font-black font-display text-white uppercase tracking-tight mt-1">
            Solicitar Orçamento
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Selecione as opções do seu veículo para enviar o pedido direto ao WhatsApp da Lava Car Líder.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Step 1: Vehicle Type */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
              1. Tipo de Veículo
            </label>
            <div className={`grid gap-2 ${gridColsClass}`}>
              {allowedVehicles.map((id) => renderVehicleButton(id))}
            </div>
          </div>

          {/* Step 2: Service / Package (strictly scoped to context) */}
          {quoteContext === 'commercial' ? (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                2. Modelo de Lavação Comercial
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
              >
                {COMMERCIAL_WASH_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.name}>
                    {pkg.name}
                  </option>
                ))}
              </select>

              {packagePricePreview && (
                <div className="mt-3 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                  <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                    Valor estimado (a partir de)
                  </span>
                  <span className="text-base font-black font-display text-white">
                    {packagePricePreview}
                  </span>
                </div>
              )}
            </div>
          ) : quoteContext === 'detailed' ? (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                2. Opção de Lavação Detalhada
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
              >
                {DETAILED_WASH_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.name}>
                    {pkg.name}
                  </option>
                ))}
              </select>

              {packagePricePreview && (
                <div className="mt-3 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                  <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                    Valor estimado (a partir de)
                  </span>
                  <span className="text-base font-black font-display text-white">
                    {packagePricePreview}
                  </span>
                </div>
              )}
            </div>
          ) : quoteContext === 'interior' ? (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                2. Opção de Higienização Interna
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
              >
                {INTERIOR_HYGIENE_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.name}>
                    {pkg.name}
                  </option>
                ))}
              </select>

              {packagePricePreview && (
                <div className="mt-3 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                  <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                    Valor estimado (a partir de)
                  </span>
                  <span className="text-base font-black font-display text-white">
                    {packagePricePreview}
                  </span>
                </div>
              )}
            </div>
          ) : quoteContext === 'polishing' ? (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                2. Opção de Polimento
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
              >
                {POLISHING_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.name}>
                    {pkg.name}
                  </option>
                ))}
              </select>

              {packagePricePreview && (
                <div className="mt-3 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                  <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                    Valor estimado (a partir de)
                  </span>
                  <span className="text-base font-black font-display text-white">
                    {packagePricePreview}
                  </span>
                </div>
              )}
            </div>
          ) : quoteContext === 'moto' ? (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                2. Opção de Lavação de Motos
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
              >
                {MOTO_WASH_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.name}>
                    {pkg.name}
                  </option>
                ))}
              </select>

              {packagePricePreview && (
                <div className="mt-3 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                  <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                    Valor estimado (a partir de)
                  </span>
                  <span className="text-base font-black font-display text-white">
                    {packagePricePreview}
                  </span>
                </div>
              )}
            </div>
          ) : quoteContext === 'additional' ? (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                2. Opção de Serviço Adicional / Individual
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
              >
                <optgroup label="Serviços Adicionais">
                  {ADDITIONAL_SERVICES_ITEMS.filter((i) => i.category === 'adicionais').map(
                    (item) => (
                      <option key={item.id} value={item.name}>
                        {item.name} — {item.price}
                      </option>
                    )
                  )}
                </optgroup>
                <optgroup label="Cuidados Internos">
                  {ADDITIONAL_SERVICES_ITEMS.filter(
                    (i) => i.category === 'cuidados-internos'
                  ).map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} — {item.price}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Lavação e Cuidados Externos">
                  {ADDITIONAL_SERVICES_ITEMS.filter(
                    (i) => i.category === 'lavacao-externa'
                  ).map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} — {item.price}
                    </option>
                  ))}
                </optgroup>
              </select>

              {packagePricePreview && (
                <div className="mt-3 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                  <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                    Valor do serviço
                  </span>
                  <span className="text-base font-black font-display text-white">
                    {packagePricePreview}
                  </span>
                </div>
              )}
            </div>
          ) : quoteContext === 'service' ? (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                2. Serviço Selecionado
              </label>
              <div className="px-3.5 py-3 bg-zinc-900/90 border border-zinc-700 rounded-sm flex items-center justify-between">
                <span className="text-sm font-bold text-white uppercase tracking-wide">
                  {selectedService}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-[#DC2626] font-bold">
                  Padrão Líder
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                  2. Categoria de Serviço
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
                >
                  <option value="Lavação comercial">Lavação comercial</option>
                  <option value="Lavação detalhada">Lavação detalhada</option>
                  <option value="Higienização interna">Higienização interna</option>
                  <option value="Polimentos">Polimentos</option>
                  <option value="Lavação de motos">Lavação de motos</option>
                  <option value="Serviços adicionais">Serviços adicionais</option>
                </select>
              </div>

              {selectedService === 'Lavação comercial' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    Modelo de Lavação Comercial
                  </label>
                  <select
                    value={commercialModel}
                    onChange={(e) => setCommercialModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
                  >
                    {COMMERCIAL_WASH_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.name}>
                        {pkg.name}
                      </option>
                    ))}
                  </select>
                  {packagePricePreview && (
                    <div className="mt-2.5 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                      <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                        Valor estimado (a partir de)
                      </span>
                      <span className="text-base font-black font-display text-white">
                        {packagePricePreview}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {selectedService === 'Lavação detalhada' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    Opção de Lavação Detalhada
                  </label>
                  <select
                    value={detailedModel}
                    onChange={(e) => setDetailedModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
                  >
                    {DETAILED_WASH_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.name}>
                        {pkg.name}
                      </option>
                    ))}
                  </select>
                  {packagePricePreview && (
                    <div className="mt-2.5 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                      <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                        Valor estimado (a partir de)
                      </span>
                      <span className="text-base font-black font-display text-white">
                        {packagePricePreview}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {selectedService === 'Higienização interna' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    Opção de Higienização Interna
                  </label>
                  <select
                    value={interiorModel}
                    onChange={(e) => setInteriorModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
                  >
                    {INTERIOR_HYGIENE_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.name}>
                        {pkg.name}
                      </option>
                    ))}
                  </select>
                  {packagePricePreview && (
                    <div className="mt-2.5 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                      <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                        Valor estimado (a partir de)
                      </span>
                      <span className="text-base font-black font-display text-white">
                        {packagePricePreview}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {selectedService === 'Polimentos' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    Opção de Polimento
                  </label>
                  <select
                    value={polishingModel}
                    onChange={(e) => setPolishingModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
                  >
                    {POLISHING_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.name}>
                        {pkg.name}
                      </option>
                    ))}
                  </select>
                  {packagePricePreview && (
                    <div className="mt-2.5 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                      <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                        Valor estimado (a partir de)
                      </span>
                      <span className="text-base font-black font-display text-white">
                        {packagePricePreview}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {selectedService === 'Lavação de motos' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    Opção de Lavação de Motos
                  </label>
                  <select
                    value={motoModel}
                    onChange={(e) => setMotoModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
                  >
                    {MOTO_WASH_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.name}>
                        {pkg.name}
                      </option>
                    ))}
                  </select>
                  {packagePricePreview && (
                    <div className="mt-2.5 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                      <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                        Valor estimado (a partir de)
                      </span>
                      <span className="text-base font-black font-display text-white">
                        {packagePricePreview}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {selectedService === 'Serviços adicionais' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    Opção de Serviço Adicional / Individual
                  </label>
                  <select
                    value={additionalModel}
                    onChange={(e) => setAdditionalModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#DC2626]"
                  >
                    <optgroup label="Serviços Adicionais">
                      {ADDITIONAL_SERVICES_ITEMS.filter((i) => i.category === 'adicionais').map(
                        (item) => (
                          <option key={item.id} value={item.name}>
                            {item.name} — {item.price}
                          </option>
                        )
                      )}
                    </optgroup>
                    <optgroup label="Cuidados Internos">
                      {ADDITIONAL_SERVICES_ITEMS.filter(
                        (i) => i.category === 'cuidados-internos'
                      ).map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name} — {item.price}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Lavação e Cuidados Externos">
                      {ADDITIONAL_SERVICES_ITEMS.filter(
                        (i) => i.category === 'lavacao-externa'
                      ).map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name} — {item.price}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {packagePricePreview && (
                    <div className="mt-2.5 p-3 bg-[#090A0C] border border-zinc-800 rounded-sm flex items-center justify-between">
                      <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                        Valor do serviço
                      </span>
                      <span className="text-base font-black font-display text-white">
                        {packagePricePreview}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Vehicle Model & Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Modelo do Veículo (opcional)
              </label>
              <input
                type="text"
                placeholder={
                  vehicleType === 'moto'
                    ? 'Ex: Honda CB 500'
                    : vehicleType === 'barco'
                      ? 'Ex: Lancha / Barco de alumínio'
                      : vehicleType === 'caminhonete'
                        ? 'Ex: Hilux 2022 ou S10'
                        : 'Ex: Corolla 2022'
                }
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-sm text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Seu Nome (opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: João Silva"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-sm text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
              />
            </div>
          </div>

          {/* Step 4: Notes */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
              Observações ou Detalhes adicionais (opcional)
            </label>
            <textarea
              rows={2}
              placeholder="Ex: Nível de sujeira, preferência de horário..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-sm text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 resize-none"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] rounded-sm transition-colors shadow-lg"
            >
              <Send className="w-4 h-4" />
              <span>Enviar e Conversar no WhatsApp</span>
            </button>
            <p className="text-[11px] text-zinc-400 text-center mt-2 font-mono">
              Destinatário: {COMPANY_CONFIG.whatsappFormatted}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
