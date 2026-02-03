import { redirect } from 'next/navigation';
import { getCurrentUser, getUserProfile } from '@/app/actions/auth';
import { Header } from '@/components/navigation/Header';
import { AnalyzeForm } from '@/components/analyze/AnalyzeForm';
import { CreditDisplay } from '@/components/credits/CreditDisplay';

export const metadata = {
  title: '분석하기 | JeonseGuard',
  description: '등기부등본 분석으로 전세 사기 위험도를 확인하세요',
};

export default async function AnalyzePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  const profile = await getUserProfile();

  if (!profile) {
    redirect('/login');
  }

  const hasFreeTrial = !profile.free_trial_used;
  const credits = profile.credits;
  const canAnalyze = hasFreeTrial || credits > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold">등기부등본 분석</h1>
          <p className="text-muted-foreground mt-1">
            AI가 등기부등본을 분석하여 전세 사기 위험도를 알려드립니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <AnalyzeForm canAnalyze={canAnalyze} />
          </div>
          <div>
            <CreditDisplay hasFreeTrial={hasFreeTrial} credits={credits} />
          </div>
        </div>
      </main>
    </div>
  );
}
