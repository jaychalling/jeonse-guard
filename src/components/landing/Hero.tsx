import { Button } from '@/components/ui/button';
import { Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
            <Shield className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">AI 전세 사기 예방 솔루션</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            등기부등본 AI 분석으로
            <br />
            <span className="text-primary">전세 사기 위험도</span>를 확인하세요
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Claude AI가 등기부등본을 분석하여 전세 사기 위험 요소를 찾아냅니다.
            <br />
            30초 만에 부동산 안전성을 확인하고 안전한 계약을 진행하세요.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link href="/login">
                무료로 시작하기
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link href="#how-it-works">사용 방법 보기</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full" />
              <span>1회 무료 체험</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full" />
              <span>30초 분석</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full" />
              <span>개인정보 즉시 삭제</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
