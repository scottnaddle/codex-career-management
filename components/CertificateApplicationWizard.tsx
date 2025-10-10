import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { 
  UserPlus, 
  FileText, 
  Upload, 
  CheckCircle, 
  Award,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';
import { DocumentType } from '../types';

interface CertificateApplicationWizardProps {
  onComplete?: () => void;
  onCancel?: () => void;
}

export function CertificateApplicationWizard({ onComplete, onCancel }: CertificateApplicationWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // 기본정보
    name: '',
    email: '',
    phone: '',
    
    // 경력정보
    requestedLevel: '',
    requestedFields: [] as string[],
    education: '',
    experience: '',
    yearsOfExperience: '',
    
    // 서류
    documents: {
      education: null as File | null,
      experience: null as File | null,
      qualification: null as File | null,
      language: null as File | null,
      recommendation: null as File | null
    },
    
    // 동의
    termsAgreed: false,
    privacyAgreed: false
  });

  const steps = [
    {
      id: 0,
      title: '기본 정보',
      icon: UserPlus,
      description: '신청자 기본 정보를 입력하세요'
    },
    {
      id: 1,
      title: '경력 등록',
      icon: FileText,
      description: '학력 및 경력 정보를 등록하세요'
    },
    {
      id: 2,
      title: '서류 제출',
      icon: Upload,
      description: '증빙 서류를 업로드하세요'
    },
    {
      id: 3,
      title: '검증 대기',
      icon: CheckCircle,
      description: '제출 완료 및 검증 대기'
    }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = () => {
    if (currentStep === 0 && (!formData.name || !formData.email || !formData.phone)) {
      toast.error('필수 항목을 모두 입력해주세요');
      return;
    }
    
    if (currentStep === 1 && (!formData.requestedLevel || formData.requestedFields.length === 0)) {
      toast.error('등급과 전문분야를 선택해주세요');
      return;
    }

    if (currentStep === 2 && (!formData.documents.education || !formData.documents.experience)) {
      toast.error('필수 서류를 업로드해주세요');
      return;
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    if (!formData.termsAgreed || !formData.privacyAgreed) {
      toast.error('약관에 동의해주세요');
      return;
    }

    toast.success('인증서 신청이 완료되었습니다');
    onComplete?.();
  };

  const handleFileUpload = (type: DocumentType, file: File | null) => {
    setFormData(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [type]: file
      }
    }));
    if (file) {
      toast.success(`${file.name} 파일이 업로드되었습니다`);
    }
  };

  const toggleField = (field: string) => {
    setFormData(prev => ({
      ...prev,
      requestedFields: prev.requestedFields.includes(field)
        ? prev.requestedFields.filter(f => f !== field)
        : [...prev.requestedFields, field]
    }));
  };

  return (
    <div className="space-y-6">
      {/* 진행 상황 표시 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span>신청 진행률</span>
          <span className="text-primary">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} />
        
        {/* 단계 표시 */}
        <div className="grid grid-cols-4 gap-2">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            
            return (
              <div
                key={step.id}
                className={`flex flex-col items-center text-center gap-2 p-3 rounded-lg transition-colors ${
                  isCompleted ? 'bg-green-50 dark:bg-green-950/20' :
                  isCurrent ? 'bg-primary/10' :
                  'bg-muted/50'
                }`}
              >
                <div className={`p-2 rounded-full ${
                  isCompleted ? 'bg-green-500' :
                  isCurrent ? 'bg-primary' :
                  'bg-muted-foreground/20'
                }`}>
                  <Icon className={`h-4 w-4 ${
                    isCompleted || isCurrent ? 'text-white' : 'text-muted-foreground'
                  }`} />
                </div>
                <div>
                  <p className={`text-xs ${
                    isCurrent ? 'text-primary' :
                    isCompleted ? 'text-green-600 dark:text-green-400' :
                    'text-muted-foreground'
                  }`}>
                    {step.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 단계별 콘텐츠 */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              {(() => {
                const Icon = steps[currentStep].icon;
                return <Icon className="h-6 w-6 text-primary" />;
              })()}
            </div>
            <div>
              <h3>{steps[currentStep].title}</h3>
              <p className="text-sm text-muted-foreground">
                {steps[currentStep].description}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 0: 기본 정보 */}
          {currentStep === 0 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">이름 *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="홍길동"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">이메일 *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="example@email.com"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">연락처 *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="010-1234-5678"
                />
              </div>
            </div>
          )}

          {/* Step 1: 경력 등록 */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="level">신청 등급 *</Label>
                <Select
                  value={formData.requestedLevel}
                  onValueChange={(value) => setFormData({...formData, requestedLevel: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="등급 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">초급</SelectItem>
                    <SelectItem value="intermediate">중급</SelectItem>
                    <SelectItem value="advanced">고급</SelectItem>
                    <SelectItem value="expert">전문가</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>전문 분야 * (중복 선택 가능)</Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'education', label: '교육' },
                    { value: 'health', label: '보건' },
                    { value: 'environment', label: '환경' },
                    { value: 'infrastructure', label: '인프라' },
                    { value: 'governance', label: '거버넌스' },
                    { value: 'agriculture', label: '농업' }
                  ].map(field => (
                    <div
                      key={field.value}
                      onClick={() => toggleField(field.value)}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        formData.requestedFields.includes(field.value)
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`h-4 w-4 rounded border-2 flex items-center justify-center ${
                          formData.requestedFields.includes(field.value)
                            ? 'bg-primary border-primary'
                            : 'border-muted-foreground'
                        }`}>
                          {formData.requestedFields.includes(field.value) && (
                            <CheckCircle className="h-3 w-3 text-white" />
                          )}
                        </div>
                        <span className="text-sm">{field.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="education">최종 학력</Label>
                <Input
                  id="education"
                  value={formData.education}
                  onChange={(e) => setFormData({...formData, education: e.target.value})}
                  placeholder="예: 서울대학교 국제개발학 박사"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">주요 경력</Label>
                <Textarea
                  id="experience"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  placeholder="주요 경력 사항을 간략히 작성해주세요"
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="yearsOfExperience">총 경력 기간 (년)</Label>
                <Input
                  id="yearsOfExperience"
                  type="number"
                  value={formData.yearsOfExperience}
                  onChange={(e) => setFormData({...formData, yearsOfExperience: e.target.value})}
                  placeholder="예: 10"
                />
              </div>
            </div>
          )}

          {/* Step 2: 서류 제출 */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <p className="text-sm text-blue-900 dark:text-blue-100">
                  <strong>필수 서류:</strong> 학력증명서, 경력증명서<br />
                  <strong>선택 서류:</strong> 자격증, 언어능력증명서, 추천서<br />
                  <strong>파일 형식:</strong> PDF, JPG, PNG (최대 10MB)
                </p>
              </div>

              {[
                { type: 'education' as DocumentType, label: '학력증명서', required: true },
                { type: 'experience' as DocumentType, label: '경력증명서', required: true },
                { type: 'qualification' as DocumentType, label: '자격증', required: false },
                { type: 'language' as DocumentType, label: '언어능력증명서', required: false },
                { type: 'recommendation' as DocumentType, label: '추천서', required: false }
              ].map(doc => (
                <div key={doc.type} className="space-y-2">
                  <Label htmlFor={doc.type}>
                    {doc.label} {doc.required && <span className="text-destructive">*</span>}
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id={doc.type}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileUpload(doc.type, e.target.files?.[0] || null)}
                      className="flex-1"
                    />
                    {formData.documents[doc.type] && (
                      <Badge variant="outline" className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                        업로드됨
                      </Badge>
                    )}
                  </div>
                  {formData.documents[doc.type] && (
                    <p className="text-xs text-muted-foreground">
                      {formData.documents[doc.type]?.name}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Step 3: 검증 대기 */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center py-8">
                <div className="inline-flex p-4 bg-green-100 dark:bg-green-950/20 rounded-full mb-4">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="mb-2">신청이 완료되었습니다!</h3>
                <p className="text-muted-foreground">
                  제출하신 서류를 검토 중입니다
                </p>
              </div>

              <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
                <h4>제출 정보 확인</h4>
                <div className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">이름:</span>
                    <span>{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">이메일:</span>
                    <span>{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">신청 등급:</span>
                    <Badge>
                      {formData.requestedLevel === 'beginner' ? '초급' :
                       formData.requestedLevel === 'intermediate' ? '중급' :
                       formData.requestedLevel === 'advanced' ? '고급' : '전문가'}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">전문 분야:</span>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {formData.requestedFields.map(field => (
                        <Badge key={field} variant="outline" className="text-xs">
                          {field === 'education' ? '교육' :
                           field === 'health' ? '보건' :
                           field === 'environment' ? '환경' :
                           field === 'infrastructure' ? '인프라' :
                           field === 'governance' ? '거버넌스' : '농업'}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">제출 서류:</span>
                    <span>
                      {Object.values(formData.documents).filter(d => d !== null).length}건
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Checkbox
                    id="terms"
                    checked={formData.termsAgreed}
                    onCheckedChange={(checked) => 
                      setFormData({...formData, termsAgreed: checked as boolean})
                    }
                  />
                  <label htmlFor="terms" className="text-sm cursor-pointer">
                    이용약관에 동의합니다 (필수)
                  </label>
                </div>
                <div className="flex items-start gap-2">
                  <Checkbox
                    id="privacy"
                    checked={formData.privacyAgreed}
                    onCheckedChange={(checked) => 
                      setFormData({...formData, privacyAgreed: checked as boolean})
                    }
                  />
                  <label htmlFor="privacy" className="text-sm cursor-pointer">
                    개인정보 처리방침에 동의합니다 (필수)
                  </label>
                </div>
              </div>

              <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                <p className="text-sm text-yellow-900 dark:text-yellow-100">
                  <strong>다음 단계:</strong><br />
                  1. 서류 검증 (3-5 영업일)<br />
                  2. 결제 안내 이메일 발송<br />
                  3. 결제 완료 후 인증서 발급 (1-2 영업일)
                </p>
              </div>
            </div>
          )}

          {/* 네비게이션 버튼 */}
          <div className="flex gap-3 pt-4 border-t">
            {currentStep > 0 && currentStep < steps.length - 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" />
                이전
              </Button>
            )}
            {currentStep < steps.length - 1 ? (
              <Button onClick={handleNext} className="flex-1">
                다음
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit} 
                className="flex-1"
                disabled={!formData.termsAgreed || !formData.privacyAgreed}
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                신청 완료
              </Button>
            )}
          </div>

          {onCancel && currentStep === 0 && (
            <Button variant="ghost" onClick={onCancel} className="w-full">
              취소
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
