import { create } from 'zustand'
import type { Project, AccessibilityIssue, AIMessage, Severity, ViewMode, CanvasTab, UserType } from '@/types'
import { mockProject } from '@/data/mockData'

interface AppState {
  project: Project
  selectedIssueId: string | null
  severityFilter: Severity | 'all'
  viewMode: ViewMode
  activeTab: CanvasTab
  aiMessages: AIMessage[]
  aiPanelOpen: boolean
  highlightedIssueIds: string[]
  selectedUserType: UserType
  layerVisibility: {
    heatmap: boolean
    routes: boolean
    markers: boolean
  }

  // actions
  selectIssue: (id: string | null) => void
  setSeverityFilter: (filter: Severity | 'all') => void
  setViewMode: (mode: ViewMode) => void
  setActiveTab: (tab: CanvasTab) => void
  sendAIMessage: (content: string) => void
  toggleAIPanel: () => void
  setHighlightedIssues: (ids: string[]) => void
  setUserType: (type: UserType) => void
  toggleLayer: (layer: 'heatmap' | 'routes' | 'markers') => void
}

const simulateAIResponse = (message: string, issues: AccessibilityIssue[]): { content: string; highlightIds: string[]; filterSeverity?: Severity } => {
  const lower = message.toLowerCase()

  if (lower.includes('위험') || lower.includes('high') || lower.includes('심각')) {
    const highIssues = issues.filter(i => i.severity === 'high')
    return {
      content: `위험도 High 이슈 ${highIssues.length}개를 필터링했습니다. 입구 센서 위치, 복도 회전 반경 부족, 경사로 기울기가 핵심 문제입니다. 이 세 가지를 먼저 개선하면 전체 접근성 점수가 약 15점 향상될 것으로 예상됩니다.`,
      highlightIds: highIssues.map(i => i.id),
      filterSeverity: 'high',
    }
  }

  if (lower.includes('대체 경로') || lower.includes('alternative')) {
    return {
      content: `입구에서 Theater 6까지의 대체 경로를 분석했습니다. East Wing 경사로 대신 West Wing 엘리베이터를 통한 경로가 더 접근성이 높습니다. 해당 경로의 예상 접근성 점수는 85점입니다.`,
      highlightIds: ['issue-003', 'issue-005'],
    }
  }

  if (lower.includes('리포트') || lower.includes('report')) {
    return {
      content: `현재 분석 결과를 기반으로 리포트 초안을 작성했습니다.\n\n**핵심 문제 3가지:**\n1. 센서 높이 부적합 (실패율 68%)\n2. 복도 회전 반경 부족 (실패율 54%)\n3. 경사로 기울기 초과 (실패율 72%)\n\n리포트에 추가하시겠습니까?`,
      highlightIds: ['issue-001', 'issue-002', 'issue-003'],
    }
  }

  if (lower.includes('고령자') || lower.includes('elderly')) {
    return {
      content: `고령자 기준으로 분석 조건을 변경했습니다. 고령자의 경우 휠체어 사용자 기준보다 통로 폭과 조명 기준이 완화되지만, 바닥 마찰계수와 핸드레일 연속성이 더 중요합니다. 이 기준으로 재분석 시 접근성 점수는 78점으로 상승합니다.`,
      highlightIds: ['issue-006', 'issue-007'],
    }
  }

  return {
    content: `현재 공간에서 총 ${issues.length}개의 접근성 이슈가 발견되었습니다. 가장 시급한 문제는 **입구 센서 위치** 문제로 실패율이 68%에 달합니다. 어떤 이슈를 먼저 살펴보시겠습니까?`,
    highlightIds: [],
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  project: mockProject,
  selectedIssueId: null,
  severityFilter: 'all',
  viewMode: '3d',
  activeTab: 'heatmap',
  aiMessages: [
    {
      id: 'init-1',
      role: 'assistant',
      content: 'CinOne Multiplex 접근성 분석이 완료되었습니다. 총 7개의 이슈가 발견되었으며, 그 중 3개는 High 위험도입니다. 무엇을 먼저 확인하시겠습니까?',
      timestamp: new Date(),
    },
  ],
  aiPanelOpen: true,
  highlightedIssueIds: [],
  selectedUserType: 'wheelchair',
  layerVisibility: {
    heatmap: true,
    routes: true,
    markers: true,
  },

  selectIssue: (id) => set({ selectedIssueId: id }),

  setSeverityFilter: (filter) => set({ severityFilter: filter }),

  setViewMode: (mode) => set({ viewMode: mode }),

  setActiveTab: (tab) => set({ activeTab: tab }),

  sendAIMessage: (content) => {
    const { project, aiMessages } = get()
    const userMsg: AIMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    }

    set({ aiMessages: [...aiMessages, userMsg] })

    // Simulate AI response
    setTimeout(() => {
      const response = simulateAIResponse(content, project.issues)
      const assistantMsg: AIMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: response.content,
        timestamp: new Date(),
      }
      set(state => ({
        aiMessages: [...state.aiMessages, assistantMsg],
        highlightedIssueIds: response.highlightIds,
        severityFilter: response.filterSeverity ?? state.severityFilter,
      }))
    }, 800)
  },

  toggleAIPanel: () => set(state => ({ aiPanelOpen: !state.aiPanelOpen })),

  setHighlightedIssues: (ids) => set({ highlightedIssueIds: ids }),

  setUserType: (type) => set({ selectedUserType: type }),

  toggleLayer: (layer) => set(state => ({
    layerVisibility: {
      ...state.layerVisibility,
      [layer]: !state.layerVisibility[layer],
    },
  })),
}))
