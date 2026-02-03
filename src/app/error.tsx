'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-6 w-6" />
            오류가 발생했습니다
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            요청을 처리하는 중 문제가 발생했습니다.
            {error.message && (
              <span className="block mt-2 text-sm font-mono bg-muted p-2 rounded">
                {error.message}
              </span>
            )}
          </p>

          <div className="flex gap-2">
            <Button onClick={reset} className="flex-1">
              다시 시도
            </Button>
            <Button variant="outline" onClick={() => (window.location.href = '/')} className="flex-1">
              홈으로 이동
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
