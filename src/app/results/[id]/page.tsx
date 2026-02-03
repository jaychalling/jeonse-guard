import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/app/actions/auth';
import { createClient } from '@/lib/supabase/server';
import { Header } from '@/components/navigation/Header';
import { RiskScore } from '@/components/results/RiskScore';
import { ScoreBreakdown } from '@/components/results/ScoreBreakdown';
import { RiskFactors } from '@/components/results/RiskFactors';
import { PropertyInfo } from '@/components/results/PropertyInfo';
import { Recommendations } from '@/components/results/Recommendations';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: '분석 결과 | JeonseGuard',
  description: '등기부등본 분석 결과',
};

interface ResultsPageProps {
  params: Promise<{ id: string }>;
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { id } = await params;
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  const supabase = await createClient();
  const { data: analysis, error } = await supabase
    .from('analyses')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (error || !analysis) {
    redirect('/dashboard');
  }

  const result = analysis.raw_ai_response as any;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        <div className="flex items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              대시보드로 돌아가기
            </Link>
          </Button>

          <div className="text-sm text-muted-foreground">
            {new Date(analysis.created_at).toLocaleString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <RiskScore score={analysis.risk_score} />

            <ScoreBreakdown breakdown={analysis.score_breakdown} />

            <RiskFactors
              riskFactors={analysis.risk_factors}
              safetyFactors={analysis.safety_factors}
            />

            <Recommendations
              recommendations={analysis.recommendations}
              summary={result.summary}
            />
          </div>

          <div className="space-y-6">
            <PropertyInfo
              propertyInfo={result.propertyInfo}
              ownership={result.ownership}
              mortgages={result.mortgages}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
