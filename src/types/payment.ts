export interface PaymentPackage {
  type: 'single' | '3pack' | '10pack';
  name: string;
  nameKo: string;
  amount: number;
  credits: number;
  description: string;
  popular?: boolean;
  discount?: number;
}

export const PAYMENT_PACKAGES: PaymentPackage[] = [
  {
    type: 'single',
    name: 'Single Analysis',
    nameKo: '1회 분석',
    amount: 4900,
    credits: 1,
    description: '단건 분석',
  },
  {
    type: '3pack',
    name: '3 Analyses',
    nameKo: '3회 분석',
    amount: 12900,
    credits: 3,
    description: '3건 분석 (12% 할인)',
    popular: true,
    discount: 12,
  },
  {
    type: '10pack',
    name: '10 Analyses',
    nameKo: '10회 분석',
    amount: 39000,
    credits: 10,
    description: '10건 분석 (20% 할인)',
    discount: 20,
  },
];

export interface TossPaymentRequest {
  amount: number;
  orderId: string;
  orderName: string;
  customerName?: string;
  customerEmail?: string;
  successUrl: string;
  failUrl: string;
}

export interface TossPaymentResponse {
  paymentKey: string;
  orderId: string;
  amount: number;
  status: string;
}
