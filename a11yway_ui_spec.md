# a11yway UI Spec — SaaS Redesign

## 0. 이 문서의 목적

이 문서는 a11yway의 UI를 졸업 전시용 프로토타입에서 SaaS형 제품으로 고도화하기 위한 Claude Code용 구현 스펙이다.
기존 UI 이미지(`a11yway_ui/`) 및 레퍼런스 이미지(`a11yway_reference_image_package/`)를 분석한 결과를 바탕으로 작성되었다.

---

## 1. 프로젝트 개요

**제품명:** a11yway (앨리웨이)
**핵심 기능:** 이동약자·휠체어 사용자의 공간 접근성을 설계 단계에서 AI로 분석하고, VR 사용성 테스트를 통해 개선하는 플랫폼
**주요 사용자:** 건축가, 공간 디자이너, 접근성 컨설턴트
**기술 스택:** React + TypeScript + Tailwind CSS + shadcn/ui + Three.js / React Three Fiber

---

## 2. 현재 UI 분석 — 잘 된 것과 개선할 것

### 유지할 것 (현재 강점)
- 3D 공간 시각화가 중앙을 차지하는 레이아웃 → 유지
- 밝은 라이트 그레이/화이트 톤 → 유지 및 강화
- 우측 패널에 데이터/AI 인사이트 → 유지하되 더 구조화
- 히트맵, 경로, Failure Rate 팝업 등 시각화 → 유지

### 개선할 것
- 하단 탭바 → 상단 네비게이션 + 좌측 사이드바로 재구성
- 우측 패널 정보 위계 불명확 → 섹션별 명확한 카드 구조로 개선
- AI 기능이 배경으로만 존재 → AI 채팅 패널을 독립적인 작업 도구로 강화
- 전체 SaaS 셸(프로젝트 목록, 온보딩, 리포트) 부재 → 추가

---

## 3. 디자인 시스템

### 3.1 컬러

```css
/* Background */
--bg-base: #F7F8FA;          /* 전체 배경 */
--bg-surface: #FFFFFF;        /* 카드, 패널 */
--bg-surface-2: #F0F2F5;     /* 중첩 카드 배경 */

/* Primary */
--primary: #2563EB;           /* 블루 — 핵심 강조 */
--primary-light: #EFF6FF;     /* 블루 배경 */
--primary-dark: #1D4ED8;      /* 호버 */

/* Severity */
--severity-high: #EF4444;     /* 위험 */
--severity-medium: #F59E0B;   /* 주의 */
--severity-low: #10B981;      /* 양호 */
--severity-high-bg: #FEF2F2;
--severity-medium-bg: #FFFBEB;
--severity-low-bg: #ECFDF5;

/* Text */
--text-primary: #111827;
--text-secondary: #6B7280;
--text-tertiary: #9CA3AF;

/* Border */
--border: #E5E7EB;
--border-strong: #D1D5DB;

/* Heatmap (공간 시각화용) */
--heat-high: rgba(239, 68, 68, 0.7);
--heat-medium: rgba(245, 158, 11, 0.5);
--heat-low: rgba(16, 185, 129, 0.3);
```

### 3.2 타이포그래피

```css
/* Font: Inter (Google Fonts) */
--font-display: 600 20px/1.3 'Inter', sans-serif;  /* 화면 제목 */
--font-heading: 600 16px/1.4 'Inter', sans-serif;  /* 섹션 제목 */
--font-body: 400 14px/1.5 'Inter', sans-serif;     /* 본문 */
--font-label: 500 12px/1.4 'Inter', sans-serif;    /* 레이블, 태그 */
--font-mono: 400 12px/1.5 'JetBrains Mono', monospace; /* 수치 데이터 */
```

### 3.3 Spacing & Radius

```css
--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 16px;
--radius-xl: 20px;

--panel-width-left: 260px;
--panel-width-right: 320px;
--topbar-height: 52px;
```

### 3.4 Shadow

```css
--shadow-card: 0 1px 4px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04);
--shadow-panel: 0 4px 24px rgba(0,0,0,0.08);
--shadow-float: 0 8px 32px rgba(0,0,0,0.12);
```

---

## 4. 전체 레이아웃 구조

