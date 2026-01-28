
export interface LandDomain {
  id: string;
  code: string;
  location: string;
  area: number;
  areaUnit: 'm2' | 'hectares';
  monthlyPriceUSD: number; // The price per month for 36 months
  description: string;
  image: string;
  coordinates: { x: number; y: number };
  zone: string; // Commune name
}

export type PaymentOperator = 'M-Pesa' | 'Orange Money' | 'Airtel Money';

export interface PurchaseRequest {
  landId: string;
  buyerName: string;
  residenceCommune: string;
  phone: string;
  operator: PaymentOperator;
}

export interface GroundingLink {
  title: string;
  uri: string;
}
