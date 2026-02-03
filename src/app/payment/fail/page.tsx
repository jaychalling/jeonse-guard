import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { XCircle } from 'lucide-react';
import Link from 'next/link';

export default function PaymentFailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <XCircle className="h-6 w-6" />
            결제에 실패했습니다
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            결제 처리 중 문제가 발생했습니다. 다시 시도해주시거나 다른 결제 수단을 이용해주세요.
          </p>

          <div className="flex gap-2">
            <Button asChild className="flex-1">
              <Link href="/payment">다시 시도</Link>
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
