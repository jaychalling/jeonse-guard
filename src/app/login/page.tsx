import { LoginForm } from '@/components/auth/LoginForm';
import Link from 'next/link';
import { Shield } from 'lucide-react';

export const metadata = {
  title: '로그인 | JeonseGuard',
  description: 'JeonseGuard 로그인 - 전세 사기 위험도 분석 서비스',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">JeonseGuard</span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">
            안전한 전세 계약을 위한 첫걸음
          </h1>
          <p className="mt-2 text-muted-foreground">
            AI가 등기부등본을 분석하여 전세 사기 위험도를 알려드립니다.
          </p>
        </div>

        <LoginForm />

        <div className="text-center">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary underline"
          >
            ← 홈으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
