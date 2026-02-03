'use client';

import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  getRiskLevel,
  getRiskLevelKo,
  getRiskLevelColor,
  getRiskLevelBadgeColor,
} from '@/utils/scoring';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';

interface RiskScoreProps {
  score: number;
}

export function RiskScore({ score }: RiskScoreProps) {
  const riskLevel = getRiskLevel(score);
  const riskLevelKo = getRiskLevelKo(riskLevel);
  const riskLevelColor = getRiskLevelColor(riskLevel);

  const getIcon = () => {
    if (riskLevel === 'safe') return <CheckCircle className="h-12 w-12" />;
    if (riskLevel === 'caution') return <AlertCircle className="h-12 w-12" />;
    return <AlertTriangle className="h-12 w-12" />;
  };

  const getDescription = () => {
    if (riskLevel === 'safe') {
      return '비교적 안전한 전세 계약이 가능한 부동산입니다.';
    }
    if (riskLevel === 'caution') {
      return '주의가 필요한 부동산입니다. 추가 확인을 권장합니다.';
    }
    return '위험도가 높은 부동산입니다. 계약을 재고하시기 바랍니다.';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>전세 사기 위험도</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={riskLevelColor}>{getIcon()}</div>
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-3">
              <span className={`text-5xl font-bold ${riskLevelColor}`}>
                {score}
              </span>
              <span className="text-muted-foreground text-lg">/  100</span>
            </div>
            <Badge
              variant="outline"
              className={`text-lg px-4 py-1 ${getRiskLevelBadgeColor(riskLevel)}`}
            >
              {riskLevelKo}
            </Badge>
          </div>
          <p className="text-muted-foreground">{getDescription()}</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-green-600">안전</span>
            <span className="text-yellow-600">주의</span>
            <span className="text-red-600">위험</span>
          </div>
          <Progress value={score} className="h-3" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0</span>
            <span>30</span>
            <span>60</span>
            <span>100</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
