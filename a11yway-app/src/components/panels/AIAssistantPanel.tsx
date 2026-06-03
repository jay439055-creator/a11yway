import { useState, useRef, useEffect } from 'react'
import { Minus, Send, Sparkles } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/lib/utils'

const QUICK_PROMPTS = [
  '위험 구간만 보여줘',
  '대체 경로 찾아줘',
  '리포트에 추가해줘',
  '고령자 기준으로 분석해줘',
]

export function AIAssistantPanel() {
  const [input, setInput] = useState('')
  const { aiMessages, aiPanelOpen, toggleAIPanel, sendAIMessage, selectedIssueId, project } = useAppStore()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [aiMessages])

  const selectedIssue = project.issues.find(i => i.id === selectedIssueId)

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    sendAIMessage(trimmed)
    setInput('')
  }

  return (
    <div className="border-t border-gray-100 flex flex-col bg-white" style={{ maxHeight: aiPanelOpen ? 360 : 44 }}>
      {/* Header */}
      <button
        onClick={toggleAIPanel}
        className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors shrink-0"
      >
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center">
            <Sparkles size={11} className="text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-900">AI Assistant</span>
          <span className="w-2 h-2 bg-emerald-500 rounded-full" />
        </div>
        <Minus size={14} className={cn('text-gray-400 transition-transform', !aiPanelOpen && 'rotate-90')} />
      </button>

      {aiPanelOpen && (
        <>
          {/* Selected issue context */}
          {selectedIssue && (
            <div className="mx-3 mb-2 px-3 py-2 bg-gray-50 rounded-lg text-xs shrink-0">
              <span className="text-gray-400">Selected: </span>
              <span className="font-medium text-gray-700">{selectedIssue.title}</span>
              <span className={cn(
                'ml-2 font-medium',
                selectedIssue.severity === 'high' ? 'text-red-600' :
                selectedIssue.severity === 'medium' ? 'text-amber-600' : 'text-emerald-600'
              )}>
                {selectedIssue.severity.toUpperCase()}
              </span>
            </div>
          )}

          {/* Quick prompts */}
          <div className="px-3 mb-2 flex flex-wrap gap-1.5 shrink-0">
            {QUICK_PROMPTS.map(p => (
              <button
                key={p}
                onClick={() => { sendAIMessage(p); }}
                className="px-2 py-1 rounded-full text-[11px] font-medium bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-blue-600 border border-gray-100 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 space-y-3 min-h-0" style={{ maxHeight: 160 }}>
            {aiMessages.map(msg => (
              <div
                key={msg.id}
                className={cn(
                  'text-xs rounded-lg px-3 py-2',
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white ml-4'
                    : 'bg-gray-50 text-gray-700 mr-4'
                )}
              >
                {msg.content.split('\n').map((line, i) => (
                  <p key={i} className={i > 0 ? 'mt-1' : ''}>
                    {line.startsWith('**') && line.endsWith('**')
                      ? <strong>{line.slice(2, -2)}</strong>
                      : line
                    }
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 flex gap-2 shrink-0">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="접근성 문제에 대해 질문하세요..."
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={13} />
            </button>
          </div>
        </>
      )}
    </div>
  )
}
