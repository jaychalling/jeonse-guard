import { redirect } from 'next/navigation';
import { getCurrentUser, getUserProfile } from '@/app/actions/auth';
import { Header } from '@/components/navigation/Header';
import { PaymentOptions } from '@/components/payment/PaymentOptions';

export const metadata = {
  title: '크레딧 구매 | JeonseGuard',
  description: '분석 크레딧을 구매하여 등기부등본 분석을 계속 이용하세요',
};

export default async function PaymentPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  const profile = await getUserProfile();

  if (!profile) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold">크레딧 구매</h1>
          <p className="text-muted-foreground mt-1">
            분석 크레딧을 구매하여 계속 이용하세요
          </p>
        </div>

        <PaymentOptions userEmail={user.email || ''} />
      </main>
    </div>
  );
}
