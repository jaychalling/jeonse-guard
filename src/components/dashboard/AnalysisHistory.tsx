'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, ExternalLink, Clock } from 'lucide-react';
import Link from 'next/link';
import { getRiskLevel, getRiskLevelKo, getRiskLevelBadgeColor } from '@/utils/scoring';

interface Analysis {
  id: string;
  risk_score: number;
  created_at: string;
  status: string;
  is_free_trial: boolean;
}

interface AnalysisHistoryProps {
  analyses: Analysis[];
}

export function AnalysisHistory({ analyses }: AnalysisHistoryProps) {
  if (analyses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>분석 내역</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-semibold text-lg mb-2">아직 분석 내역이 없습니다</h3>
            <p className="text-sm text-muted-foreground mb-4">
              첫 번째 등기부등본 분석을 시작해보세요
            </p>
            <Button asChild>
              <Link href="/analyze">분석 시작하기</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>분석 내역 ({analyses.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {analyses.map((analysis) => {
            const riskLevel = getRiskLevel(analysis.risk_score);
            const riskLevelKo = getRiskLevelKo(riskLevel);
            const badgeColor = getRiskLevelBadgeColor(riskLevel);

            return (
              <div
                key={analysis.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={badgeColor}>
                      {riskLevelKo}
                    </Badge>
                    <span className="font-bold text-lg">{analysis.risk_score}점</span>
                    {analysis.is_free_trial && (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                        무료 체험
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>
                      {new Date(analysis.created_at).toLocaleString('ko-KR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>

                <Button variant="outline" asChild>
                  <Link href={`/results/${analysis.id}`}>
                    결과 보기
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
