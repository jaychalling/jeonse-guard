'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

interface RecommendationsProps {
  recommendations: string[];
  summary: string;
}

export function Recommendations({
  recommendations,
  summary,
}: RecommendationsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          AI 분석 요약 및 권장사항
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm leading-relaxed">{summary}</p>
        </div>

        {recommendations.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm">권장사항:</h4>
            <ul className="space-y-2">
              {recommendations.map((recommendation, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="flex-shrink-0 mt-1">•</span>
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="text-xs text-muted-foreground bg-yellow-50 dark:bg-yellow-950 p-3 rounded-md border border-yellow-200 dark:border-yellow-800">
          <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">
            ⚠️ 법적 면책 조항
          </p>
          <p className="text-yellow-700 dark:text-yellow-300">
            본 분석은 AI 기반 참고용 정보이며, AI 오분석에 대한 법적 책임은
            사용자에게 있습니다. 실제 계약 전 반드시 법무사 또는 변호사와
            상담하시기 바랍니다.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
