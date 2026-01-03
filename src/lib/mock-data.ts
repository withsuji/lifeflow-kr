// 한국어 목업 데이터

export const mockUser = {
  id: 'user-1',
  name: '김수지',
  email: 'suji.kim@example.com',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=suji',
  role: '프리랜서',
  timezone: 'Asia/Seoul',
  availability: [
    { day: 1, start: '09:00', end: '18:00' }, // 월요일
    { day: 2, start: '09:00', end: '18:00' }, // 화요일
    { day: 3, start: '09:00', end: '18:00' }, // 수요일
    { day: 4, start: '09:00', end: '18:00' }, // 목요일
    { day: 5, start: '09:00', end: '17:00' }, // 금요일
  ],
};

export const mockEvents = [
  {
    id: 'event-1',
    title: '주간 스탠드업 미팅',
    start: new Date(2025, 0, 6, 9, 0),
    end: new Date(2025, 0, 6, 9, 30),
    type: 'meeting' as const,
    attendees: ['박지민', '이서준'],
  },
  {
    id: 'event-2',
    title: '집중 작업 시간',
    start: new Date(2025, 0, 6, 10, 0),
    end: new Date(2025, 0, 6, 12, 0),
    type: 'focus' as const,
  },
  {
    id: 'event-3',
    title: '고객 미팅 - ABC 코퍼레이션',
    start: new Date(2025, 0, 6, 14, 0),
    end: new Date(2025, 0, 6, 15, 0),
    type: 'meeting' as const,
    attendees: ['김철수 (ABC)'],
  },
  {
    id: 'event-4',
    title: '디자인 리뷰',
    start: new Date(2025, 0, 7, 11, 0),
    end: new Date(2025, 0, 7, 12, 0),
    type: 'meeting' as const,
    attendees: ['최디자이너'],
  },
  {
    id: 'event-5',
    title: '집중 작업 시간',
    start: new Date(2025, 0, 7, 14, 0),
    end: new Date(2025, 0, 7, 17, 0),
    type: 'focus' as const,
  },
  {
    id: 'event-6',
    title: '프로젝트 킥오프',
    start: new Date(2025, 0, 8, 10, 0),
    end: new Date(2025, 0, 8, 11, 30),
    type: 'meeting' as const,
    attendees: ['전체 팀'],
  },
];

export const mockMeetingSummaries = [
  {
    id: 'meeting-1',
    title: '주간 스탠드업 미팅',
    date: '2025년 1월 6일',
    attendees: ['박지민', '이서준'],
    status: '완료',
    summary: `## 논의 내용
- 지난주 진행 상황 공유
- 이번 주 우선순위 확정
- 기술적 이슈 논의

## 결정 사항
1. 프론트엔드 리팩토링 이번 주 완료
2. API 문서화 작업 시작

## 액션 아이템
- [ ] 박지민: 컴포넌트 라이브러리 업데이트 (1/10까지)
- [ ] 이서준: 성능 테스트 결과 공유 (1/8까지)
- [ ] 김수지: 디자인 리뷰 일정 조율`,
    transcript: `[09:00] 김수지: 좋은 아침이에요, 시작할까요?
[09:01] 박지민: 네, 지난주에 컴포넌트 리팩토링 80% 완료했습니다.
[09:03] 이서준: 저는 성능 모니터링 도구 설정을 마쳤어요.
[09:05] 김수지: 좋네요. 이번 주 우선순위에 대해 이야기해볼까요?
...`,
  },
  {
    id: 'meeting-2',
    title: '고객 미팅 - ABC 코퍼레이션',
    date: '2025년 1월 6일',
    attendees: ['김철수 (ABC)'],
    status: '완료',
    summary: `## 논의 내용
- 신규 프로젝트 요구사항 협의
- 일정 및 예산 논의
- 다음 단계 확인

## 결정 사항
1. 1차 MVP 2월 말 출시 목표
2. 주간 진행 상황 미팅 진행

## 액션 아이템
- [ ] 견적서 작성 및 전달 (1/10까지)
- [ ] 상세 요구사항 문서 작성`,
    transcript: `[14:00] 김수지: 안녕하세요, 김철수 님. 오늘 미팅 감사합니다.
[14:02] 김철수: 네, 프로젝트에 대해 자세히 논의하고 싶었습니다...`,
  },
  {
    id: 'meeting-3',
    title: '디자인 리뷰',
    date: '2025년 1월 7일',
    attendees: ['최디자이너'],
    status: '예정',
    summary: '',
    transcript: '',
  },
];

