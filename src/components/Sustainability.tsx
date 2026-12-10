import React from 'react';
import {
  Droplets,
  Sun,
  Leaf,
  Truck,
  CheckCircle2,
  ShieldCheck,
  Award,
  MapPin,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

const PILLAR_ICONS = [Droplets, Sun, Leaf, Truck, CheckCircle2, ShieldCheck];

export const Sustainability: React.FC = () => {
  return (
    <section
      id="sustentabilidade"
      className="py-20 lg:py-28 bg-[#0D0E12] border-t border-zinc-900 relative overflow-hidden"
    >
      {/* Subtle top-right ambient accent */}
      <div
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full pointer-events-none opacity-15"
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-emerald-400 font-bold mb-3">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Pioneirismo no Paraná e Região Sul</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white uppercase tracking-tight leading-[1.1]">
              Somos o 1º Lava Car Autossustentável do Sul do Brasil
            </h2>

            <p className="mt-4 text-base sm:text-lg text-zinc-300 font-medium tracking-wide">
              <span className="text-white font-semibold">
                &ldquo;{COMPANY_CONFIG.sustainabilitySlogan}&rdquo;
              </span>
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <div className="inline-flex flex-col lg:items-end p-5 bg-[#090A0C] border border-zinc-800 rounded-sm">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#DC2626] font-bold">
                Estética Automotiva
              </span>
              <span className="text-sm sm:text-base font-extrabold font-display text-white uppercase tracking-tight mt-0.5">
                Linha Leve e Pesada
              </span>
              <span className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Operação Regularizada · IAT (Paraná)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Content Grid: Regional Recognition + 6 Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: South Brazil & IAT Certification Panel */}
          <div className="lg:col-span-5 bg-[#090A0C] border border-zinc-800 rounded-sm p-7 sm:p-9 flex flex-col justify-between">
            <div>
              {/* Architectural South Region Indicator */}
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-6 mb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold block">
                    Reconhecimento Regional
                  </span>
                  <h3 className="text-xl font-black font-display text-white uppercase tracking-tight mt-1">
                    Sul do Brasil · Paraná
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-sm bg-emerald-950/50 border border-emerald-800/60 flex items-center justify-center text-emerald-400 shrink-0">
                  <Award className="w-6 h-6" />
                </div>
              </div>

              {/* Clean Regional Map Representation (PR, SC, RS) */}
              <div className="bg-[#0D0E12] border border-zinc-800/80 rounded-sm p-5 mb-6">
                <div className="flex items-center justify-between gap-4">
                  <svg
                    viewBox="0 0 220 190"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-36 h-32 shrink-0"
                    aria-label="Mapa destacando a Região Sul do Brasil com foco no Paraná"
                  >
                    {/* Paraná (PR) */}
                    <path
                      d="M52 24 L152 18 L174 42 L158 76 L92 78 L42 64 Z"
                      fill="#15803D"
                      stroke="#22C55E"
                      strokeWidth="1.5"
                    />
                    {/* Santa Catarina (SC) */}
                    <path
                      d="M58 80 L156 79 L162 104 L132 118 L70 110 Z"
                      fill="#166534"
                      stroke="#22C55E"
                      strokeWidth="1.2"
                      opacity="0.85"
                    />
                    {/* Rio Grande do Sul (RS) */}
                    <path
                      d="M66 113 L134 120 L142 152 L104 176 L46 154 L36 128 Z"
                      fill="#14532D"
                      stroke="#22C55E"
                      strokeWidth="1.2"
                      opacity="0.75"
                    />
                    {/* Pin in Paraná (Mallet) */}
                    <circle cx="118" cy="54" r="6" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="82" y="54" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Montserrat, sans-serif">
                      PR
                    </text>
                    <text x="108" y="100" fill="#D1FAE5" fontSize="11" fontWeight="700" fontFamily="Montserrat, sans-serif">
                      SC
                    </text>
                    <text x="84" y="146" fill="#D1FAE5" fontSize="11" fontWeight="700" fontFamily="Montserrat, sans-serif">
                      RS
                    </text>
                  </svg>

                  <div className="space-y-2.5 text-left">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                      <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                      <span>Mallet - PR</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Modelo de operação sustentável no Sul do Brasil, unindo desempenho técnico para carros e caminhões à responsabilidade ambiental.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* IAT Regularization Footer Block */}
            <div className="pt-5 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">
                  Operação Regularizada — IAT
                </div>
                <div className="text-[11px] text-zinc-400 mt-0.5">
                  Conformidade ambiental no Estado do Paraná
                </div>
              </div>
              <span className="inline-flex items-center self-start sm:self-auto px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/60 border border-emerald-800/70 rounded-sm">
                Padrão Autossustentável
              </span>
            </div>
          </div>

          {/* Right Column: The 6 Operational Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COMPANY_CONFIG.sustainabilityPillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] || CheckCircle2;
              return (
                <div
                  key={pillar.title}
                  className="p-6 bg-[#090A0C] border border-zinc-800/90 hover:border-emerald-700/60 rounded-sm transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 flex items-center justify-center bg-zinc-900 border border-zinc-800 rounded-sm text-emerald-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-base font-bold font-display text-white uppercase tracking-tight mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
