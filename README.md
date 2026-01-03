# LifeFlow - 프리랜서를 위한 올인원 업무 관리 플랫폼

> **흩어진 업무를 하나로 연결하세요**  
> 일정 관리, AI 미팅 요약, 시간 기록, 인보이스까지 - 매월 27시간의 관리 업무를 자동화합니다.

[![Next.js](https://img.shields.io/badge/Next.js-15.3.3-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.1-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)

---

## 📋 목차

- [프로젝트 개요](#-프로젝트-개요)
- [주요 기능](#-주요-기능)
- [기술 스택](#-기술-스택)
- [시작하기](#-시작하기)
- [프로젝트 구조](#-프로젝트-구조)
- [랜딩페이지 가이드](#-랜딩페이지-가이드)
- [문서](#-문서)

---

## 🎯 프로젝트 개요

LifeFlow는 프리랜서와 1인 사업자를 위한 **올인원 업무 관리 플랫폼**입니다.

### 해결하는 문제

프리랜서들은 여러 도구를 사용하여 업무를 관리합니다:
- 📅 캘린더 앱 (일정 관리)
- 📝 노트 앱 (미팅 기록)
- ⏱️ 시간 추적 앱 (작업 시간 기록)
- 📊 스프레드시트 (인보이스 작성)

**LifeFlow는 이 모든 것을 하나로 통합합니다.**

### 핵심 가치

| 지표 | 수치 |
|------|------|
| 월간 시간 절약 | **27시간** |
| 월간 비용 절감 | **₩1,350,000** (시급 5만원 기준) |
| 연간 비용 절감 | **₩16,200,000** |

---

## ✨ 주요 기능

### 1. 스마트 일정 동기화
- Google, Outlook 캘린더 실시간 연동
- 자동 충돌 감지 및 알림
- 스마트 리마인더

### 2. AI 미팅 요약
- GPT-4 기반 자동 요약 생성
- 핵심 결정사항 추출
- 액션 아이템 자동 분류

### 3. 정밀 시간 기록
- 원클릭 타이머
- 프로젝트별 자동 분류
- 상세 리포트 생성

### 4. 자동 인보이스
- 기록된 시간 기반 자동 생성
- 원클릭 발송
- 결제 상태 추적

---

## 🛠 기술 스택

### Frontend
- **Framework:** Next.js 15.3.3 (App Router, Turbopack)
- **UI Library:** React 18.3.1
- **Styling:** TailwindCSS 3.4.1, tailwindcss-animate
- **Components:** Radix UI (shadcn/ui)
- **Charts:** Recharts 2.15.1
- **Forms:** React Hook Form, Zod
- **Icons:** Lucide React

### Backend (계획)
- **Framework:** Spring Boot (Java)
- **Database:** PostgreSQL
- **AI:** OpenAI GPT-4
- **Payment:** 토스페이먼츠

---

## 🚀 시작하기

### 사전 요구사항

- Node.js 18+ 
- npm 또는 yarn

### 설치

```bash
# 저장소 클론
git clone https://github.com/your-org/lifeflow.git
cd lifeflow/lifeflow-kr

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

개발 서버가 `http://localhost:9003`에서 실행됩니다.

### 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 (Turbopack, port 9003) |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 프로덕션 서버 실행 |
| `npm run lint` | ESLint 실행 |
| `npm run typecheck` | TypeScript 타입 체크 |

---

## 📁 프로젝트 구조

```
lifeflow-kr/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # 🎯 랜딩페이지
│   │   ├── layout.tsx         # 루트 레이아웃
│   │   ├── globals.css        # 글로벌 스타일
│   │   ├── (app)/             # 앱 라우트 그룹
│   │   │   ├── dashboard/     # 대시보드
│   │   │   ├── calendar/      # 캘린더
│   │   │   ├── meetings/      # 미팅
│   │   │   ├── time-tracking/ # 시간 기록
│   │   │   ├── invoices/      # 인보이스
│   │   │   └── settings/      # 설정
│   │   └── schedule/          # 스케줄링 링크
│   ├── components/
│   │   ├── ui/               # shadcn/ui 컴포넌트
│   │   ├── dashboard/        # 대시보드 컴포넌트
│   │   ├── calendar/         # 캘린더 컴포넌트
│   │   ├── icons.tsx         # 아이콘
│   │   └── theme-*.tsx       # 테마 관련
│   ├── hooks/                # 커스텀 훅
│   └── lib/                  # 유틸리티
├── docs/                     # 문서
│   └── LANDING_PAGE_CHECKLIST_EVALUATION.md
├── public/                   # 정적 파일
├── tailwind.config.ts        # Tailwind 설정
└── tsconfig.json             # TypeScript 설정
```

---

## 🎨 랜딩페이지 가이드

### 개요

랜딩페이지는 **C 유형 (결과 지향형)** 전략을 기반으로 설계되었습니다.

> 복잡한 과정을 줄여주는 자동화 솔루션으로서, **편의성**과 **결과물**에 집중합니다.

### 구조

```
LandingPage
├── LandingNav          # 고정 네비게이션
├── HeroSection         # 히어로 (타이핑 애니메이션 + 인터랙티브 데모)
├── LogoWall            # 신뢰 증거 (기업 로고)
├── FeaturesSection     # 핵심 기능 4가지
├── WorkflowSection     # 워크플로우 다이어그램 (Input-Output)
├── ResultsGallerySection # 결과물 갤러리 ⭐ C유형 핵심
├── ROISection          # Before & After 비교 ⭐ C유형 핵심
├── TestimonialsSection # 사용자 후기
├── PricingSection      # 요금제
├── FinalCTA            # 최종 CTA
└── Footer              # 푸터
```

### 체크리스트 점수

| 영역 | 점수 |
|------|------|
| 핵심 필수요소 | 6/6 ✅ |
| C유형 전략 요소 | 3/3 ✅ |
| **총점** | **9/9 (100%)** |

자세한 평가 결과는 [`docs/LANDING_PAGE_CHECKLIST_EVALUATION.md`](./docs/LANDING_PAGE_CHECKLIST_EVALUATION.md)를 참조하세요.

### 주요 디자인 특징

- 🎨 라이트/다크 모드 지원
- ✨ 그라디언트 텍스트 및 배경 애니메이션
- 🔮 글래스모피즘 네비게이션
- 📱 반응형 디자인 (모바일/태블릿/데스크톱)
- 🇰🇷 한국어 최적화 (Pretendard 폰트)

---

## 📚 문서

| 문서 | 설명 |
|------|------|
| [랜딩페이지 체크리스트 평가](./docs/LANDING_PAGE_CHECKLIST_EVALUATION.md) | 랜딩페이지 품질 평가 결과 |

---

## 📄 라이선스

MIT License

---

## 🤝 기여

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

<div align="center">
  <p>Made with ❤️ in Seoul</p>
  <p>© 2025 LifeFlow. All rights reserved.</p>
</div>

