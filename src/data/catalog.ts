export type ProductDepartment = "Masculino" | "Feminino" | "Infantil";

export type ProductCategory =
  | "Feminino"
  | "Moda Praia"
  | "Masculino"
  | "Infantil"
  | "Presentes";

export type SizeOption = "PP" | "P" | "M" | "G" | "GG";

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  department: ProductDepartment;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  installments: number;
  badge?: "NOVO" | "OFERTA" | "DESTAQUE";
  image: string;
  alt: string;
  fabric: string;
  fitNote: string;
  description: string;
  colors: ColorVariant[];
  sizes: SizeOption[];
  featured: boolean;
  isNew?: boolean;
  onSale?: boolean;
  topRated?: boolean;
}

export const STORE_CONFIG = {
  name: "Diana Fashion",
  subtitle: "Vivendo o fashion, vestindo qualidade!",
  city: "Ibititá-BA e Região — Fazemos entrega!",
  hours: "Atendimento pelo WhatsApp & Provador",
  whatsappNumber: "5574991578628",
  whatsappDisplay: "(74) 99157-8628",
  email: "atendimento@dianafashion.com.br",
  attendantName: "Equipe Diana Fashion",
  instagramHandle: "@diana.fashion01",
} as const;

export const CATEGORIES: ("Tudo" | ProductCategory)[] = [
  "Tudo",
  "Feminino",
  "Moda Praia",
  "Masculino",
  "Infantil",
  "Presentes",
];

export const ALL_SIZES: SizeOption[] = ["PP", "P", "M", "G", "GG"];

