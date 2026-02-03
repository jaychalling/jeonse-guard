'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Coins, ShoppingCart, Gift } from 'lucide-react';
import Link from 'next/link';

interface CreditDisplayProps {
  hasFreeTrial: boolean;
  credits: number;
  compact?: boolean;
}

export function CreditDisplay({
  hasFreeTrial,
  credits,
  compact = false,
}: CreditDisplayProps) {
  if (compact) {
    return (
      <div className="flex items-center gap-2">
        {hasFreeTrial ? (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
            <Gift className="h-3 w-3 mr-1" />
            무료 체험 가능
          </Badge>
        ) : (
          <Badge variant="outline">
            <Coins className="h-3 w-3 mr-1" />
            {credits}개
          </Badge>
        )}
      </div>
    );
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">분석 크레딧</p>
            <div className="flex items-center gap-2">
              {hasFreeTrial ? (
                <>
                  <Gift className="h-5 w-5 text-green-600" />
                  <span className="text-2xl font-bold">무료 체험</span>
                </>
              ) : (
                <>
                  <Coins className="h-5 w-5 text-yellow-600" />
                  <span className="text-2xl font-bold">{credits}</span>
                  <span className="text-muted-foreground">개</span>
                </>
              )}
            </div>
            {hasFreeTrial && (
              <p className="text-xs text-muted-foreground">
                1회 무료 분석 가능
              </p>
            )}
          </div>

          {!hasFreeTrial && credits === 0 && (
            <Button asChild>
              <Link href="/payment">
                <ShoppingCart className="h-4 w-4 mr-2" />
                구매하기
              </Link>
            </Button>
          )}

          {!hasFreeTrial && credits > 0 && (
            <Button variant="outline" asChild>
              <Link href="/payment">
                <ShoppingCart className="h-4 w-4 mr-2" />
                추가 구매
              </Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
