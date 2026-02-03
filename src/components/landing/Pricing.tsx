import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import Link from 'next/link';
import { PAYMENT_PACKAGES } from '@/types/payment';

export function Pricing() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            합리적인 가격
          </h2>
          <p className="text-lg text-muted-foreground">
            필요한 만큼만 구매하세요. 첫 분석은 무료입니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PAYMENT_PACKAGES.map((pkg) => (
            <Card
              key={pkg.type}
              className={`relative ${
                pkg.popular ? 'border-2 border-primary shadow-lg' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-white px-4 py-1">
                    인기
                  </Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{pkg.nameKo}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">
                    ₩{pkg.amount.toLocaleString()}
                  </span>
                  {pkg.discount && (
                    <Badge variant="outline" className="ml-2 bg-green-50 text-green-700 border-green-300">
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
                <Button asChild className="w-full" variant={pkg.popular ? 'default' : 'outline'}>
                  <Link href="/login">선택하기</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