```
┌─────────────────────────────────────────────────────────┐
│  TOPBAR (52px) — 로고 / 프로젝트명 / 분석 탭 / 유저메뉴    │
├────────────┬──────────────────────────┬─────────────────┤
│  LEFT      │                          │  RIGHT          │
│  SIDEBAR   │   CENTER CANVAS          │  PANEL          │
│  (260px)   │   (flex-1)               │  (320px)        │
│            │   3D / 2D 공간 뷰어       │  AI + 데이터     │
│  프로젝트   │   히트맵 / 경로 / 마커    │  인사이트        │
│  미션       │                          │                 │
│  참여자     │                          │                 │
│  이슈       │                          │                 │
├────────────┴──────────────────────────┴─────────────────┤
│  BOTTOM BAR (44px) — 뷰 모드 토글 / 레이어 컨트롤          │
└─────────────────────────────────────────────────────────┘
```

---

## 5. 화면별 구현 스펙

---

### Screen 1 — AI Pre-check (AI 사전 점검)

**URL:** `/project/:id/precheck`

#### 레이아웃
- Center: 3D 공간 모델 (Three.js / React Three Fiber)
  - 문제 예상 지점에 경고 마커 (주황 삼각형 아이콘)
  - 마커 클릭 시 floating 팝업: 문제명 + 개선 제안 + "Apply Suggestion" 버튼
- Right Panel: AI Pre Check 패널

#### Right Panel — AI Pre Check

```
┌─────────────────────────────┐
│ AI Pre Check           [×]  │
├─────────────────────────────┤
│ [Circulation Path] [Obstacles] [Sensor Availability]  │
│  (탭 형태 필터)                │
├─────────────────────────────┤
│ Suggested Missions          │
│                             │
│ ┌─────────────────────────┐ │
│ │ Route to Theater Mission│ │
│ │ Evaluate the efficiency │ │
│ │ of the primary route... │ │
│ │ [HIGH ●] [MED ●]        │ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ Ticket Pickup Mission   │ │
│ │ ...                     │ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ Buy Popcorn             │ │
│ │ Entry difficulty due to │ │
│ │ no automatic door       │ │
│ │ · Lack of ramp          │ │
│ │ · Trip hazard           │ │
│ └─────────────────────────┘ │
├─────────────────────────────┤
│ [Apply All AI Fixes  →]     │
└─────────────────────────────┘
```

#### Bottom Bar
```
[AI Pre-check ●] [Model Editor] [Create Test] [⚙] [↺] [⋮]
```
현재 단계 강조 표시 (filled pill)

---

### Screen 2 — Usability Test Builder (사용성 테스트 생성)

**URL:** `/project/:id/create-test`

#### 레이아웃
- Center: 3D 공간 (배경) + 미션 경로 빨간 선 표시
- Center Overlay: 두 개의 사이드 패널이 중앙에 떠 있는 구조 (모달 아님, 인라인 패널)

#### Left Modal Panel — Subtask 설정

```
┌──────────────────────────┐
│ Subtask 1            [×] │
├──────────────────────────┤
│ Mission                  │
│ [Pick up ticket at kiosk]│
│                          │
│ Description              │
│ [Enter a description   ] │
│                          │
│ Mission Type             │
│ [Free Explore] [Goal-based ●] │
│ [Problem-solving] [Detection] │
│                          │
│ Data to be Measured      │
│ [Data 1 ▾] [Type ▾]     │
│ [Enter details         ] │
│ [+ Add Item]             │
│                          │
│ Success Criteria         │
│ [Criteria 1 ▾] [Type ▾] │
│                          │
│ [Save Mission →]         │
└──────────────────────────┘
```

#### Right Modal Panel — Usability Test 전체 구조

```
┌──────────────────────────┐
│ ← Usability Test         │
├──────────────────────────┤
│ Description              │
│ Be seated in the theater │
│ within 20 minutes        │
│                          │
│ Subtask 1 ●              │
│ Pick up ticket at kiosk  │
│                          │
│ Subtask 2 ○              │
│ Take a seat in           │
│ wheelchair-accessible    │
│ seating (Theater 6)      │
│                          │
│ [+ Add Subtask]          │
│                          │
│ [Preview Test] [Launch Test →] │
└──────────────────────────┘
```

---

### Screen 3 — Analysis Dashboard (분석 결과 대시보드)

**URL:** `/project/:id/analysis`

이 화면은 히트맵, 경로, 상세 데이터를 통합 제공하는 허브 화면이다.

#### Top Navigation Tabs
```
[Overview] [Heatmap ●] [Paths] [Participants] [Report]
```

#### Left Sidebar

