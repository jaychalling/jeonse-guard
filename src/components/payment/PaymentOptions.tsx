'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Check } from 'lucide-react';
import { PAYMENT_PACKAGES } from '@/types/payment';
import { requestTossPayment, generateOrderId } from '@/lib/payment/toss';
import { toast } from 'sonner';

interface PaymentOptionsProps {
  userEmail: string;
}

export function PaymentOptions({ userEmail }: PaymentOptionsProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handlePayment = async (packageType: 'single' | '3pack' | '10pack') => {
    setLoading(packageType);

    try {
      const pkg = PAYMENT_PACKAGES.find((p) => p.type === packageType);
      if (!pkg) {
        throw new Error('결제 패키지를 찾을 수 없습니다.');
      }

      const orderId = generateOrderId();

      await requestTossPayment({
        amount: pkg.amount,
        orderId,
        orderName: pkg.nameKo,
        customerEmail: userEmail,
      });
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(
        error instanceof Error ? error.message : '결제 요청 중 오류가 발생했습니다.'
      );
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {PAYMENT_PACKAGES.map((pkg) => (
        <Card
          key={pkg.type}
          className={`relative ${
            pkg.popular ? 'border-2 border-primary shadow-lg' : ''
          }`}
        >
          {pkg.popular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge className="bg-primary text-white px-4 py-1">인기</Badge>
            </div>
          )}
          <CardHeader>
            <CardTitle className="text-2xl">{pkg.nameKo}</CardTitle>
            <div className="mt-4">
              <span className="text-4xl font-bold">
                ₩{pkg.amount.toLocaleString()}
              </span>
              {pkg.discount && (
                <Badge
                  variant="outline"
                  className="ml-2 bg-green-50 text-green-700 border-green-300"
                >
                  {pkg.discount}% 할인
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground">{pkg.description}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>{pkg.credits}회 분석</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>상세 위험도 분석</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>분석 결과 저장</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span>개인정보 즉시 삭제</span>
              </li>
            </ul>

            <Button
              className="w-full"
              variant={pkg.popular ? 'default' : 'outline'}
              onClick={() => handlePayment(pkg.type)}
              disabled={loading !== null}
            >
              {loading === pkg.type ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  처리 중...
                </>
              ) : (
                '구매하기'
              )}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
