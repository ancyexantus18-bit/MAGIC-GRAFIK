
export enum OrderStatus {
  PENDING = 'En attente',
  PAID = 'Payé',
  IN_PROGRESS = 'En cours',
  DELIVERED = 'Livré'
}

export interface Service {
  id: string;
  name: string;
  price: number;
  deliveryTime: string;
  description?: string;
  category: string;
  examples: string[];
}

export interface Client {
  id: string;
  name: string;
  whatsapp: string;
  notes: string;
  createdAt: string;
}

export interface Order {
  id: string;
  clientId: string;
  serviceId: string;
  amount: number;
  status: OrderStatus;
  orderDate: string;
  deliveryDate?: string;
  notes?: string;
}

export interface BusinessConfig {
  ownerName: string;
  businessName: string;
  monCashNumber: string;
  monCashName: string;
  paymentLocation: string;
  profileImage?: string;
  logo?: string;
}

export interface PortfolioItem {
  id: string;
  imageUrl: string;
  category: string;
  title: string;
}
