# a11yway — 프로젝트 컨텍스트

## 프로젝트 개요

**a11yway**는 이동약자·휠체어 사용자의 공간 접근성을 설계 단계에서 AI로 분석하고, VR 사용성 테스트를 통해 개선하는 SaaS 플랫폼이다.

- **주요 사용자:** 건축가, 공간 디자이너, 접근성 컨설턴트
- **핵심 기능:** AI 사전 점검 → VR 사용성 테스트 설계 → 히트맵/경로 분석 → 공간 모델 수정 → 리포트 생성

---

## 앱 구조

```
a11yway-app/
├── src/
│   ├── components/
│   │   ├── canvas/       # React Three Fiber 3D 공간 시각화
│   │   ├── layout/       # TopBar, LeftSidebar, RightPanel, BottomBar
│   │   ├── panels/       # AI Assistant, Analysis panels
│   │   └── ui/           # 공통 UI 컴포넌트
│   ├── pages/
│   │   ├── DashboardPage.tsx
│   │   └── AnalysisPage.tsx
│   ├── store/            # Zustand 전역 상태
│   ├── types/            # TypeScript 타입 정의
│   └── data/             # 목업 데이터
```

---

## 기술 스택

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Three Fiber + drei (3D 공간, OrbitControls, Grid)
- Zustand (전역 상태: 선택된 이슈, 필터, AI 메시지, 레이어 가시성)
- React Router v7

---

## 현재 구현 상태

### Dashboard (`/`)
- 프로젝트 목록 (CinOne Multiplex, City Hall Lobby, Central Station Platform)
- 통계 카드 (Active Projects, Issues Found, Avg. Score, Reports Generated)
- 각 프로젝트 접근성 점수 및 상태 배지

### Analysis Workspace (`/project/:id/analysis`)
- **TopBar:** 로고, 프로젝트 드롭다운, AI Pre-check / Model Editor / Create Test / Analysis 탭
- **Left Sidebar (260px):** 원형 접근성 점수(72점), 미션 완료율, 참여자 아바타, 이슈 목록(위험도별), 레이어 토글
- **Center Canvas:** React Three Fiber 3D 씬 — 공간 모델, 히트맵 오버레이(빨강/노랑/초록), 이슈 마커
- **Right Panel (320px):** 미션 완료율, 평균 소요시간 차트, Barrier Indicators, AI Recommendation 카드, 참여자 통계
- **AI Assistant Panel:** 접이식, 빠른 프롬프트 4개, 채팅, 자연어 입력 → 이슈 하이라이트/필터링 자동 실행
- **Bottom Bar:** 2D/3D 토글, Modeling 버튼

---

## 디자인 시스템

### 컬러
```css
--bg-base: #F7F8FA
--bg-surface: #FFFFFF
--primary: #2563EB
--severity-high: #EF4444
--severity-medium: #F59E0B
--severity-low: #10B981
--text-primary: #111827
--text-secondary: #6B7280
--border: #E5E7EB
```

### 레이아웃
- Left Sidebar: 260px 고정
- Right Panel: 320px 고정
- TopBar: 52px 고정
- Center Canvas: flex-1 (나머지 공간)
- 기준 해상도: 1440px 데스크탑

---

## 상세 스펙 참고 파일

더 자세한 화면별 스펙, 컴포넌트 구조, 레퍼런스 이미지 설명은 아래 파일 참고:

- `../a11yway_ui_spec.md` — 전체 UI 구현 스펙 (컬러, 타이포, 화면별 레이아웃, 데이터 타입)
- `../a11yway_project_brief.md` — 프로젝트 배경 및 방향성
- `../a11yway_ui/` — 기존 UI 이미지 (화면별 PNG)
- `../a11yway_reference_image_package/` — 레퍼런스 이미지 + 설명 가이드

---

## 작업 가이드라인

- 디자인 수정 시 반드시 `a11yway_ui_spec.md`의 디자인 시스템 기준을 따를 것
- 3D 시각화는 React Three Fiber 유지
- 컴포넌트 추가 시 기존 `src/components/` 구조에 맞춰 분리할 것
- 상태 관리는 Zustand store 사용
- 새 화면 추가 시 React Router에 라우트 등록할 것
