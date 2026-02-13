
import { Service, BusinessConfig, OrderStatus } from './types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Logo Premium',
    price: 3500,
    deliveryTime: '1 semaine',
    description: 'Conception de logo unique avec présentation professionnelle incluse.',
    category: 'Branding',
    examples: []
  },
  {
    id: 's2',
    name: 'Flyer Standard',
    price: 2000,
    deliveryTime: '2 jours',
    description: 'Flyer attractif pour vos événements ou promotions.',
    category: 'Marketing',
    examples: []
  },
  {
    id: 's3',
    name: 'Flyer Promo',
    price: 1750,
    deliveryTime: '2 jours',
    description: 'Flyer haute qualité à prix réduit.',
    category: 'Marketing',
    examples: []
  },
  {
    id: 's4',
    name: 'Séance Photo (3 photos)',
    price: 2500,
    deliveryTime: '3 jours',
    description: 'Shooting professionnel avec 3 photos retouchées.',
    category: 'Photographie',
    examples: []
  },
  {
    id: 's5',
    name: 'Portrait Digital',
    price: 1250,
    deliveryTime: 'Variable',
    description: 'Retouche portrait artistique.',
    category: 'Photographie',
    examples: []
  },
  {
    id: 's6',
    name: 'Photo Simple',
    price: 1000,
    deliveryTime: 'Variable',
    description: 'Prise de vue et retouche basique.',
    category: 'Photographie',
    examples: []
  },
  {
    id: 's7',
    name: 'Business Card',
    price: 2000,
    deliveryTime: '2 jours',
    description: 'Carte de visite professionnelle recto/verso.',
    category: 'Branding',
    examples: []
  }
];

export const DEFAULT_CONFIG: BusinessConfig = {
  ownerName: 'Ancy Exantus',
  businessName: 'MAGIC GRAFIK',
  monCashNumber: '37 05 95 95',
  monCashName: 'Valdy Exantus',
  paymentLocation: 'Local Radio Exantus FM Jubile',
  profileImage: 'https://picsum.photos/seed/ancy/200/200',
  logo: 'https://picsum.photos/seed/magicgrafik/200/200'
};
