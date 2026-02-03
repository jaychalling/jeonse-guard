import { Shield } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">JeonseGuard</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              AI 전세 사기 예방 솔루션
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">서비스</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/analyze" className="text-muted-foreground hover:text-primary">
                  분석하기
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-muted-foreground hover:text-primary">
                  대시보드
                </Link>
              </li>
              <li>
                <Link href="/payment" className="text-muted-foreground hover:text-primary">
                  가격
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">법적 고지</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary">
                  개인정보처리방침
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-primary">
                  이용약관
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">고객지원</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>이메일: support@jeonseguard.com</li>
              <li>운영시간: 평일 09:00-18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p className="mb-2">
            ⚠️ 본 서비스는 AI 기반 참고용 정보이며, AI 오분석에 대한 법적 책임은 사용자에게 있습니다.
          </p>
          <p>
            © 2026 JeonseGuard. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