export const PRODUCTS: CatalogProduct[] = [
  {
    id: "biquini-poa-verao",
    sku: "DF-101",
    name: "Biquíni Cortininha Poá & Laço",
    department: "Feminino",
    category: "Moda Praia",
    price: 89.9,
    originalPrice: 119.9,
    installments: 3,
    badge: "DESTAQUE",
    image: "/images/catalogo/beachwear.jpg",
    alt: "Biquíni cortininha estampado com amarração lateral da Diana Fashion",
    fabric: "Suplex poliamida com proteção UV e forro duplo",
    fitNote: "Bojo removível e amarração ajustável",
    description:
      "Conjunto de biquíni campeão de vendas no nosso Provador. Não fica transparente, tem ótimo caimento e toque macio para curtir o sol com conforto.",
    colors: [
      { name: "Poá Preto & Branco", hex: "#222222" },
      { name: "Rosa Listrado", hex: "#D66B92" },
      { name: "Floral Azul", hex: "#3A6EA5" },
    ],
    sizes: ["P", "M", "G"],
    featured: true,
    isNew: true,
    onSale: true,
    topRated: true,
  },
  {
    id: "conjunto-feminino-provador",
    sku: "DF-204",
    name: "Conjunto Boutique Provador",
    department: "Feminino",
    category: "Feminino",
    price: 149.9,
    installments: 4,
    badge: "NOVO",
    image: "/images/catalogo/womenswear.jpg",
    alt: "Conjunto feminino elegante de alfaiataria leve",
    fabric: "Viscose encorpada com toque macio",
    fitNote: "Modelagem acinturada que valoriza a silhueta",
    description:
      "Peça selecionada do nosso destaque Provador. Ideal para cultos, passeios, jantares e eventos em Ibititá e região.",
    colors: [
      { name: "Areia Natural", hex: "#E5DACE" },
      { name: "Lilás Suave", hex: "#B9A0D6" },
      { name: "Preto Clássico", hex: "#1E102B" },
    ],
    sizes: ["PP", "P", "M", "G", "GG"],
    featured: true,
    isNew: true,
    topRated: true,
  },
  {
    id: "camiseta-masculina-premium",
    sku: "DF-302",
    name: "Camiseta Masculina Algodão + Jeans",
    department: "Masculino",
    category: "Masculino",
    price: 79.9,
    originalPrice: 99.9,
    installments: 3,
    badge: "OFERTA",
    image: "/images/catalogo/menswear.jpg",
    alt: "Camiseta masculina básica premium combinada com jeans",
    fabric: "100% Algodão fio 30.1 penteado",
    fitNote: "Corte reto confortável com gola estruturada",
    description:
      "Camiseta masculina com tecido resistente que não encolhe e combina perfeitamente com nossos jeans masculinos.",
    colors: [
      { name: "Vermelho Vivo", hex: "#C83232" },
      { name: "Preto Absoluto", hex: "#161616" },
      { name: "Branco Puro", hex: "#F4F2EE" },
    ],
    sizes: ["P", "M", "G", "GG"],
    featured: true,
    onSale: true,
    topRated: true,
  },
  {
    id: "vestido-infantil-laco",
    sku: "DF-401",
    name: "Vestido Infantil Laço Frontal",
    department: "Infantil",
    category: "Infantil",
    price: 94.9,
    installments: 3,
    badge: "NOVO",
    image: "/images/catalogo/kidswear.jpg",
    alt: "Vestido infantil delicado com laço frontal",
    fabric: "Algodão leve respirável com forro macio",
    fitNote: "Numeração infantil (2 a 10 anos)",
    description:
      "Vestido infantil encantador com detalhe de laço frontal e caimento rodado super confortável para festas e passeios.",
    colors: [
      { name: "Rosa Doce", hex: "#F2A2B8" },
      { name: "Off-White", hex: "#F8F5F0" },
    ],
    sizes: ["PP", "P", "M", "G"],
    featured: true,
    isNew: true,
    topRated: true,
  },
  {
    id: "vestido-midi-vitrine",
    sku: "DF-210",
    name: "Vestido Midi Fluido Elegante",
    department: "Feminino",
    category: "Feminino",
    price: 169.9,
    originalPrice: 199.9,
    installments: 4,
    badge: "OFERTA",
    image: "/images/catalogo/store-display.jpg",
    alt: "Vestido feminino fluido em vitrine da loja",
    fabric: "Crepe leve com caimento fluido",
    fitNote: "Comprimento midi com cintura marcada",
    description:
      "Versátil e elegante para ocasiões especiais. Tecido que não amassa fácil e oferece conforto o dia todo.",
    colors: [
      { name: "Lavanda", hex: "#9E82C4" },
      { name: "Marfim", hex: "#EBE5DA" },
    ],
    sizes: ["P", "M", "G", "GG"],
    featured: true,
    onSale: true,
  },
  {
    id: "conjunto-infantil-passeio",
    sku: "DF-408",
    name: "Conjunto Infantil Passeio & Festa",
    department: "Infantil",
    category: "Infantil",
    price: 89.9,
    installments: 3,
    badge: "NOVO",
    image: "/images/catalogo/kids-party.jpg",
    alt: "Conjunto infantil estiloso para festas e passeios",
    fabric: "Malha tricotada suave ao toque",
    fitNote: "Modelagem soltinha para brincar livremente",
    description:
      "Conjunto coordenado cheio de estilo para os pequenos aproveitarem aniversários e fins de semana.",
    colors: [
      { name: "Lilás & Creme", hex: "#C8B3E6" },
      { name: "Azul Céu", hex: "#95B8D1" },
    ],
    sizes: ["PP", "P", "M", "G"],
    featured: true,
    isNew: true,
  },
  {
    id: "biquini-meia-taca-rosa",
    sku: "DF-108",
    name: "Biquíni Meia-Taça Verão",
    department: "Feminino",
    category: "Moda Praia",
    price: 99.9,
    installments: 3,
    image: "/images/catalogo/beachwear.jpg",
    alt: "Biquíni meia-taça com sustentação reforçada",
    fabric: "Poliamida premium de secagem rápida",
    fitNote: "Sustentação firme e confortável",
    description:
      "Modelagem pensada para oferecer segurança e beleza na praia ou piscina, disponível em várias estampas.",
    colors: [
      { name: "Rosa Chiclete", hex: "#E2709B" },
      { name: "Vinho", hex: "#6B2D48" },
    ],
    sizes: ["M", "G", "GG"],
    featured: false,
    isNew: true,
  },
  {
    id: "cesta-presente-especial",
    sku: "DF-501",
    name: "Cesta Presente Diana Fashion",
    department: "Feminino",
    category: "Presentes",
    price: 159.9,
    installments: 4,
    badge: "DESTAQUE",
    image: "/images/catalogo/hero-fashion.jpg",
    alt: "Cesta presente especial montada com laço e embrulho",
    fabric: "Embalagem artesanal com laço e celofane",
    fitNote: "Personalizável com peças da loja",
    description:
      "Monte sua cesta presente especial para datas comemorativas com entrega em Ibititá-BA e região.",
    colors: [
      { name: "Laço Vermelho & Dourado", hex: "#B92B27" },
      { name: "Laço Roxo & Prata", hex: "#6D28D9" },
    ],
    sizes: ["P", "M", "G"],
    featured: true,
    topRated: true,
  },
];