```
┌────────────────────┐
│ Spatial             │
│ Accessibility       │
│ Analysis            │
│                     │
│ CinOne Multiplex    │
│ · W                 │
│                     │
│ Accessibility Score │
│  ┌──────────┐       │
│  │    72    │       │
│  │   ████   │ Good  │
│  └──────────┘       │
│ The space is mostly │
│ accessible...       │
│           [>]       │
│                     │
│ ─── Missions ───    │
│ ○ Mission 1: Pick   │
│   up ticket...  67% │
│ ○ Mission 2: Take   │
│   wheelchair...  —  │
└────────────────────┘
```

#### Center Canvas

- **Heatmap 탭:** 3D 공간 위 히트맵 오버레이
  - 빨강(high risk) → 노랑(medium) → 초록(low) 그라디언트
  - 마커 클릭 시 Failure Rate 팝업:
    ```
    ┌──────────────────────────┐
    │ 68% Failure Rate    [→]  │
    │ · Issue: Sensor is too high  │
    │ · AI Recommendation: Lower  │
    │   sensor by 15 cm          │
    │ [Suggest Suggestion]       │
    └──────────────────────────┘
    ```

- **Paths 탭:** 2D 탑뷰 전환, 경로 선 오버레이
  - 파란 선: 정상 완료 경로
  - 빨간 선: 실패/이탈 경로
  - 경로 교차점에 위험 마커

#### Right Panel

```
┌──────────────────────────┐
│ Overview              [↗]│
├──────────────────────────┤
│ Mission 1: Pick up...  67%│
│ Mission 2: Take a seat  — │
├──────────────────────────┤
│ Avg. Completion Time     │
│  17m 34s                 │
│ [바 차트: 시간 분포]        │
├──────────────────────────┤
│ Barrier Indicators       │
│         [DRC Suggestions]│
│ Drop-off Rate  Issues    │
│     72%         4.8      │
│ Items Used               │
│     8.9                  │
│ [████████░░] 8.9 / 10    │
├──────────────────────────┤
│ AI Recommendation        │
│ Lower sensor by 15 cm    │
│ Failure Rate 68% → 32%   │
│ [분포 그래프]              │
└──────────────────────────┘
```

#### Bottom Bar (뷰 모드 토글)
```
[2D] [3D ●] [⊙ Modeling ▾]
```

---

### Screen 4 — Spatial Modeling Edit Mode (공간 모델링 수정)

**URL:** `/project/:id/modeling`

#### Left Toolbar (아이콘 세로 툴바, 40px 너비)

```
[Edit]
[Path]
─────
[Measure]
─────
[Layers]
─────
[Settings]
```

#### Center Canvas — 3D 편집 모드

- 선택된 오브젝트: 파란 바운딩 박스 + 파란 화살표 (이동/회전 핸들)
- 오브젝트 위에 치수 레이블 (예: "1800mm")
- Quick Presets 패널 (선택 시 상단에 floating):
  ```
  ┌────────────────────────────────┐
  │ Quick Presets              [×] │
  │ Apply accessibility-friendly   │
  │ dimensions quickly             │
  │ [Compact] [Standard ●] [Accessible] │
  │  1220mm     1820mm       2206mm │
  └────────────────────────────────┘
  ```

#### Right Panel — Element Properties + Accessibility Impact

```
┌──────────────────────────────┐
│ Element Properties           │
├──────────────────────────────┤
│ [Dimensions] [Position] [Rotation] │
│                              │
│ Position                     │
│ 1800 mm ────────── 2200 mm   │
│         [슬라이더]            │
│                              │
│ Height                       │
│ 820 mm ─────────── 1050 mm   │
│                              │
│ Depth                        │
│ 730 mm ──────────── 900 mm   │
│                              │
├──────────────────────────────┤
│ Accessibility Impact  [HIGH] │
│                              │
│ Path Width  WheelchairTurn  Crowd│
│  +400mm      +32%          +20%│
│                              │
│ Change Summary               │
│ ✓ Path width increased to 400mm│
│ ✓ Obstacle repositioned at entry│
└──────────────────────────────┘
```

#### Top Right Button
```
[Save Changes]  (파란 CTA 버튼)
```

---

### Screen 5 — Detailed Data Analysis (상세 데이터 분석)

**URL:** `/project/:id/analysis/detail`

기본적으로 Screen 3 (Heatmap 탭)과 동일한 레이아웃이지만, 특정 마커 선택 시 Failure Rate 상세 팝업 표시.

#### Failure Rate Popup (Center Overlay)

```
┌────────────────────────────┐
│ Failure Rate          68%  │
├────────────────────────────┤
│ · Issue: Sensor is too high│
│ · AI Recommendation:       │
│   Lower sensor by 15 cm    │
│                            │
│ [Apply Suggestion →]       │
└────────────────────────────┘
```

