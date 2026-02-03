import { redirect } from 'next/navigation';
import { getCurrentUser, getUserProfile } from '@/app/actions/auth';
import { createClient } from '@/lib/supabase/server';
import { Header } from '@/components/navigation/Header';
import { CreditDisplay } from '@/components/credits/CreditDisplay';
import { AnalysisHistory } from '@/components/dashboard/AnalysisHistory';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: '대시보드 | JeonseGuard',
  description: '분석 내역 및 크레딧 관리',
};

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  const profile = await getUserProfile();

  if (!profile) {
    redirect('/login');
  }

  const supabase = await createClient();
  const { data: analyses } = await supabase
    .from('analyses')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">대시보드</h1>
            <p className="text-muted-foreground mt-1">
              분석 내역과 크레딧을 관리하세요
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/analyze">
              <FileText className="mr-2 h-5 w-5" />
              새 분석 시작
            </Link>
          </Button>
        </div>

        <CreditDisplay
          hasFreeTrial={!profile.free_trial_used}
          credits={profile.credits}
        />

        <AnalysisHistory analyses={analyses || []} />
      </main>
    </div>
  );
}
