export type Severity = 'low' | 'medium' | 'high'
export type IssueCategory = 'width' | 'slope' | 'threshold' | 'turning' | 'obstacle' | 'route'
export type RouteStatus = 'completed' | 'failed' | 'partial'
export type MissionType = 'free_explore' | 'goal_based' | 'problem_solving' | 'detection'
export type UserType = 'wheelchair' | 'elderly' | 'stroller'
export type ViewMode = '2d' | '3d'
export type CanvasTab = 'overview' | 'heatmap' | 'paths' | 'participants' | 'report'

export interface AccessibilityIssue {
  id: string
  title: string
  location: string
  severity: Severity
  category: IssueCategory
  description: string
  userImpact: string
  recommendation: string
  coordinates: { x: number; y: number; z?: number }
  failureRate?: number
}

export interface Mission {
  id: string
  title: string
  description: string
  subtasks: Subtask[]
  completionRate: number
  avgCompletionTime: number
}

export interface Subtask {
  id: string
  title: string
  missionType: MissionType
  successCriteria: string[]
}

export interface Route {
  id: string
  participantId: string
  status: RouteStatus
  path: { x: number; y: number }[]
  issueIds: string[]
}

export interface Participant {
  id: string
  name: string
  completedMissions: string[]
  routes: Route[]
}

export interface Project {
  id: string
  name: string
  spaceType: string
  accessibilityScore: number
  issues: AccessibilityIssue[]
  routes: Route[]
  missions: Mission[]
  participants: Participant[]
}

export type AIActionType =
  | { type: 'HIGHLIGHT_ISSUE'; issueId: string }
  | { type: 'FILTER_BY_SEVERITY'; severity: Severity }
  | { type: 'GENERATE_REPORT'; format: 'summary' | 'detailed' | 'presentation' }
  | { type: 'CREATE_ALTERNATIVE_ROUTE'; from: string; to: string }
  | { type: 'COMPARE_BEFORE_AFTER'; targetId: string }
  | { type: 'UPDATE_ANALYSIS_CRITERIA'; userType: UserType }
  | { type: 'ADD_RECOMMENDATION'; issueId: string; recommendation: string }

export interface AIMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  actions?: AIActionType[]
  timestamp: Date
}
