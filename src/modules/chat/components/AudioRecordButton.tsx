import { LoaderCircle, Mic, Square } from 'lucide-react'

import { cn } from '@/lib/utils'

export type AudioCapturePhase = 'idle' | 'recording' | 'transcribing'

interface AudioRecordButtonProps {
  phase: AudioCapturePhase
  seconds: number
  disabled?: boolean
  onClick: () => void
}

function formatSeconds(seconds: number) {
  return `00:${String(seconds).padStart(2, '0')}`
}

export function AudioRecordButton({ disabled = false, onClick, phase, seconds }: AudioRecordButtonProps) {
  const isRecording = phase === 'recording'
  const isTranscribing = phase === 'transcribing'

  return (
    <button
      className={cn(
        'inline-flex h-12 items-center gap-3 rounded-full border px-4 text-sm font-semibold transition',
        isRecording
          ? 'border-rose-400/30 bg-rose-400/10 text-rose-100'
          : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/16 hover:bg-white/[0.07]',
        (disabled || isTranscribing) && 'cursor-not-allowed opacity-70',
      )}
      disabled={disabled || isTranscribing}
      onClick={onClick}
      type="button"
    >
      {isTranscribing ? (
        <LoaderCircle className="h-4 w-4 animate-spin text-signal-cyan" />
      ) : isRecording ? (
        <Square className="h-4 w-4 fill-current" />
      ) : (
        <Mic className="h-4 w-4" />
      )}

      <span>
        {isTranscribing ? 'Transcrevendo audio' : isRecording ? `Parar gravacao ${formatSeconds(seconds)}` : 'Gravar audio'}
      </span>
    </button>
  )
}
