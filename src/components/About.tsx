import React from 'react';
import aboutImage from '../assets/images/about_detailing_craft_1790713362045.jpg';
import { ArrowRight, Award, HeartHandshake, Quote } from 'lucide-react';

interface AboutProps {
  onOpenQuoteModal: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="sobre" className="py-20 lg:py-28 bg-[#0D0E12] border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-4xl mb-12 lg:mb-14">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.22em] text-zinc-400 font-bold mb-3">
            <span className="text-[#DC2626]">Sobre & Nossa História</span>
            <span aria-hidden="true">·</span>
            <span>Desde 1992</span>
            <span aria-hidden="true">·</span>
            <span>Mallet, Paraná</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white uppercase tracking-tight leading-[1.08] [text-wrap:balance]">
            Uma história de família, dedicação e paixão pelo que fazemos
          </h2>
        </div>

        {/* Balanced Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Left Monolith Column: 321x360 Photo + Aligned Trajectory Ledger */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start gap-5">
            <div className="relative w-[321px] max-w-full h-[360px] overflow-hidden rounded-sm border border-zinc-800 bg-zinc-950 shadow-2xl">
              <img
                src={aboutImage}
                alt="Profissional realizando polimento técnico e acabamento de pintura no Lava Car Líder"
                className="w-[321px] max-w-full h-[360px] object-cover object-center filter contrast-105 hover:scale-102 transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/70 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Compact Architectural Milestones matching exact 321px width */}
            <div className="w-[321px] max-w-full bg-[#090A0C] border border-zinc-800 rounded-sm divide-y divide-zinc-800/80">
              <div className="px-5 py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-zinc-400 font-medium">
                  Fundação
                </span>
                <span className="text-lg font-black font-display text-white tabular-nums">
                  1992
                </span>
              </div>
              <div className="px-5 py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-zinc-400 font-medium">
                  Início de Raffael
                </span>
                <span className="text-lg font-black font-display text-[#DC2626] tabular-nums">
                  9 anos
                </span>
              </div>
              <div className="px-5 py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-zinc-400 font-medium">
                  Experiência CEO
                </span>
                <span className="text-lg font-black font-display text-white tabular-nums">
                  +23 anos
                </span>
              </div>
              <div className="px-5 py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-zinc-400 font-medium">
                  Atuação
                </span>
                <span className="text-sm font-bold font-display text-zinc-200 uppercase tracking-tight">
                  Leve & Pesada
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative, Generations & Legacy Quote */}
          <div id="historia" className="lg:col-span-8 flex flex-col justify-between space-y-8">
            {/* Editorial Narrative */}
            <div className="space-y-4 text-zinc-300 text-base sm:text-lg leading-relaxed">
              <p>
                Natural de <strong className="text-white font-semibold">Mallet, no Paraná</strong>,{' '}
                <strong className="text-white font-semibold">Raffael Suda</strong> iniciou sua trajetória no{' '}
                <strong className="text-white font-semibold">Lava Car Líder</strong> aos{' '}
                <span className="text-[#DC2626] font-bold">9 anos de idade</span>, ao lado de seu pai,{' '}
                <strong className="text-white font-semibold">Gilberto (Beto)</strong>, fundador da empresa em{' '}
                <span className="text-white font-semibold">1992</span>.
              </p>

              <p className="text-zinc-400 text-base leading-relaxed">
                O que começou como uma parceria entre pai e filho se transformou em uma história de dedicação, aprendizado e crescimento. Ao longo dos anos, Raffael acompanhou de perto o desenvolvimento da empresa, contribuindo para sua evolução e consolidando estrutura preparada para <strong className="text-zinc-200 font-semibold">linha leve e pesada</strong> (carros e caminhões).
              </p>

              <p className="text-zinc-400 text-base leading-relaxed">
                Hoje, como <strong className="text-white font-semibold">CEO do Lava Car Líder</strong>, reúne{' '}
                <strong className="text-white font-semibold">mais de 23 anos de experiência</strong>, levando adiante o legado familiar aliado à inovação sustentável: somos o{' '}
                <strong className="text-emerald-400 font-semibold">1º Lava Car Autossustentável do Sul do Brasil</strong>, com sistema de reuso de água, energia solar e operação regularizada junto ao <strong className="text-zinc-200 font-semibold">IAT (Paraná)</strong>.
              </p>
            </div>

            {/* Two-Generation Leadership Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 bg-[#090A0C] border border-zinc-800 hover:border-zinc-700 transition-colors rounded-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#DC2626] font-bold">
                      Fundador · Pai e Mentor
                    </span>
                    <HeartHandshake className="w-4 h-4 text-[#DC2626]" />
                  </div>
                  <h3 className="text-xl font-black font-display text-white uppercase tracking-tight">
                    Gilberto (Beto)
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-2">
                    Fundou o Lava Car Líder em 1992 e transmitiu ao filho os valores de compromisso, seriedade e cuidado com cada veículo atendido.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#090A0C] border border-zinc-800 hover:border-zinc-700 transition-colors rounded-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#DC2626] font-bold">
                      CEO · Continuidade
                    </span>
                    <Award className="w-4 h-4 text-[#DC2626]" />
                  </div>
                  <h3 className="text-xl font-black font-display text-white uppercase tracking-tight">
                    Raffael Suda
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-2">
                    Natural de Mallet, começou aos 9 anos ao lado do pai e hoje soma mais de 23 anos de experiência à frente da evolução da empresa.
                  </p>
                </div>
              </div>
            </div>

            {/* Closing Legacy Quote & Primary Action */}
            <div className="p-6 bg-[#090A0C] border border-zinc-800 border-t-2 border-t-[#DC2626] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-start gap-3.5">
                <Quote className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base font-bold font-display text-white leading-snug tracking-tight">
                  Mais do que uma empresa, o Lava Car Líder representa uma história construída entre gerações.
                </p>
              </div>

              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] rounded-sm transition-colors shadow-md whitespace-nowrap shrink-0 group"
              >
                <span>Solicitar Atendimento</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
