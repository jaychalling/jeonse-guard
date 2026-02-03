import { PAYMENT_PACKAGES } from '@/types/payment';

export function generateOrderId(): string {
  return `ORDER_${Date.now()}_${Math.random().toString(36).substring(7)}`;
}

export function getPackageByType(type: 'single' | '3pack' | '10pack') {
  return PAYMENT_PACKAGES.find((pkg) => pkg.type === type);
}

export async function requestTossPayment(params: {
  amount: number;
  orderId: string;
  orderName: string;
  customerEmail?: string;
  customerName?: string;
}) {
  const { amount, orderId, orderName, customerEmail, customerName } = params;

  // Load Toss Payments SDK
  const tossPayments = await loadTossPaymentsSDK();

  if (!tossPayments) {
    throw new Error('Toss Payments SDK를 불러올 수 없습니다.');
  }

  // Request payment
  await tossPayments.requestPayment('카드', {
    amount,
    orderId,
    orderName,
    customerEmail,
    customerName,
    successUrl: `${window.location.origin}/payment/success`,
    failUrl: `${window.location.origin}/payment/fail`,
  });
}

async function loadTossPaymentsSDK() {
  if (typeof window === 'undefined') {
    return null;
  }

  // Check if script is already loaded
  if ((window as any).TossPayments) {
    return (window as any).TossPayments(
      process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY
    );
  }

  // Load script
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://js.tosspayments.com/v1/payment';
    script.async = true;
    script.onload = () => {
      const TossPayments = (window as any).TossPayments;
      if (TossPayments) {
        resolve(TossPayments(process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY));
      } else {
        reject(new Error('TossPayments SDK 로드 실패'));
      }
    };
    script.onerror = () => reject(new Error('TossPayments SDK 로드 실패'));
    document.head.appendChild(script);
  });
}

export async function verifyPayment(params: {
  paymentKey: string;
  orderId: string;
  amount: number;
}) {
  const response = await fetch(
    'https://api.tosspayments.com/v1/payments/confirm',
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(
          `${process.env.TOSS_SECRET_KEY}:`
        ).toString('base64')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || '결제 검증에 실패했습니다.');
  }

  return await response.json();
}
