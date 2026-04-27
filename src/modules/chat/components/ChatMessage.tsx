import { Panel } from '@/components/ui/Panel'
import { cn } from '@/lib/utils'
import type { ChatMessage as ChatMessageType } from '@/types/chat'
import { formatTime } from '@/utils/formatters'

interface ChatMessageProps {
  message: ChatMessageType
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant'

  return (
    <div className={cn('flex', isAssistant ? 'justify-start' : 'justify-end')}>
      <Panel
        className={cn(
          'max-w-4xl border-white/10',
          isAssistant
            ? 'bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]'
            : 'bg-[linear-gradient(135deg,rgba(111,140,255,0.16),rgba(139,125,255,0.16))] text-slate-50',
        )}
        padding="default"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                {isAssistant ? 'Análise IA' : 'Você'}
              </p>
              {message.mood ? <p className="mt-1 text-sm text-slate-350">{message.mood}</p> : null}
            </div>
            <span className="text-xs uppercase tracking-[0.18em] text-slate-500">{formatTime(message.createdAt)}</span>
          </div>

          <p className="text-[15px] leading-8 text-slate-100">{message.content}</p>

          {isAssistant && message.sections?.length ? (
            <div className="grid gap-3 lg:grid-cols-3">
              {message.sections.map((section) => (
                <div key={section.id} className="rounded-[20px] border border-white/8 bg-night-900/55 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{section.title}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{section.body}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </Panel>
    </div>
  )
}
