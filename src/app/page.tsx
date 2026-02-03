import { Header } from '@/components/navigation/Header';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Pricing } from '@/components/landing/Pricing';
import { Footer } from '@/components/landing/Footer';

export const metadata = {
  title: 'JeonseGuard | AI 전세 사기 위험도 분석 서비스',
  description: 'AI가 등기부등본을 분석하여 전세 사기 위험도를 평가합니다. 30초 만에 부동산 안전성을 확인하고 안전한 전세 계약을 진행하세요. 무료 체험 제공.',
  keywords: '전세사기, 전세사기 확인, 등기부등본 분석, 전세 위험도, 부동산 안전, AI 분석, 전세 계약',
  openGraph: {
    title: 'JeonseGuard | AI 전세 사기 위험도 분석',
    description: 'AI가 등기부등본을 분석하여 전세 사기 위험도를 알려드립니다',
    type: 'website',
    locale: 'ko_KR',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <Footer />
    </div>
  );
}
