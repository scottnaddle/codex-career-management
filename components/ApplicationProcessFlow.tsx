import { Card, CardContent } from './ui/card';
import { UserPlus, FileText, Upload, CheckCircle, Award, Briefcase, ChevronRight } from 'lucide-react';

export function ApplicationProcessFlow() {
  const steps = [
    {
      icon: UserPlus,
      title: '회원가입',
      description: '기본 정보 등록',
      color: 'bg-blue-500'
    },
    {
      icon: FileText,
      title: '경력 등록',
      description: '학력 및 경력 입력',
      color: 'bg-green-500'
    },
    {
      icon: Upload,
      title: '서류 제출',
      description: '증빙서류 업로드',
      color: 'bg-yellow-500'
    },
    {
      icon: CheckCircle,
      title: '검증',
      description: '심사 및 확인',
      color: 'bg-purple-500'
    },
    {
      icon: Award,
      title: '인증 발급',
      description: '공식 인증서 발급',
      color: 'bg-pink-500'
    },
    {
      icon: Briefcase,
      title: '프로젝트 매칭',
      description: '전문가 활동',
      color: 'bg-orange-500'
    }
  ];

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="text-center mb-6">
            <h3>인증 신청 절차</h3>
            <p className="text-sm text-muted-foreground">
              간편한 6단계로 전문가 인증을 받으세요
            </p>
          </div>

          {/* Desktop View - Horizontal */}
          <div className="hidden md:flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-center flex-1">
                  <div className="flex flex-col items-center text-center flex-1">
                    <div className={`p-3 rounded-full ${step.color} bg-opacity-10 mb-2`}>
                      <Icon className={`h-6 w-6 ${step.color.replace('bg-', 'text-')}`} />
                    </div>
                    <p className="text-sm mb-1">{step.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0 mx-2" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile View - Vertical */}
          <div className="md:hidden space-y-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <div className={`p-2 rounded-full ${step.color} bg-opacity-10 flex-shrink-0`}>
                    <Icon className={`h-5 w-5 ${step.color.replace('bg-', 'text-')}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                        {index + 1}단계
                      </span>
                      <p className="text-sm">{step.title}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
