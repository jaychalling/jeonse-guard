import { Upload, Cpu, FileText } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: '등기부등본 업로드',
    description:
      '정부24에서 발급받은 등기부등본을 업로드하세요. JPG, PNG, PDF 형식을 지원합니다.',
  },
  {
    icon: Cpu,
    title: 'AI 자동 분석',
    description:
      'Claude AI가 등기부등본을 분석하여 소유권, 근저당, 압류 등 중요 정보를 추출합니다.',
  },
  {
    icon: FileText,
    title: '결과 확인',
    description:
      '30초 후 위험도 점수와 상세 분석 결과를 확인하고 안전한 계약을 진행하세요.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            어떻게 사용하나요?
          </h2>
          <p className="text-lg text-muted-foreground">
            단 3단계로 전세 사기 위험도를 확인할 수 있습니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>
                    <div className="p-6 bg-background rounded-full border-2 border-primary">
                      <Icon className="h-12 w-12 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-primary/30">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-primary/30" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
