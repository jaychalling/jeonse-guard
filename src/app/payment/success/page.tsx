import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-600">
            <CheckCircle className="h-6 w-6" />
            결제가 완료되었습니다
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            크레딧이 계정에 추가되었습니다. 이제 등기부등본 분석을 이용하실 수 있습니다.
          </p>

          <div className="flex gap-2">
            <Button asChild className="flex-1">
              <Link href="/analyze">분석 시작하기</Link>
            </Button>
            <Button variant="outline" asChild className="flex-1">
              <Link href="/dashboard">대시보드</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
