import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  Briefcase,
  FileText,
  GraduationCap,
  Award,
  BookOpen,
  Trophy,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Building,
  MapPin,
  User,
  CheckCircle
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

interface CareerManagementProps {
  onApplyForCertificate?: () => void;
}

export function CareerManagement({ onApplyForCertificate }: CareerManagementProps) {
  // Mock data - 실제로는 서버에서 가져옴
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([
    {
      id: '1',
      company: 'KOICA (한국국제협력단)',
      position: 'Senior Technical Advisor',
      startDate: '2020-03',
      endDate: '2023-12',
      description: '교육 분야 ODA 사업 기획 및 관리, 현지 파트너 기관 역량 강화',
      country: 'Vietnam'
    },
    {
      id: '2',
      company: 'World Bank',
      position: 'Education Specialist',
      startDate: '2017-01',
      endDate: '2020-02',
      description: '초등교육 질 개선 프로젝트 설계 및 모니터링',
      country: 'Cambodia'
    }
  ]);

  const [technicalExperiences, setTechnicalExperiences] = useState<TechnicalExperience[]>([
    {
      id: '1',
      projectName: 'Primary Education Quality Improvement Project',
      role: 'Project Manager',
      organization: 'ADB',
      startDate: '2021-06',
      endDate: '2023-05',
      description: '초등학교 교육 질 개선을 위한 교사 연수 프로그램 개발 및 실행',
      technologies: '교육정책, 커리큘럼 개발, 교사 연수'
    }
  ]);

  const [educations, setEducations] = useState<Education[]>([
    {
      id: '1',
      degree: 'master',
      institution: 'Seoul National University',
      major: 'International Development',
      graduationDate: '2016-08',
      country: 'South Korea'
    },
    {
      id: '2',
      degree: 'bachelor',
      institution: 'Korea University',
      major: 'Education',
      graduationDate: '2014-02',
      country: 'South Korea'
    }
  ]);

  const [qualifications, setQualifications] = useState<Qualification[]>([
    {
      id: '1',
      name: 'PMP (Project Management Professional)',
      issuingOrganization: 'PMI',
      issueDate: '2019-03',
      expiryDate: '2025-03',
      licenseNumber: 'PMP-123456789'
    }
  ]);

  const [trainings, setTrainings] = useState<Training[]>([
    {
      id: '1',
      programName: 'Advanced Project Management for Development',
      institution: 'Harvard Kennedy School',
      startDate: '2018-07',
      endDate: '2018-08',
      hours: '40',
      description: '개발협력 프로젝트 관리 심화 과정'
    }
  ]);

  const [honors, setHonors] = useState<Honor[]>([
    {
      id: '1',
      awardName: 'Excellence in International Development',
      issuingOrganization: 'United Nations',
      awardDate: '2022-11',
      description: '교육 분야 국제개발협력 우수 사례 공모전 대상'
    }
  ]);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editType, setEditType] = useState<'work' | 'technical' | 'education' | 'qualification' | 'training' | 'honor'>('work');
  const [editingItem, setEditingItem] = useState<any>(null);

  const handleEdit = (type: typeof editType, item: any) => {
    setEditType(type);
    setEditingItem(item);
    setEditDialogOpen(true);
  };

  const handleDelete = (type: typeof editType, id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;

    switch (type) {
      case 'work':
        setWorkExperiences(workExperiences.filter(item => item.id !== id));
        break;
      case 'technical':
        setTechnicalExperiences(technicalExperiences.filter(item => item.id !== id));
        break;
      case 'education':
        setEducations(educations.filter(item => item.id !== id));
        break;
      case 'qualification':
        setQualifications(qualifications.filter(item => item.id !== id));
        break;
      case 'training':
        setTrainings(trainings.filter(item => item.id !== id));
        break;
      case 'honor':
        setHonors(honors.filter(item => item.id !== id));
        break;
    }

    toast.success('삭제되었습니다');
  };

  const handleAdd = (type: typeof editType) => {
    const newItem: any = {
      id: Date.now().toString()
    };

    switch (type) {
      case 'work':
        newItem.company = '';
        newItem.position = '';
        newItem.startDate = '';
        newItem.endDate = '';
        newItem.description = '';
        newItem.country = '';
        break;
      case 'technical':
        newItem.projectName = '';
        newItem.role = '';
        newItem.organization = '';
        newItem.startDate = '';
        newItem.endDate = '';
        newItem.description = '';
        newItem.technologies = '';
        break;
      case 'education':
        newItem.degree = '';
        newItem.institution = '';
        newItem.major = '';
        newItem.graduationDate = '';
        newItem.country = '';
        break;
      case 'qualification':
        newItem.name = '';
        newItem.issuingOrganization = '';
        newItem.issueDate = '';
        newItem.expiryDate = '';
        newItem.licenseNumber = '';
        break;
      case 'training':
        newItem.programName = '';
        newItem.institution = '';
        newItem.startDate = '';
        newItem.endDate = '';
        newItem.hours = '';
        newItem.description = '';
        break;
      case 'honor':
        newItem.awardName = '';
        newItem.issuingOrganization = '';
        newItem.awardDate = '';
        newItem.description = '';
        break;
    }

    setEditType(type);
    setEditingItem(newItem);
    setEditDialogOpen(true);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit' });
  };

  const getDegreeLabel = (degree: string) => {
    switch (degree) {
      case 'bachelor': return '학사';
      case 'master': return '석사';
      case 'phd': return '박사';
      default: return degree;
    }
  };

  const totalItems = workExperiences.length + technicalExperiences.length + 
                     educations.length + qualifications.length + 
                     trainings.length + honors.length;

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h2>경력 관리</h2>
          <p className="text-sm text-muted-foreground">
            나의 경력 정보를 등록하고 관리하세요
          </p>
        </div>
        <Button onClick={onApplyForCertificate}>
          <Award className="mr-2 h-4 w-4" />
          인증서 신청
        </Button>
      </div>

      {/* 통계 카드 */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Briefcase className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl">{workExperiences.length}</p>
              <p className="text-xs text-muted-foreground">근무경력</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <FileText className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <p className="text-2xl">{technicalExperiences.length}</p>
              <p className="text-xs text-muted-foreground">기술경력</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <GraduationCap className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl">{educations.length}</p>
              <p className="text-xs text-muted-foreground">학력</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Award className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl">{qualifications.length}</p>
              <p className="text-xs text-muted-foreground">자격증</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-pink-600" />
              <p className="text-2xl">{trainings.length}</p>
              <p className="text-xs text-muted-foreground">교육</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
              <p className="text-2xl">{honors.length}</p>
              <p className="text-xs text-muted-foreground">상훈</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 탭 컨텐츠 */}
      <Tabs defaultValue="work" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          <TabsTrigger value="work">근무경력</TabsTrigger>
          <TabsTrigger value="technical">기술경력</TabsTrigger>
          <TabsTrigger value="education">학력</TabsTrigger>
          <TabsTrigger value="qualification">자격증</TabsTrigger>
          <TabsTrigger value="training">교육</TabsTrigger>
          <TabsTrigger value="honor">상훈</TabsTrigger>
        </TabsList>

        {/* 근무경력 */}
        <TabsContent value="work" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">총 {workExperiences.length}개 항목</p>
            <Button size="sm" onClick={() => handleAdd('work')}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>

          <div className="space-y-3">
            {workExperiences.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                          <Briefcase className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4>{item.position}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">{item.company}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(item.startDate)} ~ {formatDate(item.endDate)}</span>
                        </div>
                        {item.country && (
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{item.country}</span>
                          </div>
                        )}
                      </div>

                      {item.description && (
                        <p className="text-sm text-muted-foreground pl-11">{item.description}</p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit('work', item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleDelete('work', item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {workExperiences.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <Briefcase className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>등록된 근무경력이 없습니다</p>
                  <Button className="mt-4" onClick={() => handleAdd('work')}>
                    <Plus className="mr-2 h-4 w-4" />
                    첫 경력 추가하기
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* 기술경력 */}
        <TabsContent value="technical" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">총 {technicalExperiences.length}개 항목</p>
            <Button size="sm" onClick={() => handleAdd('technical')}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>

          <div className="space-y-3">
            {technicalExperiences.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-green-50 dark:bg-green-950/20 rounded-lg">
                          <FileText className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h4>{item.projectName}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <p className="text-sm text-muted-foreground">{item.role}</p>
                            </div>
                            {item.organization && (
                              <div className="flex items-center gap-1">
                                <Building className="h-4 w-4 text-muted-foreground" />
                                <p className="text-sm text-muted-foreground">{item.organization}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(item.startDate)} ~ {formatDate(item.endDate)}</span>
                        </div>
                      </div>

                      {item.technologies && (
                        <div className="flex flex-wrap gap-2 pl-11">
                          {item.technologies.split(',').map((tech, idx) => (
                            <Badge key={idx} variant="secondary">{tech.trim()}</Badge>
                          ))}
                        </div>
                      )}

                      {item.description && (
                        <p className="text-sm text-muted-foreground pl-11">{item.description}</p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit('technical', item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleDelete('technical', item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {technicalExperiences.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>등록된 기술경력이 없습니다</p>
                  <Button className="mt-4" onClick={() => handleAdd('technical')}>
                    <Plus className="mr-2 h-4 w-4" />
                    첫 프로젝트 추가하기
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* 학력 */}
        <TabsContent value="education" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">총 {educations.length}개 항목</p>
            <Button size="sm" onClick={() => handleAdd('education')}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>

          <div className="space-y-3">
            {educations.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                          <GraduationCap className="h-5 w-5 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4>{item.institution}</h4>
                            <Badge variant="outline">{getDegreeLabel(item.degree)}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{item.major}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground pl-11">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(item.graduationDate)} 졸업</span>
                        </div>
                        {item.country && (
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{item.country}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit('education', item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleDelete('education', item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {educations.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <GraduationCap className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>등록된 학력이 없습니다</p>
                  <Button className="mt-4" onClick={() => handleAdd('education')}>
                    <Plus className="mr-2 h-4 w-4" />
                    첫 학력 추가하기
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* 자격증 */}
        <TabsContent value="qualification" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">총 {qualifications.length}개 항목</p>
            <Button size="sm" onClick={() => handleAdd('qualification')}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>

          <div className="space-y-3">
            {qualifications.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                          <Award className="h-5 w-5 text-orange-600" />
                        </div>
                        <div className="flex-1">
                          <h4>{item.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">{item.issuingOrganization}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground pl-11">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>취득: {formatDate(item.issueDate)}</span>
                        </div>
                        {item.expiryDate && (
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>만료: {formatDate(item.expiryDate)}</span>
                          </div>
                        )}
                      </div>

                      {item.licenseNumber && (
                        <p className="text-xs text-muted-foreground pl-11">
                          자격번호: {item.licenseNumber}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit('qualification', item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleDelete('qualification', item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {qualifications.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <Award className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>등록된 자격증이 없습니다</p>
                  <Button className="mt-4" onClick={() => handleAdd('qualification')}>
                    <Plus className="mr-2 h-4 w-4" />
                    첫 자격증 추가하기
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* 교육 */}
        <TabsContent value="training" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">총 {trainings.length}개 항목</p>
            <Button size="sm" onClick={() => handleAdd('training')}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>

          <div className="space-y-3">
            {trainings.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-pink-50 dark:bg-pink-950/20 rounded-lg">
                          <BookOpen className="h-5 w-5 text-pink-600" />
                        </div>
                        <div className="flex-1">
                          <h4>{item.programName}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">{item.institution}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground pl-11">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(item.startDate)} ~ {formatDate(item.endDate)}</span>
                        </div>
                        {item.hours && (
                          <Badge variant="outline">{item.hours}시간</Badge>
                        )}
                      </div>

                      {item.description && (
                        <p className="text-sm text-muted-foreground pl-11">{item.description}</p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit('training', item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleDelete('training', item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {trainings.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>등록된 교육이 없습니다</p>
                  <Button className="mt-4" onClick={() => handleAdd('training')}>
                    <Plus className="mr-2 h-4 w-4" />
                    첫 교육 추가하기
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* 상훈 */}
        <TabsContent value="honor" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">총 {honors.length}개 항목</p>
            <Button size="sm" onClick={() => handleAdd('honor')}>
              <Plus className="mr-2 h-4 w-4" />
              추가
            </Button>
          </div>

          <div className="space-y-3">
            {honors.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                          <Trophy className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <h4>{item.awardName}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">{item.issuingOrganization}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground pl-11">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(item.awardDate)}</span>
                        </div>
                      </div>

                      {item.description && (
                        <p className="text-sm text-muted-foreground pl-11">{item.description}</p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit('honor', item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleDelete('honor', item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {honors.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <Trophy className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>등록된 상훈이 없습니다</p>
                  <Button className="mt-4" onClick={() => handleAdd('honor')}>
                    <Plus className="mr-2 h-4 w-4" />
                    첫 수상경력 추가하기
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* 완료 상태 카드 */}
      {totalItems > 0 && (
        <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="flex-1">
                <p className="text-sm">총 {totalItems}개의 경력 정보가 등록되었습니다</p>
                <p className="text-xs text-muted-foreground">
                  인증서 신청을 위해 경력 정보가 충분히 등록되었습니다
                </p>
              </div>
              <Button onClick={onApplyForCertificate}>
                인증서 신청하기
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 편집 다이얼로그 */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem && Object.values(editingItem).every(v => v === '' || v === editingItem.id) ? '추가' : '수정'}
            </DialogTitle>
            <DialogDescription>
              {editType === 'work' && '근무 경력 정보를 입력하세요'}
              {editType === 'technical' && '기술 경력(프로젝트) 정보를 입력하세요'}
              {editType === 'education' && '학력 정보를 입력하세요'}
              {editType === 'qualification' && '자격증 정보를 입력하세요'}
              {editType === 'training' && '교육 정보를 입력하세요'}
              {editType === 'honor' && '상훈 정보를 입력하세요'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {editType === 'work' && editingItem && (
              <div className="grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>회사명/기관명 *</Label>
                    <Input
                      value={editingItem.company || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, company: e.target.value })}
                      placeholder="예: KOICA"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>직위 *</Label>
                    <Input
                      value={editingItem.position || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, position: e.target.value })}
                      placeholder="예: Senior Advisor"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>시작일 *</Label>
                    <Input
                      type="date"
                      value={editingItem.startDate || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, startDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>종료일 *</Label>
                    <Input
                      type="date"
                      value={editingItem.endDate || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, endDate: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>국가</Label>
                  <Input
                    value={editingItem.country || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                    placeholder="예: Vietnam"
                  />
                </div>
                <div className="space-y-2">
                  <Label>업무 내용</Label>
                  <Textarea
                    value={editingItem.description || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    placeholder="주요 업무 및 성과를 작성해주세요"
                    rows={3}
                  />
                </div>
              </div>
            )}

            {editType === 'education' && editingItem && (
              <div className="grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>학위 *</Label>
                    <Select
                      value={editingItem.degree || ''}
                      onValueChange={(value) => setEditingItem({ ...editingItem, degree: value })}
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
                      value={editingItem.institution || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, institution: e.target.value })}
                      placeholder="예: Seoul National University"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>전공 *</Label>
                    <Input
                      value={editingItem.major || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, major: e.target.value })}
                      placeholder="예: International Development"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>졸업일 *</Label>
                    <Input
                      type="date"
                      value={editingItem.graduationDate || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, graduationDate: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>국가</Label>
                  <Input
                    value={editingItem.country || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                    placeholder="예: South Korea"
                  />
                </div>
              </div>
            )}

            {/* 다른 타입들의 편집 폼도 필요시 추가 가능 */}
            {(editType === 'technical' || editType === 'qualification' || editType === 'training' || editType === 'honor') && (
              <div className="text-center py-8 text-muted-foreground">
                <p>해당 타입의 편집 폼이 여기에 표시됩니다</p>
                <p className="text-xs mt-2">실제 구현에서는 각 타입별 상세 폼이 제공됩니다</p>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              취소
            </Button>
            <Button onClick={() => {
              // 실제 저장 로직
              toast.success('저장되었습니다');
              setEditDialogOpen(false);
            }}>
              저장
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
