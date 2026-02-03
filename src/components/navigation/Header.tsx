import Link from 'next/link';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserNav } from './UserNav';
import { getCurrentUser, getUserProfile } from '@/app/actions/auth';

export async function Header() {
  const user = await getCurrentUser();
  const profile = user ? await getUserProfile() : null;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">JeonseGuard</span>
          </Link>

          {user && (
            <nav className="hidden md:flex items-center gap-4">
              <Link
                href="/analyze"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                분석하기
              </Link>
              <Link
                href="/dashboard"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                대시보드
              </Link>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-4">
          {user && profile ? (
            <UserNav
              user={{
                email: user.email || '',
                credits: profile.credits,
                freeTrialUsed: profile.free_trial_used,
              }}
            />
          ) : (
            <Button asChild>
              <Link href="/login">로그인</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