export const mockTimeEntries = [
  {
    id: 'time-1',
    date: new Date(2025, 0, 6),
    project: 'ABC 코퍼레이션 웹사이트',
    description: '랜딩 페이지 개발',
    hours: 4.5,
    billable: true,
    hourlyRate: 50000,
  },
  {
    id: 'time-2',
    date: new Date(2025, 0, 6),
    project: 'ABC 코퍼레이션 웹사이트',
    description: '미팅 및 커뮤니케이션',
    hours: 1.0,
    billable: true,
    hourlyRate: 50000,
  },
  {
    id: 'time-3',
    date: new Date(2025, 0, 5),
    project: 'XYZ 앱 프로젝트',
    description: 'API 통합 작업',
    hours: 6.0,
    billable: true,
    hourlyRate: 60000,
  },
  {
    id: 'time-4',
    date: new Date(2025, 0, 5),
    project: '내부 작업',
    description: '포트폴리오 업데이트',
    hours: 2.0,
    billable: false,
    hourlyRate: 0,
  },
  {
    id: 'time-5',
    date: new Date(2025, 0, 4),
    project: 'XYZ 앱 프로젝트',
    description: 'UI 컴포넌트 개발',
    hours: 5.5,
    billable: true,
    hourlyRate: 60000,
  },
];

export const mockInvoices = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-2025-001',
    client: 'ABC 코퍼레이션',
    amount: 2750000,
    status: 'paid' as const,
    issueDate: new Date(2025, 0, 1),
    dueDate: new Date(2025, 0, 15),
    paidDate: new Date(2025, 0, 10),
  },
  {
    id: 'inv-2',
    invoiceNumber: 'INV-2025-002',
    client: 'XYZ 테크',
    amount: 3600000,
    status: 'sent' as const,
    issueDate: new Date(2025, 0, 3),
    dueDate: new Date(2025, 0, 17),
  },
  {
    id: 'inv-3',
    invoiceNumber: 'INV-2024-012',
    client: '스타트업 DEF',
    amount: 1800000,
    status: 'overdue' as const,
    issueDate: new Date(2024, 11, 15),
    dueDate: new Date(2024, 11, 29),
  },
  {
    id: 'inv-4',
    invoiceNumber: 'INV-2025-003',
    client: 'GHI 컨설팅',
    amount: 4200000,
    status: 'draft' as const,
    issueDate: new Date(2025, 0, 6),
    dueDate: new Date(2025, 0, 20),
  },
];

export const mockRevenueData = [
  { month: '8월', 수익: 4200000, 목표: 5000000 },
  { month: '9월', 수익: 5800000, 목표: 5000000 },
  { month: '10월', 수익: 4900000, 목표: 5500000 },
  { month: '11월', 수익: 6200000, 목표: 5500000 },
  { month: '12월', 수익: 7100000, 목표: 6000000 },
  { month: '1월', 수익: 5400000, 목표: 6000000 },
];

export const mockRecentActivity = [
  {
    id: 'activity-1',
    type: 'invoice_paid',
    title: '결제 완료',
    description: 'ABC 코퍼레이션에서 ₩2,750,000 결제',
    time: '2시간 전',
    icon: 'check-circle',
  },
  {
    id: 'activity-2',
    type: 'meeting_scheduled',
    title: '미팅 예약됨',
    description: '디자인 리뷰 - 1월 7일 오전 11시',
    time: '5시간 전',
    icon: 'calendar',
  },
  {
    id: 'activity-3',
    type: 'time_logged',
    title: '시간 기록됨',
    description: '6시간 - XYZ 앱 프로젝트',
    time: '어제',
    icon: 'clock',
  },
  {
    id: 'activity-4',
    type: 'invoice_sent',
    title: '인보이스 발송됨',
    description: 'INV-2025-002를 XYZ 테크에 발송',
    time: '2일 전',
    icon: 'send',
  },
];

