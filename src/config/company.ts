/**
 * Informações Oficiais da Empresa: LAVA CAR LÍDER
 * 
 * ATENÇÃO: As informações abaixo foram extraídas estritamente dos dados
 * fornecidos pela empresa. Campos não confirmados utilizam placeholders explícitos.
 */

export const COMPANY_CONFIG = {
  name: "Lava Car Líder",
  shortName: "Líder",
  segment: "Estética Automotiva - Linha Leve e Pesada",
  tagline: "Seu veículo no Padrão Líder",
  subtitle: "Estética automotiva para linha leve e pesada com experiência, cuidado e padrão de qualidade desde 1992.",
  foundingYear: "1992",
  badge: "Padrão Líder em Carros e Caminhões",
  sustainabilityStatement: "1º Lava Car Autossustentável do Sul do Brasil",
  sustainabilitySlogan: "Sustentabilidade que inspira. Líder que transforma.",
  regulatoryInfo: "Operação regularizada - IAT (Instituto Água e Terra · Paraná)",
  sustainabilityPillars: [
    {
      title: "Sistema de reuso de água",
      description: "Captação, tratamento e reaproveitamento contínuo da água utilizada nas lavações.",
    },
    {
      title: "Energia solar na operação",
      description: "Estrutura abastecida por geração solar fotovoltaica para uma operação mais limpa.",
    },
    {
      title: "Controle de consumo e impacto ambiental",
      description: "Gestão rigorosa de recursos hídricos, efluentes e insumos biodegradáveis.",
    },
    {
      title: "Estrutura adequada para caminhões",
      description: "Pátio e equipamentos dimensionados para atendimento eficiente da linha pesada.",
    },
    {
      title: "Processo padronizado",
      description: "Etapas técnicas definidas para garantir uniformidade e preservação em cada veículo.",
    },
    {
      title: "Operação regularizada - IAT",
      description: "Atuação em conformidade com as normas ambientais vigentes no Estado do Paraná.",
    },
  ],

  // Contato & WhatsApp
  // Número fornecido: +55 42 9844-5194
  whatsappNumber: "554298445194",
  whatsappFormatted: "(42) 9844-5194",
  defaultWhatsAppMessage: "Olá! Gostaria de saber mais sobre os serviços da Lava Car Líder.",

  // Endereço Oficial
  address: {
    street: "Rua Santos Dumont, 391",
    neighborhood: "Centro", // [BAIRRO_AQUI caso diferente]
    city: "Mallet",
    state: "Paraná",
    stateShort: "PR",
    cep: "84571-175",
    country: "Brasil",
    fullAddress: "Rua Santos Dumont, 391 - Mallet - PR, 84571-175",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Santos+Dumont+391+Mallet+PR+84571175",
    // Embed URL para exibição de mapa da região de Mallet / Rua Santos Dumont
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.137351659972!2d-50.771895!3d-25.688175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94efaa4b09ec258b%3A0xc3f6a27e0eeef753!2sR.+Santos+Dumont%2C+391+-+Mallet%2C+PR%2C+84570-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr",
  },

  // Redes Sociais & Loja Online
  store: {
    name: "Líder Auto Pro",
    url: "https://liderautopro.com.br/",
    displayUrl: "liderautopro.com.br",
  },
  social: {
    instagram: {
      handle: "@lavacar lider",
      display: "@lavacarlider",
      url: "https://www.instagram.com/lavacarlider",
    },
  },

  // Placeholders para dados futuros a serem confirmados pelo cliente:
  placeholders: {
    horarioFuncionamento: "[HORARIO_AQUI]", // Ex: Segunda a Sábado - 08:00 às 18:00
    telefoneFixo: "[TELEFONE_AQUI]",
  },
};

/**
 * Função utilitária para gerar links do WhatsApp devidamente codificados
 */
export function buildWhatsAppUrl(customText?: string): string {
  const text = customText || COMPANY_CONFIG.defaultWhatsAppMessage;
  return `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
