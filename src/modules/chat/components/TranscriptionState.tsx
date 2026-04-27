import type { AudioCapturePhase } from '@/modules/chat/components/AudioRecordButton'

interface TranscriptionStateProps {
  phase: AudioCapturePhase
  lastTranscript: string
}

export function TranscriptionState({ lastTranscript, phase }: TranscriptionStateProps) {
  if (phase === 'idle' && !lastTranscript) {
    return null
  }

  const title =
    phase === 'recording'
      ? 'Gravacao em andamento'
      : phase === 'transcribing'
        ? 'Transformando audio em texto'
        : 'Transcricao inserida no campo'

  const description =
    phase === 'recording'
      ? 'Fale livremente. O texto entrara no campo principal para que voce possa revisar e editar.'
      : phase === 'transcribing'
        ? 'A IA esta simulando a transcricao para preparar o texto antes da analise.'
        : 'Revise, ajuste a linguagem e envie somente quando o pensamento estiver como voce quer dizer.'

  return (
    <div className="rounded-[22px] border border-white/10 bg-night-900/60 p-4">
      <div className="flex items-center gap-3">
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            phase === 'recording'
              ? 'animate-pulse bg-rose-300'
              : phase === 'transcribing'
                ? 'animate-pulse bg-signal-cyan'
                : 'bg-signal-aqua'
          }`}
        />
        <p className="text-sm font-semibold text-white">{title}</p>
      </div>
      <p className="mt-2 text-sm leading-7 text-slate-350">{description}</p>
      {lastTranscript ? (
        <div className="mt-3 rounded-[18px] border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-7 text-slate-300">
          {lastTranscript}
        </div>
      ) : null}
    </div>
  )
}