#### Bottom Analysis Tabs
```
[Default ●] [Heatmap] [Navigation]
```

---

### Screen 6 — Assistive Item Cards (VR 참여자 화면)

**URL:** `/vr/session/:id/items`

이 화면은 VR 참여자가 보는 화면으로, 어두운 배경에 glassmorphism 카드 UI 사용.

#### 디자인 방향
- 배경: 어두운 VR 환경 (rgba 오버레이)
- 카드: 반투명 흰색 + blur backdrop (`backdrop-filter: blur(20px)`)
- 선택된 카드: 밝은 글로우 효과 + scale 업

#### 카드 구조

```
┌─────────────────────────────────────────┐
│  [카드1]          [카드2 ●]    [카드3]   │
│                                         │
│  Reduce           Raise         Jump     │
│  Body Size        Wheelchair    Over     │
│                                         │
│  [아이콘]         [아이콘]     [아이콘]  │
│                                         │
│  50% Smaller      +50cm Height  Up to 30cm│
│                                         │
│              [ ⊘ CLOSE ]               │
└─────────────────────────────────────────┘
```

카드는 flex row, 중앙 정렬, 3개 카드 중 선택된 카드는 더 크게 (scale: 1.05), 좌우 카드는 약간 투명 (opacity: 0.7).

---

## 6. AI Assistant 패널 (공통 컴포넌트)

모든 분석 화면에서 Right Panel 하단에 접이식(collapsible) AI 채팅 패널을 포함한다.

### AI 채팅 패널 구조

```
┌──────────────────────────────┐
│ AI Assistant          [─]   │
├──────────────────────────────┤
│ 현재 선택: Corridor near     │
│ restroom — Severity: HIGH    │
├──────────────────────────────┤
│ 추천 질문:                   │
│ [위험 구간만 보여줘]           │
│ [대체 경로 찾아줘]            │
│ [리포트에 추가해줘]           │
├──────────────────────────────┤
│ AI 응답:                     │
│ "위험도 High 이슈 3개를 필터  │
│  링했습니다. 입구 경사로와 복  │
│  도 회전 구간이 핵심 문제입니다."│
│                              │
│ [필터 적용됨: High only]      │
│ [리포트에 추가 →]            │
├──────────────────────────────┤
│ [입력창                 → ]  │
└──────────────────────────────┘
```

### AI Action Types (TypeScript)

```ts
type AIAction =
  | { type: "HIGHLIGHT_ISSUE"; issueId: string }
  | { type: "FILTER_BY_SEVERITY"; severity: "low" | "medium" | "high" }
  | { type: "GENERATE_REPORT"; format: "summary" | "detailed" | "presentation" }
  | { type: "CREATE_ALTERNATIVE_ROUTE"; from: string; to: string }
  | { type: "COMPARE_BEFORE_AFTER"; targetId: string }
  | { type: "UPDATE_ANALYSIS_CRITERIA"; userType: "wheelchair" | "elderly" | "stroller" }
  | { type: "ADD_RECOMMENDATION"; issueId: string; recommendation: string };

type AIResponse = {
  message: string;
  actions?: AIAction[];
};
```

---

## 7. 네비게이션 구조

### Top Bar

```
[a11y logo] [Movie Theater Test ▾]   [AI Pre-check] [Model Editor] [Create Test] [Analysis]    [👤 User]
```

- 좌측: 로고 + 프로젝트명 드롭다운
- 중앙: 현재 워크플로우 단계 탭
- 우측: 유저 메뉴

### 좌측 사이드바 (Analysis 화면에서만)

```
┌──────────────────┐
│ Project          │
│ └ Movie Theater  │
│                  │
│ Missions         │
│ ├ Mission 1  67% │
│ └ Mission 2   —  │
│                  │
│ Participants     │
│ ├ P01            │
│ ├ P02            │
│ └ +12 more       │
│                  │
│ Issues           │
│ ├ ● High    (3)  │
│ ├ ◑ Medium  (7)  │
│ └ ○ Low     (4)  │
│                  │
│ Layers           │
│ ☑ Heatmap        │
│ ☑ Routes         │
│ ☐ Markers        │
└──────────────────┘
```

---

## 8. 데이터 타입 구조

