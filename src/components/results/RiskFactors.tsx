'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RiskFactor, SafetyFactor } from '@/types/analysis';
import { AlertTriangle, Shield, Minus } from 'lucide-react';

interface RiskFactorsProps {
  riskFactors: RiskFactor[];
  safetyFactors: SafetyFactor[];
}

export function RiskFactors({ riskFactors, safetyFactors }: RiskFactorsProps) {
  const getSeverityColor = (severity: string) => {
    const colors = {
      critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    };
    return colors[severity as keyof typeof colors] || colors.low;
  };

  return (
    <div className="space-y-4">
      {/* Risk Factors */}
      {riskFactors.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              위험 요소 ({riskFactors.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {riskFactors.map((factor, index) => (
              <div
                key={index}
                className="flex items-start justify-between gap-4 p-3 border rounded-lg"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{factor.type}</h4>
                    <Badge
                      variant="outline"
                      className={getSeverityColor(factor.severity)}
                    >
                      {factor.severity === 'critical'
                        ? '매우 위험'
                        : factor.severity === 'high'
                        ? '위험'
                        : factor.severity === 'medium'
                        ? '주의'
                        : '낮음'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {factor.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className="text-lg font-bold text-red-600">
                    {factor.points}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Safety Factors */}
      {safetyFactors.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-500" />
              안전 요소 ({safetyFactors.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {safetyFactors.map((factor, index) => (
              <div
                key={index}
                className="flex items-start justify-between gap-4 p-3 border rounded-lg"
              >
                <div className="flex-1 space-y-1">
                  <h4 className="font-medium">{factor.type}</h4>
                  <p className="text-sm text-muted-foreground">
                    {factor.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className="text-lg font-bold text-green-600">
                    +{factor.points}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* No factors */}
      {riskFactors.length === 0 && safetyFactors.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center gap-2 p-8 text-muted-foreground">
            <Minus className="h-5 w-5" />
            <p>특별한 위험 요소나 안전 요소가 발견되지 않았습니다.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
