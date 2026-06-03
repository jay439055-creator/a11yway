import { TopBar } from './TopBar'
import { LeftSidebar } from './LeftSidebar'
import { BottomBar } from './BottomBar'
import { RightPanel } from '../panels/RightPanel'
import { CenterCanvas } from '../canvas/CenterCanvas'

export function AppShell() {
  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ background: 'var(--bg-base)' }}>
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar />
        <CenterCanvas />
        <RightPanel />
      </div>
      <BottomBar />
    </div>
  )
}
