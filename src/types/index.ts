export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  category: "comercial" | "detalhada" | "higienizacao" | "polimentos" | "motos" | "adicionais";
  iconName: "sparkles" | "shield" | "truck" | "droplets" | "disc" | "car" | "wind" | "bike" | "plus";
}

export interface CommercialWashPackage {
  id: string;
  name: string;
  version: string;
  subtitle?: string;
  features: string[];
  highlightFeature?: string;
  prices: {
    carro: string;
    suv: string;
    caminhonete: string;
  };
  note: string;
}

export interface DetailedWashPackage {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  features: string[];
  highlightFeatures?: string[];
  prices: {
    carro: string;
    suv: string;
    caminhonete: string;
  };
  note?: string;
}

export interface MotoWashPackage {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  features: string[];
  price: string;
  note?: string;
}

export interface AdditionalServiceItem {
  id: string;
  name: string;
  price: string;
  note?: string;
  category: 'adicionais' | 'cuidados-internos' | 'lavacao-externa';
  categoryLabel: string;
}

export interface DifferentialItem {
  id: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "todos" | "carros" | "caminhoes" | "detalhamento";
  categoryLabel: string;
  imageSrc: string;
  altText: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  clientNamePlaceholder: string;
  vehicleType: string;
  quotePlaceholder: string;
  rating: number;
  datePlaceholder: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}
