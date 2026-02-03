'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScoreBreakdown as ScoreBreakdownType } from '@/types/analysis';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';

interface ScoreBreakdownProps {
  breakdown: ScoreBreakdownType;
}

export function ScoreBreakdown({ breakdown }: ScoreBreakdownProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>점수 계산 상세</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between py-3 border-b">
          <div className="flex items-center gap-2">
            <Minus className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">기준 점수</span>
          </div>
          <span className="text-lg font-semibold">{breakdown.baseline}</span>
        </div>

        <div className="flex items-center justify-between py-3 border-b">
          <div className="flex items-center gap-2">
            <ArrowUp className="h-4 w-4 text-red-500" />
            <span className="font-medium">위험 요소 차감</span>
          </div>
          <span className="text-lg font-semibold text-red-600">
            {breakdown.riskDeductions}
          </span>
        </div>

        <div className="flex items-center justify-between py-3 border-b">
          <div className="flex items-center gap-2">
            <ArrowDown className="h-4 w-4 text-green-500" />
            <span className="font-medium">안전 요소 가산</span>
          </div>
          <span className="text-lg font-semibold text-green-600">
            +{breakdown.safetyAdditions}
          </span>
        </div>

        <div className="flex items-center justify-between py-3 pt-4 border-t-2">
          <span className="font-bold text-lg">최종 위험도</span>
          <span className="text-2xl font-bold">{breakdown.finalScore}</span>
        </div>

        <div className="text-xs text-muted-foreground bg-muted p-3 rounded-md">
          <p>
            최종 위험도 = 기준 점수 (50) + 위험 요소 차감 + 안전 요소 가산
          </p>
          <p className="mt-1">
            점수 범위: 0 (안전) ~ 100 (매우 위험)
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
