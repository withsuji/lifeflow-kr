'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  FileText,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Play,
  Zap,
  TrendingUp,
  Shield,
  Users,
  Timer,
  Receipt,
  Brain,
  ChevronRight,
  Star,
  Quote,
  MousePointer,
  Pause,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Logo } from '@/components/icons';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

// 네비게이션 컴포넌트
function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/80 glass-morphism border-b shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="text-primary" />
          <span className="text-xl font-bold">LifeFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
            기능
          </a>
          <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
            작동 방식
          </a>
          <a href="#results" className="text-muted-foreground hover:text-foreground transition-colors">
            결과물
          </a>
          <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
            요금제
          </a>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/dashboard">
            <Button variant="ghost" className="hidden sm:inline-flex">
              로그인
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button className="gap-2">
              무료로 시작하기
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

// 애니메이션 타이핑 효과 컴포넌트
function TypewriterText({ texts, className }: { texts: string[]; className?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, texts]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

// 히어로 섹션 - 개선된 버전
function HeroSection() {
  const typewriterTexts = [
    '미팅 요약을 자동으로',
    '인보이스를 원클릭으로',
    '시간 기록을 스마트하게',
    '일정 관리를 한눈에',
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute inset-0 bg-dot-pattern opacity-50" />
      
      {/* 플로팅 장식 요소들 */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-float-delayed" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        {/* 배지 */}
        <Badge 
          variant="secondary" 
          className="mb-6 px-4 py-2 text-sm font-medium animate-fade-in-up bg-primary/10 border-primary/20"
        >
          <Sparkles className="w-4 h-4 mr-2 text-primary" />
          2,500+ 프리랜서가 선택한 AI 솔루션
        </Badge>
        
        {/* 메인 헤드라인 */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up">
          <span className="block">프리랜서 업무의</span>
          <span className="block text-gradient">
            <TypewriterText texts={typewriterTexts} />
          </span>
        </h1>
        
        {/* 서브 헤드라인 - 구체적인 혜택 강조 */}
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-slide-up-delayed">
          일정 관리부터 AI 미팅 요약, 시간 기록, 인보이스 발행까지.
          <br className="hidden md:block" />
          <span className="text-foreground font-semibold">매월 27시간의 관리 업무</span>를 자동화하세요.
        </p>
        
        {/* CTA 버튼들 */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up-delayed" style={{ animationDelay: '0.4s' }}>
          <Link href="/dashboard">
            <Button size="lg" className="text-lg px-8 py-6 gap-2 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
              지금 무료로 시작하기
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <a href="#demo">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 gap-2">
              <Play className="w-5 h-5" />
              30초 데모 보기
            </Button>
          </a>
        </div>
        
        {/* 신뢰 지표 - 구체적인 수치 */}
        <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">2,573명</span> 활성 사용자
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            월 평균 <span className="font-semibold text-foreground">₩1.35M</span> 시간 비용 절감
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold text-foreground">4.9/5.0</span> 평균 평점
          </div>
        </div>
        
        {/* 인터랙티브 앱 미리보기 */}
        <div id="demo" className="mt-16 relative animate-scale-in" style={{ animationDelay: '0.8s' }}>
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 via-accent/30 to-purple-500/30 rounded-3xl blur-2xl opacity-50" />
          <div className="relative bg-card border rounded-2xl shadow-2xl overflow-hidden">
            {/* 브라우저 헤더 */}
            <div className="bg-muted/50 px-4 py-3 border-b flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-background/80 rounded-lg px-4 py-1 text-sm text-muted-foreground flex items-center gap-2">
                  <Shield className="w-3 h-3 text-accent" />
                  app.lifeflow.kr
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="hidden sm:inline">자동 재생 중</span>
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              </div>
            </div>
            {/* 애니메이션 대시보드 미리보기 */}
            <div className="p-6 bg-background/50">
              <AnimatedDashboardPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 애니메이션 대시보드 미리보기
function AnimatedDashboardPreview() {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const highlights = [
    { label: '클릭 한 번으로 시간 기록', position: 'stats' },
    { label: 'AI가 미팅 내용 자동 요약', position: 'activity' },
    { label: '실시간 수익 추이 분석', position: 'chart' },
    { label: '인보이스 자동 생성', position: 'stats' },
  ];

  return (
    <div className="relative">
      {/* 하이라이트 인디케이터 */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
        <Badge className="bg-accent text-accent-foreground shadow-lg animate-bounce">
          <MousePointer className="w-3 h-3 mr-1" />
          {highlights[step].label}
        </Badge>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: '예상 수익', value: '₩12,345,000', color: 'bg-primary', icon: TrendingUp },
          { label: '집중 시간', value: '68%', color: 'bg-accent', icon: Timer },
          { label: '미결제', value: '3건', color: 'bg-orange-500', icon: Receipt },
          { label: '이번 주', value: '32.5h', color: 'bg-purple-500', icon: Clock },
        ].map((stat, i) => (
          <div 
            key={i} 
            className={cn(
              'bg-card rounded-xl p-4 border transition-all duration-500',
              step === 0 && i === 3 && 'ring-2 ring-accent ring-offset-2 ring-offset-background scale-105',
              step === 3 && i === 2 && 'ring-2 ring-accent ring-offset-2 ring-offset-background scale-105'
            )}
          >
            <div className={cn('w-8 h-8 rounded-lg mb-2 flex items-center justify-center', stat.color)}>
              <stat.icon className="w-4 h-4 text-white" />
            </div>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className="text-lg font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className={cn(
          'col-span-2 bg-card rounded-xl p-4 border h-40 transition-all duration-500',
          step === 2 && 'ring-2 ring-accent ring-offset-2 ring-offset-background'
        )}>
          <div className="flex items-center justify-between mb-4">
            <span className="font-medium">수익 추이</span>
            <Badge variant="secondary">6개월</Badge>
          </div>
          <div className="flex items-end gap-2 h-20">
            {[40, 58, 49, 62, 71, 54].map((h, i) => (
              <div 
                key={i} 
                className="flex-1 bg-primary/20 rounded-t transition-all duration-500" 
                style={{ 
                  height: step === 2 ? `${h}%` : `${h * 0.8}%`,
                  transitionDelay: `${i * 100}ms`
                }}
              >
                <div 
                  className="w-full bg-primary rounded-t transition-all duration-500" 
                  style={{ 
                    height: step === 2 ? '70%' : '50%',
                    transitionDelay: `${i * 100}ms`
                  }} 
                />
              </div>
            ))}
          </div>
        </div>
        <div className={cn(
          'bg-card rounded-xl p-4 border transition-all duration-500',
          step === 1 && 'ring-2 ring-accent ring-offset-2 ring-offset-background'
        )}>
          <span className="font-medium">최근 활동</span>
          <div className="mt-3 space-y-2">
            {[
              { text: 'AI 요약 완료', new: step === 1 },
              { text: '미팅 예약됨', new: false },
              { text: '시간 기록됨', new: false },
            ].map((item, i) => (
              <div key={i} className={cn(
                'flex items-center gap-2 text-sm transition-all duration-300',
                item.new && 'bg-accent/10 -mx-2 px-2 py-1 rounded'
              )}>
                <div className={cn(
                  'w-2 h-2 rounded-full',
                  item.new ? 'bg-accent animate-pulse' : 'bg-muted-foreground/50'
                )} />
                <span className={cn(
                  item.new ? 'text-accent font-medium' : 'text-muted-foreground'
                )}>
                  {item.text}
                </span>
                {item.new && <Badge variant="secondary" className="text-[10px] px-1 py-0">NEW</Badge>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 로고 월 (신뢰 증거)
function LogoWall() {
  const companies = [
    '삼성전자', 'LG전자', '네이버', '카카오', '쿠팡', '토스', '당근마켓', '배달의민족'
  ];
  
  return (
    <section className="py-16 border-y bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-muted-foreground mb-8">
          국내 최고 기업들의 프리랜서들이 사용하는 플랫폼
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
          {companies.map((company, i) => (
            <div key={i} className="text-xl font-bold text-muted-foreground/80 hover:text-foreground transition-colors cursor-default">
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 핵심 기능 섹션
function FeaturesSection() {
  const features = [
    {
      icon: Calendar,
      title: '스마트 일정 동기화',
      description: '구글, 아웃룩 캘린더와 실시간 연동. 모든 일정을 한 곳에서 관리하세요.',
      benefits: ['자동 충돌 감지', '스마트 리마인더', '다중 캘린더 지원'],
      color: 'bg-primary',
      gradient: 'from-primary/20 to-primary/5',
    },
    {
      icon: Brain,
      title: 'AI 미팅 요약',
      description: '회의 내용을 자동으로 분석하고 핵심 결정사항과 액션 아이템을 추출합니다.',
      benefits: ['GPT-4 기반 분석', '핵심 요약 생성', '액션 아이템 추출'],
      color: 'bg-accent',
      gradient: 'from-accent/20 to-accent/5',
    },
    {
      icon: Timer,
      title: '정밀 시간 기록',
      description: '프로젝트별 작업 시간을 자동으로 추적하고 리포트를 생성합니다.',
      benefits: ['원클릭 타이머', '프로젝트별 분류', '상세 리포트'],
      color: 'bg-purple-500',
      gradient: 'from-purple-500/20 to-purple-500/5',
    },
    {
      icon: Receipt,
      title: '자동 인보이스',
      description: '기록된 시간을 바탕으로 인보이스를 자동 생성하고 결제 상태를 추적합니다.',
      benefits: ['원클릭 발송', '자동 리마인더', '결제 연동'],
      color: 'bg-orange-500',
      gradient: 'from-orange-500/20 to-orange-500/5',
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">핵심 기능</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            프리랜서 업무의 <span className="text-gradient">모든 것</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            4개의 도구를 하나로 통합하여 업무 효율을 극대화하세요
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className={cn(
                'group relative p-8 rounded-2xl border bg-gradient-to-br transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
                feature.gradient
              )}
            >
              <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center mb-6', feature.color)}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground mb-6">{feature.description}</p>
              <ul className="space-y-2">
                {feature.benefits.map((benefit, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="w-6 h-6 text-primary" />
              </div>
            </div>
          ))}
        </div>

        {/* 중간 CTA */}
        <div className="mt-12 text-center">
          <Link href="/dashboard">
            <Button size="lg" className="gap-2">
              모든 기능 체험하기
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// 인풋-아웃풋 다이어그램 (워크플로우)
function WorkflowSection() {
  const steps = [
    { icon: Calendar, label: '일정 등록', desc: '미팅 & 업무 일정', time: '30초' },
    { icon: Clock, label: '시간 기록', desc: '원클릭 타이머', time: '1클릭' },
    { icon: Brain, label: 'AI 분석', desc: 'GPT-4 자동 요약', time: '자동' },
    { icon: FileText, label: '인보이스', desc: '자동 청구서', time: '자동' },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">작동 방식</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            입력은 최소로, 결과는 <span className="text-gradient">자동으로</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            복잡한 과정은 LifeFlow가 처리합니다. 당신은 본업에만 집중하세요.
          </p>
        </div>
        
        {/* 워크플로우 다이어그램 */}
        <div className="relative">
          {/* 연결선 */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-purple-500 transform -translate-y-1/2 rounded-full" style={{ left: '12.5%', right: '12.5%' }} />
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="relative z-10 mb-6">
                  <div className={cn(
                    'w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl',
                    i === 0 ? 'bg-primary' : i === 1 ? 'bg-blue-500' : i === 2 ? 'bg-accent' : 'bg-purple-500'
                  )}>
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1">{step.label}</h3>
                <p className="text-muted-foreground text-sm mb-2">{step.desc}</p>
                <Badge variant="secondary" className="text-xs">
                  {step.time}
                </Badge>
              </div>
            ))}
          </div>
        </div>
        
        {/* 결과 박스 */}
        <div className="mt-16 bg-card border rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-6 h-6 text-accent" />
                <span className="text-lg font-semibold text-accent">자동화 결과</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                매월 <span className="text-gradient">27시간</span>의 관리 업무가 사라집니다
              </h3>
              <p className="text-muted-foreground">
                시급 5만원 기준 <span className="font-semibold text-foreground">월 ₩1,350,000</span> 가치의 시간을 본업에 투자하세요
              </p>
            </div>
            <Link href="/dashboard">
              <Button size="lg" className="gap-2 whitespace-nowrap">
                직접 체험하기
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// 결과물 갤러리 섹션 (C유형 핵심 요소)
function ResultsGallerySection() {
  const [activeTab, setActiveTab] = useState(0);
  
  const results = [
    {
      title: 'AI 미팅 요약',
      description: 'GPT-4 기반 AI가 1시간 미팅을 3분 요약으로 변환',
      preview: (
        <div className="bg-card border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Brain className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold">주간 스탠드업 미팅</h4>
                <p className="text-sm text-muted-foreground">2025년 1월 6일 • 45분</p>
              </div>
            </div>
            <Badge className="bg-accent">AI 생성</Badge>
          </div>
          <div className="border-l-4 border-primary pl-4 space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">📌 핵심 결정사항</p>
              <ul className="text-sm space-y-1">
                <li>• 프론트엔드 리팩토링 이번 주 완료</li>
                <li>• API 문서화 작업 시작</li>
              </ul>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">✅ 액션 아이템</p>
              <ul className="text-sm space-y-1">
                <li className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border border-primary" />
                  박지민: 컴포넌트 업데이트 (1/10)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border border-primary" />
                  이서준: 성능 테스트 결과 공유 (1/8)
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: '자동 인보이스',
      description: '기록된 시간을 바탕으로 전문적인 인보이스 자동 생성',
      preview: (
        <div className="bg-card border rounded-xl overflow-hidden">
          <div className="bg-primary/10 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Receipt className="w-6 h-6 text-primary" />
              <div>
                <h4 className="font-semibold">INV-2025-002</h4>
                <p className="text-sm text-muted-foreground">XYZ 테크</p>
              </div>
            </div>
            <Badge variant="secondary">발송됨</Badge>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">발행일</p>
                <p className="font-medium">2025.01.03</p>
              </div>
              <div>
                <p className="text-muted-foreground">결제 기한</p>
                <p className="font-medium">2025.01.17</p>
              </div>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>API 통합 작업 (6시간)</span>
                <span>₩360,000</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span>UI 컴포넌트 개발 (5.5시간)</span>
                <span>₩330,000</span>
              </div>
            </div>
            <div className="border-t pt-4 flex justify-between">
              <span className="font-bold">총 금액</span>
              <span className="font-bold text-primary text-xl">₩3,600,000</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: '시간 리포트',
      description: '프로젝트별 작업 시간을 시각화하여 생산성 분석',
      preview: (
        <div className="bg-card border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">이번 주 작업 시간</h4>
            <Badge variant="secondary">32.5시간</Badge>
          </div>
          <div className="space-y-3">
            {[
              { project: 'ABC 코퍼레이션', hours: 12.5, percent: 38, color: 'bg-primary' },
              { project: 'XYZ 앱 프로젝트', hours: 11.5, percent: 35, color: 'bg-accent' },
              { project: '내부 작업', hours: 8.5, percent: 27, color: 'bg-purple-500' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{item.project}</span>
                  <span className="text-muted-foreground">{item.hours}h ({item.percent}%)</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full transition-all duration-1000', item.color)} style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="pt-2 border-t">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">청구 가능 시간</span>
              <span className="font-semibold text-accent">24시간 (₩1,440,000)</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="results" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">결과물 미리보기</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            이런 <span className="text-gradient">결과물</span>이 자동으로 생성됩니다
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            실제 LifeFlow에서 생성되는 결과물을 미리 확인해보세요
          </p>
        </div>
        
        {/* 탭 버튼 */}
        <div className="flex justify-center gap-4 mb-8">
          {results.map((result, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={cn(
                'px-6 py-3 rounded-xl font-medium transition-all',
                activeTab === i 
                  ? 'bg-primary text-primary-foreground shadow-lg' 
                  : 'bg-muted hover:bg-muted/80'
              )}
            >
              {result.title}
            </button>
          ))}
        </div>
        
        {/* 결과물 미리보기 */}
        <div className="max-w-2xl mx-auto">
          <div className="mb-4 text-center">
            <p className="text-muted-foreground">{results[activeTab].description}</p>
          </div>
          <div className="transition-all duration-300">
            {results[activeTab].preview}
          </div>
        </div>
      </div>
    </section>
  );
}

// ROI 비교 섹션
function ROISection() {
  const comparisons = [
    { task: '일정 관리', before: '매일 30분', after: '자동화', savings: '월 10시간', savingsValue: '₩500,000' },
    { task: '미팅 기록 정리', before: '미팅당 20분', after: 'AI 자동 요약', savings: '월 8시간', savingsValue: '₩400,000' },
    { task: '시간 기록', before: '매일 15분', after: '원클릭 기록', savings: '월 5시간', savingsValue: '₩250,000' },
    { task: '인보이스 작성', before: '건당 30분', after: '자동 생성', savings: '월 4시간', savingsValue: '₩200,000' },
  ];

  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Before & After</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            시간은 곧 <span className="text-gradient">수익</span>입니다
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            LifeFlow 도입 전후 업무 시간 비교 (시급 5만원 기준)
          </p>
        </div>
        
        <div className="grid gap-4 max-w-4xl mx-auto">
          {comparisons.map((item, i) => (
            <div key={i} className="bg-card border rounded-xl p-6 flex flex-col md:flex-row items-center gap-4 group hover:shadow-lg transition-all">
              <div className="flex-1 text-center md:text-left">
                <h4 className="font-bold text-lg">{item.task}</h4>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center px-4 py-2 bg-destructive/10 rounded-lg min-w-[100px]">
                  <p className="text-xs text-muted-foreground mb-1">Before</p>
                  <p className="font-semibold text-destructive">{item.before}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="text-center px-4 py-2 bg-accent/10 rounded-lg min-w-[100px]">
                  <p className="text-xs text-muted-foreground mb-1">After</p>
                  <p className="font-semibold text-accent">{item.after}</p>
                </div>
              </div>
              <div className="text-center md:text-right min-w-[140px]">
                <Badge variant="secondary" className="bg-primary/10 text-primary mb-1">
                  {item.savings} 절약
                </Badge>
                <p className="text-xs text-muted-foreground">{item.savingsValue}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col md:flex-row items-center gap-4 md:gap-8 bg-gradient-to-r from-primary/10 via-accent/10 to-purple-500/10 border rounded-2xl px-8 py-6">
            <div className="text-center">
              <p className="text-muted-foreground text-sm">매월 총 절약 시간</p>
              <p className="text-4xl font-bold text-gradient">27시간</p>
            </div>
            <div className="hidden md:block w-px h-12 bg-border" />
            <div className="text-center">
              <p className="text-muted-foreground text-sm">월간 비용 절감</p>
              <p className="text-4xl font-bold text-gradient">₩1,350,000</p>
            </div>
            <div className="hidden md:block w-px h-12 bg-border" />
            <div className="text-center">
              <p className="text-muted-foreground text-sm">연간 비용 절감</p>
              <p className="text-4xl font-bold text-gradient">₩16,200,000</p>
            </div>
          </div>
        </div>

        {/* 중간 CTA */}
        <div className="mt-12 text-center">
          <Link href="/dashboard">
            <Button size="lg" className="gap-2">
              지금 시간 절약 시작하기
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// 후기 섹션
function TestimonialsSection() {
  const testimonials = [
    {
      name: '김민수',
      role: 'UI/UX 디자이너 • 프리랜서 3년차',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=minsu',
      content: 'LifeFlow 덕분에 클라이언트 미팅 후 정리하는 시간이 거의 없어졌어요. AI 요약이 정말 정확해서 놀랐습니다. 월 8시간은 절약되는 것 같아요.',
      rating: 5,
      metric: '월 8시간 절약',
    },
    {
      name: '이서연',
      role: '풀스택 개발자 • 프리랜서 5년차',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=seoyeon',
      content: '인보이스 자동 생성 기능이 최고예요. 예전엔 엑셀로 일일이 작성했는데, 이제 클릭 한 번이면 끝! 덕분에 미수금 관리도 훨씬 편해졌어요.',
      rating: 5,
      metric: '미수금 50% 감소',
    },
    {
      name: '박준혁',
      role: '콘텐츠 크리에이터 • 프리랜서 2년차',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=junhyuk',
      content: '여러 클라이언트 일정을 관리하기 힘들었는데, LifeFlow로 한눈에 볼 수 있어서 정말 편해요. 일정 충돌도 자동으로 알려줘서 실수가 없어졌어요.',
      rating: 5,
      metric: '일정 충돌 0건',
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">사용자 후기</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            프리랜서들의 <span className="text-gradient">실제 경험</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            평균 평점 <span className="font-semibold text-foreground">4.9/5.0</span> • 2,500+ 리뷰
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="bg-card border rounded-2xl p-8 relative group hover:shadow-xl transition-all">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full bg-muted"
                />
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <Badge variant="secondary" className="text-xs">{testimonial.metric}</Badge>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 요금제 섹션
function PricingSection() {
  const plans = [
    {
      name: 'Free',
      price: '₩0',
      period: '영구 무료',
      description: '프리랜서 시작을 위한 필수 기능',
      features: [
        '캘린더 동기화 1개',
        '월 5건 미팅 요약',
        '기본 시간 기록',
        '월 3건 인보이스',
      ],
      cta: '무료로 시작하기',
      popular: false,
    },
    {
      name: 'Pro',
      price: '₩29,000',
      period: '월',
      description: '성장하는 프리랜서를 위한 모든 기능',
      features: [
        '무제한 캘린더 동기화',
        '무제한 AI 미팅 요약 (GPT-4)',
        '고급 타임트래킹 & 리포트',
        '무제한 인보이스',
        '결제 연동 (토스페이먼츠)',
        '우선 이메일 지원',
      ],
      cta: '14일 무료 체험',
      popular: true,
    },
    {
      name: 'Team',
      price: '₩79,000',
      period: '월 / 5인',
      description: '소규모 팀을 위한 협업 기능',
      features: [
        'Pro의 모든 기능',
        '팀 캘린더 공유',
        '프로젝트 협업',
        '팀 리포트 & 분석',
        '관리자 대시보드',
        '전담 계정 매니저',
      ],
      cta: '팀 플랜 문의',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">요금제</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            나에게 맞는 <span className="text-gradient">플랜</span> 선택
          </h2>
          <p className="text-xl text-muted-foreground">
            무료로 시작하고, 필요할 때 업그레이드하세요. 언제든 해지 가능.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={cn(
                'relative bg-card border rounded-2xl p-8 transition-all hover:shadow-xl',
                plan.popular && 'border-primary shadow-lg scale-105'
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                  가장 인기
                </Badge>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-muted-foreground">/ {plan.period}</span>
              </div>
              <p className="text-muted-foreground mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/dashboard" className="block">
                <Button 
                  className="w-full" 
                  variant={plan.popular ? 'default' : 'outline'}
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
        
        {/* 환불 보장 */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <Shield className="w-5 h-5 text-accent" />
            <span>14일 무료 체험 • 언제든 해지 가능 • 숨겨진 비용 없음</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// 최종 CTA 섹션
function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-purple-500/20" />
      <div className="absolute inset-0 bg-dot-pattern opacity-20" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <Badge variant="secondary" className="mb-6 bg-white/10 border-white/20">
          🚀 지금 시작하면 14일 Pro 무료 체험
        </Badge>
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          매월 <span className="text-gradient">27시간</span>을 되찾을 준비가 되셨나요?
        </h2>
        <p className="text-xl text-muted-foreground mb-10">
          신용카드 없이 무료로 시작할 수 있습니다.
          <br />
          2,500명 이상의 프리랜서가 이미 LifeFlow와 함께하고 있습니다.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard">
            <Button size="lg" className="text-lg px-10 py-6 gap-2 shadow-lg">
              지금 무료로 시작하기
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/schedule/demo">
            <Button size="lg" variant="outline" className="text-lg px-10 py-6">
              1:1 데모 예약하기
            </Button>
          </Link>
        </div>
        
        {/* 빠른 설정 안내 */}
        <div className="mt-10 flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-accent" />
            2분 만에 설정 완료
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-accent" />
            신용카드 불필요
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-accent" />
            언제든 해지 가능
          </div>
        </div>
      </div>
    </section>
  );
}

// 푸터
function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Logo className="text-primary" />
              <span className="text-xl font-bold">LifeFlow</span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              프리랜서를 위한 올인원
              <br />
              업무 관리 플랫폼
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-accent" />
              <span>SOC 2 Type II 인증</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">제품</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground transition-colors">기능</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">요금제</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">로드맵</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">업데이트</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">지원</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">도움말 센터</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">문의하기</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">API 문서</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">시스템 상태</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">법적 고지</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">개인정보처리방침</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">이용약관</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">쿠키 정책</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2025 LifeFlow. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Made with ❤️ in Seoul</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// 메인 랜딩페이지
export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <LandingNav />
      <HeroSection />
      <LogoWall />
      <FeaturesSection />
      <WorkflowSection />
      <ResultsGallerySection />
      <ROISection />
      <TestimonialsSection />
      <PricingSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}
