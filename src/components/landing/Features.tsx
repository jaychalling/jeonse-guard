import { Card, CardContent } from '@/components/ui/card';
import {
  Shield,
  Zap,
  Lock,
  FileSearch,
  TrendingUp,
  CheckCircle,
} from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'AI 위험도 분석',
    description:
      'Claude Sonnet 4 AI가 등기부등본을 정밀 분석하여 전세 사기 위험도를 0-100점으로 평가합니다.',
  },
  {
    icon: Zap,
    title: '30초 빠른 분석',
    description:
      '복잡한 등기부등본도 30초 이내에 분석 완료. 즉시 결과를 확인하고 의사결정에 활용하세요.',
  },
  {
    icon: FileSearch,
    title: '상세한 위험 요소 추출',
    description:
      '압류, 경매, 개인 근저당 등 위험 요소를 자동으로 감지하고 점수로 환산하여 보여드립니다.',
  },
  {
    icon: TrendingUp,
    title: '투명한 점수 계산',
    description:
      '기준 점수 50점에서 시작하여 위험/안전 요소별 점수 가감 내역을 투명하게 공개합니다.',
  },
  {
    icon: Lock,
    title: '개인정보 즉시 삭제',
    description:
      '분석 완료 후 개인정보는 즉시 삭제됩니다. 안전하고 신뢰할 수 있는 서비스입니다.',
  },
  {
    icon: CheckCircle,
    title: '실행 가능한 권장사항',
    description:
      '분석 결과에 따른 구체적인 행동 지침과 전문가 상담 권장사항을 제공합니다.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            왜 JeonseGuard인가?
          </h2>
          <p className="text-lg text-muted-foreground">
            AI 기술로 전세 사기를 예방하고 안전한 거래를 돕습니다
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-start space-y-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-bold text-lg">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
