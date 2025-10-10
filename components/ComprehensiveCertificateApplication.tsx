import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Plus, 
  Trash2, 
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  Trophy,
  FileText,
  Save,
  Send
} from 'lucide-react';
import { toast } from 'sonner';

interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  country: string;
}

interface TechnicalExperience {
  id: string;
  projectName: string;
  role: string;
  organization: string;
  startDate: string;
  endDate: string;
  description: string;
  technologies: string;
}

interface Education {
  id: string;
  degree: string;
  institution: string;
  major: string;
  graduationDate: string;
  country: string;
}

interface Qualification {
  id: string;
  name: string;
  issuingOrganization: string;
  issueDate: string;
  expiryDate: string;
  licenseNumber: string;
}

interface Training {
  id: string;
  programName: string;
  institution: string;
  startDate: string;
  endDate: string;
  hours: string;
  description: string;
}

interface Honor {
  id: string;
  awardName: string;
  issuingOrganization: string;
  awardDate: string;
  description: string;
}

interface ComprehensiveCertificateApplicationProps {
  onComplete?: () => void;
  onCancel?: () => void;
}

export function ComprehensiveCertificateApplication({ onComplete, onCancel }: ComprehensiveCertificateApplicationProps) {
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([
    {
      id: '1',
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      country: ''
    }
  ]);

  const [technicalExperiences, setTechnicalExperiences] = useState<TechnicalExperience[]>([
    {
      id: '1',
      projectName: '',
      role: '',
      organization: '',
      startDate: '',
      endDate: '',
      description: '',
      technologies: ''
    }
  ]);

  const [educations, setEducations] = useState<Education[]>([
    {
      id: '1',
      degree: '',
      institution: '',
      major: '',
      graduationDate: '',
      country: ''
    }
  ]);

  const [qualifications, setQualifications] = useState<Qualification[]>([
    {
      id: '1',
      name: '',
      issuingOrganization: '',
      issueDate: '',
      expiryDate: '',
      licenseNumber: ''
    }
  ]);

  const [trainings, setTrainings] = useState<Training[]>([
    {
      id: '1',
      programName: '',
      institution: '',
      startDate: '',
      endDate: '',
      hours: '',
      description: ''
    }
  ]);

  const [honors, setHonors] = useState<Honor[]>([
    {
      id: '1',
      awardName: '',
      issuingOrganization: '',
      awardDate: '',
      description: ''
    }
  ]);

  const [requestedLevel, setRequestedLevel] = useState('');
  const [requestedFields, setRequestedFields] = useState<string[]>([]);

  // 근무경력 관리
  const addWorkExperience = () => {
    setWorkExperiences([...workExperiences, {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      country: ''
    }]);
  };

  const removeWorkExperience = (id: string) => {
    if (workExperiences.length > 1) {
      setWorkExperiences(workExperiences.filter(exp => exp.id !== id));
    }
  };

  const updateWorkExperience = (id: string, field: keyof WorkExperience, value: string) => {
    setWorkExperiences(workExperiences.map(exp =>
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  // 기술경력 관리
  const addTechnicalExperience = () => {
    setTechnicalExperiences([...technicalExperiences, {
      id: Date.now().toString(),
      projectName: '',
      role: '',
      organization: '',
      startDate: '',
      endDate: '',
      description: '',
      technologies: ''
    }]);
  };

  const removeTechnicalExperience = (id: string) => {
    if (technicalExperiences.length > 1) {
      setTechnicalExperiences(technicalExperiences.filter(exp => exp.id !== id));
    }
  };

  const updateTechnicalExperience = (id: string, field: keyof TechnicalExperience, value: string) => {
    setTechnicalExperiences(technicalExperiences.map(exp =>
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  // 학력 관리
  const addEducation = () => {
    setEducations([...educations, {
      id: Date.now().toString(),
      degree: '',
      institution: '',
      major: '',
      graduationDate: '',
      country: ''
    }]);
  };

  const removeEducation = (id: string) => {
    if (educations.length > 1) {
      setEducations(educations.filter(edu => edu.id !== id));
    }
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducations(educations.map(edu =>
      edu.id === id ? { ...edu, [field]: value } : edu
    ));
  };

  // 자격증 관리
  const addQualification = () => {
    setQualifications([...qualifications, {
      id: Date.now().toString(),
      name: '',
      issuingOrganization: '',
      issueDate: '',
      expiryDate: '',
      licenseNumber: ''
    }]);
  };

  const removeQualification = (id: string) => {
    if (qualifications.length > 1) {
      setQualifications(qualifications.filter(qual => qual.id !== id));
    }
  };

  const updateQualification = (id: string, field: keyof Qualification, value: string) => {
    setQualifications(qualifications.map(qual =>
      qual.id === id ? { ...qual, [field]: value } : qual
    ));
  };

  // 교육 관리
  const addTraining = () => {
    setTrainings([...trainings, {
      id: Date.now().toString(),
      programName: '',
      institution: '',
      startDate: '',
      endDate: '',
      hours: '',
      description: ''
    }]);
  };

  const removeTraining = (id: string) => {
    if (trainings.length > 1) {
      setTrainings(trainings.filter(train => train.id !== id));
    }
  };

  const updateTraining = (id: string, field: keyof Training, value: string) => {
    setTrainings(trainings.map(train =>
      train.id === id ? { ...train, [field]: value } : train
    ));
  };

  // 상훈 관리
  const addHonor = () => {
    setHonors([...honors, {
      id: Date.now().toString(),
      awardName: '',
      issuingOrganization: '',
      awardDate: '',
      description: ''
    }]);
  };

  const removeHonor = (id: string) => {
    if (honors.length > 1) {
      setHonors(honors.filter(honor => honor.id !== id));
    }
  };

  const updateHonor = (id: string, field: keyof Honor, value: string) => {
    setHonors(honors.map(honor =>
      honor.id === id ? { ...honor, [field]: value } : honor
    ));
  };

  const toggleField = (field: string) => {
    setRequestedFields(prev =>
      prev.includes(field)
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const handleSaveDraft = () => {
    toast.success('임시저장되었습니다');
  };

  const handleSubmit = () => {
    if (!requestedLevel || requestedFields.length === 0) {
      toast.error('신청 등급과 전문분야를 선택해주세요');
      return;
    }

    toast.success('인증서 신청이 완료되었습니다');
    onComplete?.();
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 -mx-6 -mt-6 px-6 py-6 mb-6 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="mb-2">인증서 신청서</h2>
            <p className="text-sm text-muted-foreground">
              전문가 인증을 위해 경력 정보를 상세히 작성해주세요
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSaveDraft}>
              <Save className="mr-2 h-4 w-4" />
              임시저장
            </Button>
            <Button onClick={handleSubmit}>
              <Send className="mr-2 h-4 w-4" />
              제출하기
            </Button>
          </div>
        </div>
      </div>

      {/* 신청 등급 및 전문분야 */}
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardHeader className="bg-primary/10">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <div>
              <h3>신청 정보</h3>
              <p className="text-xs text-muted-foreground mt-1">
                신청할 인증 등급과 전문 분야를 선택해주세요
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="space-y-2">
            <Label htmlFor="level">신청 등급 *</Label>
            <Select value={requestedLevel} onValueChange={setRequestedLevel}>
              <SelectTrigger>
                <SelectValue placeholder="등급 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">초급 (Junior Level)</SelectItem>
                <SelectItem value="intermediate">중급 (Intermediate Level)</SelectItem>
                <SelectItem value="advanced">고급 (Advanced Level)</SelectItem>
                <SelectItem value="expert">전문가 (Expert Level)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              경력 기간과 프로젝트 경험에 맞는 등급을 선택하세요
            </p>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label>전문 분야 * (중복 선택 가능)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {[
                { value: 'education', label: '교육' },
                { value: 'health', label: '보건' },
                { value: 'environment', label: '환경' },
                { value: 'infrastructure', label: '인프라' },
                { value: 'governance', label: '거버넌스' },
                { value: 'agriculture', label: '농업' }
              ].map(field => (
                <Button
                  key={field.value}
                  type="button"
                  variant={requestedFields.includes(field.value) ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => toggleField(field.value)}
                >
                  {field.label}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              본인의 전문 분야를 최소 1개 이상 선택하세요
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 근무경력 */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader className="bg-blue-50/50 dark:bg-blue-950/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Briefcase className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3>근무경력</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  국제개발협력 분야의 근무 경험을 입력해주세요
                </p>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addWorkExperience}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {workExperiences.map((exp, index) => (
            <div key={exp.id} className="space-y-4 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors bg-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">경력 {index + 1}</Badge>
                  {exp.company && <span className="text-sm text-muted-foreground">· {exp.company}</span>}
                </div>
                {workExperiences.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeWorkExperience(exp.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>회사명/기관명 *</Label>
                  <Input
                    value={exp.company}
                    onChange={(e) => updateWorkExperience(exp.id, 'company', e.target.value)}
                    placeholder="예: KOICA"
                  />
                </div>

                <div className="space-y-2">
                  <Label>직위 *</Label>
                  <Input
                    value={exp.position}
                    onChange={(e) => updateWorkExperience(exp.id, 'position', e.target.value)}
                    placeholder="예: Senior Advisor"
                  />
                </div>

                <div className="space-y-2">
                  <Label>시작일 *</Label>
                  <Input
                    type="date"
                    value={exp.startDate}
                    onChange={(e) => updateWorkExperience(exp.id, 'startDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>종료일 *</Label>
                  <Input
                    type="date"
                    value={exp.endDate}
                    onChange={(e) => updateWorkExperience(exp.id, 'endDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>국가</Label>
                  <Input
                    value={exp.country}
                    onChange={(e) => updateWorkExperience(exp.id, 'country', e.target.value)}
                    placeholder="예: Vietnam"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>업무 내용</Label>
                <Textarea
                  value={exp.description}
                  onChange={(e) => updateWorkExperience(exp.id, 'description', e.target.value)}
                  placeholder="주요 업무 및 성과를 작성해주세요"
                  rows={3}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 기술경력 */}
      <Card className="border-l-4 border-l-green-500">
        <CardHeader className="bg-green-50/50 dark:bg-green-950/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <FileText className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3>기술경력 (프로젝트)</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  참여한 프로젝트의 상세 정보를 입력해주세요
                </p>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addTechnicalExperience}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {technicalExperiences.map((exp, index) => (
            <div key={exp.id} className="space-y-4 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors bg-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">프로젝트 {index + 1}</Badge>
                  {exp.projectName && <span className="text-sm text-muted-foreground">· {exp.projectName}</span>}
                </div>
                {technicalExperiences.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTechnicalExperience(exp.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>프로젝트명 *</Label>
                  <Input
                    value={exp.projectName}
                    onChange={(e) => updateTechnicalExperience(exp.id, 'projectName', e.target.value)}
                    placeholder="예: Education Quality Improvement"
                  />
                </div>

                <div className="space-y-2">
                  <Label>역할 *</Label>
                  <Input
                    value={exp.role}
                    onChange={(e) => updateTechnicalExperience(exp.id, 'role', e.target.value)}
                    placeholder="예: Project Manager"
                  />
                </div>

                <div className="space-y-2">
                  <Label>발주기관</Label>
                  <Input
                    value={exp.organization}
                    onChange={(e) => updateTechnicalExperience(exp.id, 'organization', e.target.value)}
                    placeholder="예: World Bank"
                  />
                </div>

                <div className="space-y-2">
                  <Label>기술/분야</Label>
                  <Input
                    value={exp.technologies}
                    onChange={(e) => updateTechnicalExperience(exp.id, 'technologies', e.target.value)}
                    placeholder="예: 교육정책, 커리큘럼 개발"
                  />
                </div>

                <div className="space-y-2">
                  <Label>시작일 *</Label>
                  <Input
                    type="date"
                    value={exp.startDate}
                    onChange={(e) => updateTechnicalExperience(exp.id, 'startDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>종료일 *</Label>
                  <Input
                    type="date"
                    value={exp.endDate}
                    onChange={(e) => updateTechnicalExperience(exp.id, 'endDate', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>프로젝트 내용</Label>
                <Textarea
                  value={exp.description}
                  onChange={(e) => updateTechnicalExperience(exp.id, 'description', e.target.value)}
                  placeholder="프로젝트 목적, 수행 내용, 성과 등을 작성해주세요"
                  rows={3}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 학력 */}
      <Card className="border-l-4 border-l-purple-500">
        <CardHeader className="bg-purple-50/50 dark:bg-purple-950/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <GraduationCap className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3>학력</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  최종 학력 및 관련 학위 정보를 입력해주세요
                </p>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addEducation}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {educations.map((edu, index) => (
            <div key={edu.id} className="space-y-4 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors bg-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">학력 {index + 1}</Badge>
                  {edu.institution && <span className="text-sm text-muted-foreground">· {edu.institution}</span>}
                </div>
                {educations.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeEducation(edu.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>학위 *</Label>
                  <Select
                    value={edu.degree}
                    onValueChange={(value) => updateEducation(edu.id, 'degree', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="학위 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bachelor">학사</SelectItem>
                      <SelectItem value="master">석사</SelectItem>
                      <SelectItem value="phd">박사</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>학교명 *</Label>
                  <Input
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                    placeholder="예: Seoul National University"
                  />
                </div>

                <div className="space-y-2">
                  <Label>전공 *</Label>
                  <Input
                    value={edu.major}
                    onChange={(e) => updateEducation(edu.id, 'major', e.target.value)}
                    placeholder="예: International Development"
                  />
                </div>

                <div className="space-y-2">
                  <Label>졸업일 *</Label>
                  <Input
                    type="date"
                    value={edu.graduationDate}
                    onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>국가</Label>
                  <Input
                    value={edu.country}
                    onChange={(e) => updateEducation(edu.id, 'country', e.target.value)}
                    placeholder="예: South Korea"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 기술자격 */}
      <Card className="border-l-4 border-l-orange-500">
        <CardHeader className="bg-orange-50/50 dark:bg-orange-950/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Award className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h3>기술자격 (자격증/면허)</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  보유하고 있는 전문 자격증 정보를 입력해주세요
                </p>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addQualification}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {qualifications.map((qual, index) => (
            <div key={qual.id} className="space-y-4 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors bg-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">자격 {index + 1}</Badge>
                  {qual.name && <span className="text-sm text-muted-foreground">· {qual.name}</span>}
                </div>
                {qualifications.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeQualification(qual.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>자격명 *</Label>
                  <Input
                    value={qual.name}
                    onChange={(e) => updateQualification(qual.id, 'name', e.target.value)}
                    placeholder="예: PMP (Project Management Professional)"
                  />
                </div>

                <div className="space-y-2">
                  <Label>발급기관 *</Label>
                  <Input
                    value={qual.issuingOrganization}
                    onChange={(e) => updateQualification(qual.id, 'issuingOrganization', e.target.value)}
                    placeholder="예: PMI"
                  />
                </div>

                <div className="space-y-2">
                  <Label>취득일 *</Label>
                  <Input
                    type="date"
                    value={qual.issueDate}
                    onChange={(e) => updateQualification(qual.id, 'issueDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>만료일</Label>
                  <Input
                    type="date"
                    value={qual.expiryDate}
                    onChange={(e) => updateQualification(qual.id, 'expiryDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>자격번호</Label>
                  <Input
                    value={qual.licenseNumber}
                    onChange={(e) => updateQualification(qual.id, 'licenseNumber', e.target.value)}
                    placeholder="자격증 번호"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 교육 */}
      <Card className="border-l-4 border-l-pink-500">
        <CardHeader className="bg-pink-50/50 dark:bg-pink-950/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-pink-500/10 rounded-lg">
                <BookOpen className="h-5 w-5 text-pink-600" />
              </div>
              <div>
                <h3>교육 (연수/교육 프로그램)</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  이수한 교육 프로그램 및 연수 정보를 입력해주세요
                </p>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addTraining}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {trainings.map((train, index) => (
            <div key={train.id} className="space-y-4 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors bg-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">교육 {index + 1}</Badge>
                  {train.programName && <span className="text-sm text-muted-foreground">· {train.programName}</span>}
                </div>
                {trainings.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTraining(train.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>교육명 *</Label>
                  <Input
                    value={train.programName}
                    onChange={(e) => updateTraining(train.id, 'programName', e.target.value)}
                    placeholder="예: Advanced Project Management"
                  />
                </div>

                <div className="space-y-2">
                  <Label>교육기관 *</Label>
                  <Input
                    value={train.institution}
                    onChange={(e) => updateTraining(train.id, 'institution', e.target.value)}
                    placeholder="예: Harvard Kennedy School"
                  />
                </div>

                <div className="space-y-2">
                  <Label>시작일 *</Label>
                  <Input
                    type="date"
                    value={train.startDate}
                    onChange={(e) => updateTraining(train.id, 'startDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>종료일 *</Label>
                  <Input
                    type="date"
                    value={train.endDate}
                    onChange={(e) => updateTraining(train.id, 'endDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>교육시간</Label>
                  <Input
                    value={train.hours}
                    onChange={(e) => updateTraining(train.id, 'hours', e.target.value)}
                    placeholder="예: 40시간"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>교육 내용</Label>
                <Textarea
                  value={train.description}
                  onChange={(e) => updateTraining(train.id, 'description', e.target.value)}
                  placeholder="교육 주제 및 주요 학습 내용"
                  rows={2}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 상훈 */}
      <Card className="border-l-4 border-l-yellow-500">
        <CardHeader className="bg-yellow-50/50 dark:bg-yellow-950/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-yellow-500/10 rounded-lg">
                <Trophy className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <h3>상훈 (수상 경력)</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  수상한 상훈 및 표창 정보를 입력해주세요
                </p>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addHonor}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {honors.map((honor, index) => (
            <div key={honor.id} className="space-y-4 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors bg-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">수상 {index + 1}</Badge>
                  {honor.awardName && <span className="text-sm text-muted-foreground">· {honor.awardName}</span>}
                </div>
                {honors.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeHonor(honor.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>상명 *</Label>
                  <Input
                    value={honor.awardName}
                    onChange={(e) => updateHonor(honor.id, 'awardName', e.target.value)}
                    placeholder="예: Excellence in International Development"
                  />
                </div>

                <div className="space-y-2">
                  <Label>수여기관 *</Label>
                  <Input
                    value={honor.issuingOrganization}
                    onChange={(e) => updateHonor(honor.id, 'issuingOrganization', e.target.value)}
                    placeholder="예: United Nations"
                  />
                </div>

                <div className="space-y-2">
                  <Label>수상일 *</Label>
                  <Input
                    type="date"
                    value={honor.awardDate}
                    onChange={(e) => updateHonor(honor.id, 'awardDate', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>수상 사유</Label>
                <Textarea
                  value={honor.description}
                  onChange={(e) => updateHonor(honor.id, 'description', e.target.value)}
                  placeholder="수상 사유 및 업적"
                  rows={2}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 제출 버튼 */}
      <div className="flex justify-between items-center gap-3 pt-4 sticky bottom-0 bg-background/95 backdrop-blur border-t py-4 -mx-6 px-6">
        <p className="text-sm text-muted-foreground">
          * 표시가 있는 항목은 필수 입력 항목입니다
        </p>
        <div className="flex gap-2">
          {onCancel && (
            <Button variant="outline" onClick={onCancel}>
              취소
            </Button>
          )}
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="mr-2 h-4 w-4" />
            임시저장
          </Button>
          <Button onClick={handleSubmit} size="lg">
            <Send className="mr-2 h-4 w-4" />
            제출하기
          </Button>
        </div>
      </div>
    </div>
  );
}