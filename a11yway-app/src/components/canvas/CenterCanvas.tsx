import { useAppStore } from '@/store/useAppStore'
import { SpaceScene } from './SpaceScene'
import { CanvasTabs } from './CanvasTabs'
import { IssueDetailPopup } from './IssueDetailPopup'

export function CenterCanvas() {
  const { selectedIssueId } = useAppStore()

  return (
    <div className="flex-1 flex flex-col min-w-0 relative overflow-hidden bg-[#F7F8FA]">
      <CanvasTabs />

      <div className="flex-1 relative">
        <SpaceScene />

        {selectedIssueId && (
          <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
            <div className="pointer-events-auto">
              <IssueDetailPopup />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