```ts
type Project = {
  id: string;
  name: string;
  spaceType: string;
  accessibilityScore: number;
  issues: AccessibilityIssue[];
  routes: Route[];
  missions: Mission[];
};

type AccessibilityIssue = {
  id: string;
  title: string;
  location: string;
  severity: "low" | "medium" | "high";
  category: "width" | "slope" | "threshold" | "turning" | "obstacle" | "route";
  description: string;
  userImpact: string;
  recommendation: string;
  coordinates: { x: number; y: number; z?: number };
  failureRate?: number;
};

type Mission = {
  id: string;
  title: string;
  description: string;
  subtasks: Subtask[];
  completionRate: number;
  avgCompletionTime: number;
};

type Subtask = {
  id: string;
  title: string;
  missionType: "free_explore" | "goal_based" | "problem_solving" | "detection";
  successCriteria: string[];
};

type Route = {
  id: string;
  participantId: string;
  status: "completed" | "failed" | "partial";
  path: { x: number; y: number }[];
  issueIds: string[];
};
```

---

## 9. 레퍼런스 이미지 → 구현 매핑

| 레퍼런스 파일 | 적용 대상 | 참고 포인트 |
|---|---|---|
| `ref_01_vr_item_card_reference.png` | Screen 6 (Assistive Item Cards) | 어두운 배경 위 반투명 floating 카드 |
| `ref_02_route_visualization_reference.png` | Screen 3 Paths 탭 | 공간 위 경로 레이어링, 카드+경로 결합 |
| `ref_03_designer_dashboard_layout_reference.png` | Screen 3, 5 | 좌측 데이터 카드 + 중앙 맵 + 우측 알림 구조 |
| `ref_04_saas_minimal_graphic_style_reference.png` | 전체 카드 컴포넌트 | 기능 카드 그리드, 미니멀 SaaS 스타일 |
| `ref_05_sidebar_layout_reference.png` | 좌측 사이드바 | 밝은 톤 + 좌측 패널 + 중앙 넓은 워크스페이스 |
| `ref_06_ai_llm_editing_reference.png` | AI Assistant 패널 | 작업물 위 AI 오버레이, 자연어 입력+액션 통합 |
| `ref_07_tone_color_reference.png` | 전체 UI 톤 | 밝고 깨끗한 SaaS, 블랙 포인트 선택 상태 |

---

## 10. 구현 우선순위

### Phase 1 — 핵심 레이아웃 셸 (먼저 구현)
1. Top Bar 컴포넌트
2. Left Sidebar 컴포넌트
3. Right Panel 컴포넌트 (빈 상태)
4. Center Canvas 영역 (Three.js placeholder)
5. Bottom Bar 컴포넌트
6. 전체 라우팅 구조

### Phase 2 — 분석 화면
1. Screen 3 — Heatmap 탭 (히트맵 + 우측 패널 데이터)
2. Screen 3 — Paths 탭 (경로 시각화)
3. Screen 1 — AI Pre-check (마커 + AI 제안 패널)
4. Screen 4 — Modeling Edit (오브젝트 선택 + 프로퍼티 패널)

### Phase 3 — AI + 부가 기능
1. AI Assistant 채팅 패널
2. Screen 2 — Test Builder
3. Screen 6 — VR Item Cards
4. Report 화면

---

## 11. Claude Code 구현 지시사항

다음 지시사항을 Claude Code에 전달하여 구현을 시작한다.

```
이 문서(a11yway_ui_spec.md)와 함께 제공된 기존 UI 이미지(a11yway_ui/ 폴더)를 참고하여
a11yway SaaS UI를 구현해주세요.

기술 스택:
- React + TypeScript + Vite
- Tailwind CSS
- shadcn/ui (컴포넌트 기반)
- React Three Fiber (3D 공간 시각화)
- React Router (라우팅)
- Zustand (상태 관리)

구현 순서:
1. 프로젝트 초기 세팅 (Vite + React + TS + Tailwind + shadcn 설치)
2. 전체 레이아웃 셸: TopBar + LeftSidebar + RightPanel + CenterCanvas + BottomBar
3. Section 3 디자인 스펙에 따라 Analysis Dashboard 화면 구현
4. 나머지 화면 순차 구현

디자인 규칙:
- 배경: #F7F8FA, 패널/카드: #FFFFFF
- 주요 강조색: #2563EB (파란색)
- 폰트: Inter
- 모든 패널은 shadow-card 적용
- 좌측 사이드바 260px, 우측 패널 320px 고정 너비
- 중앙 캔버스는 flex-1로 나머지 공간 차지

주의사항:
- 현재 UI의 밝은 라이트 그레이 톤을 유지할 것
- 3D 공간 시각화는 React Three Fiber로 구현할 것
- AI Assistant 패널은 우측 패널 하단에 접이식으로 구현할 것
- 반응형보다 데스크탑 1440px 기준 레이아웃을 우선 구현할 것
```
