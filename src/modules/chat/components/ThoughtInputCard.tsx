import { Sparkles } from 'lucide-react'
import { startTransition, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '@/components/ui/Button'
import { Panel } from '@/components/ui/Panel'
import { AudioRecordButton, type AudioCapturePhase } from '@/modules/chat/components/AudioRecordButton'
import { TranscriptionState } from '@/modules/chat/components/TranscriptionState'
import { mockTranscriptions } from '@/services/mocks/transcriptions'

interface ThoughtInputCardProps {
  value: string
  isResponding: boolean
  onChange: (value: string) => void
  onSubmit: (value: string) => void | Promise<void>
}

export function ThoughtInputCard({
  isResponding,
  onChange,
  onSubmit,
  value,
}: ThoughtInputCardProps) {
  const [audioPhase, setAudioPhase] = useState<AudioCapturePhase>('idle')
  const [recordingSeconds, setRecordingSeconds] = useState(0)
  const [lastTranscript, setLastTranscript] = useState('')
  const latestValueRef = useRef(value)
  const transcriptIndexRef = useRef(0)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const textarea = textareaRef.current

    if (!textarea) {
      return
    }

    textarea.style.height = '0px'
    textarea.style.height = `${textarea.scrollHeight}px`
  }, [value])

  useEffect(() => {
    latestValueRef.current = value
  }, [value])

  useEffect(() => {
    if (audioPhase !== 'recording') {
      return
    }

    const startedAt = Date.now()
    const intervalId = window.setInterval(() => {
      setRecordingSeconds(Math.max(1, Math.floor((Date.now() - startedAt) / 1000)))
    }, 300)

    const timeoutId = window.setTimeout(() => {
      setAudioPhase('transcribing')
    }, 4200)

    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(timeoutId)
    }
  }, [audioPhase])

  useEffect(() => {
    if (audioPhase !== 'transcribing') {
      return
    }

    const nextTranscript = mockTranscriptions[transcriptIndexRef.current % mockTranscriptions.length]
    transcriptIndexRef.current += 1

    const timeoutId = window.setTimeout(() => {
      setLastTranscript(nextTranscript)

      const currentValue = latestValueRef.current.trim()
      const nextValue = currentValue ? `${currentValue}\n\n${nextTranscript}` : nextTranscript

      startTransition(() => {
        onChange(nextValue)
      })

      setRecordingSeconds(0)
      setAudioPhase('idle')
      textareaRef.current?.focus()
    }, 1200)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [audioPhase, onChange])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void onSubmit(value)
  }

  function handleAudioAction() {
    if (audioPhase === 'idle') {
      setLastTranscript('')
      setRecordingSeconds(0)
      setAudioPhase('recording')
      return
    }

    if (audioPhase === 'recording') {
      setAudioPhase('transcribing')
    }
  }

  return (
    <Panel
      className="overflow-hidden border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]"
      padding="flush"
    >
      <form className="space-y-0" onSubmit={handleSubmit}>
        <div className="border-b border-white/8 px-6 py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Entrada principal</p>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                Escreva ou grave o que esta vivendo
              </h3>
              {/* <p className="max-w-3xl text-sm leading-7 text-slate-350">
                O texto pode nascer livre, bruto ou falado. Depois voce revisa com calma e so entao gera a analise.
              </p> */}
            </div>

            {/* <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              Texto editavel antes do envio
            </div> */}
          </div>
        </div>

        <div className="space-y-5 px-6 py-6">
          <div className="rounded-[28px] border border-white/8 bg-night-950/72 p-4">
            <textarea
              ref={textareaRef}
              className="max-h-[260px] w-full overflow-hidden bg-transparent text-[15px] leading-8 text-slate-100 outline-none placeholder:text-slate-500"
              disabled={isResponding}
              onChange={(event) => onChange(event.target.value)}
              placeholder="Descreva o que esta acontecendo dentro de voce, o conflito que se repete, a tensao que nao cessa ou o fato que voce ainda nao conseguiu organizar..."
              value={value}
            />
          </div>

          <TranscriptionState lastTranscript={lastTranscript} phase={audioPhase} />

          {/* <div className="flex flex-wrap gap-2">
            {promptHints.map((hint) => (
              <button
                key={hint}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-white/16 hover:bg-white/[0.08] hover:text-white"
                onClick={() => onPromptSelect(hint)}
                type="button"
              >
                {hint}
              </button>
            ))}
          </div> */}

          <div className="flex flex-col gap-4 border-t border-white/8 pt-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <AudioRecordButton
                disabled={isResponding}
                onClick={handleAudioAction}
                phase={audioPhase}
                seconds={recordingSeconds}
              />
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Sparkles className="h-4 w-4 text-signal-aqua" />
                Grave para destravar o pensamento e refine o texto antes de enviar.
              </div>
            </div>

            <Button
              disabled={!value.trim() || isResponding || audioPhase !== 'idle'}
              size="lg"
              type="submit"
              variant="primary"
            >
              {isResponding ? 'Organizando a leitura...' : 'Gerar analise'}
            </Button>
          </div>
        </div>
      </form>
    </Panel>
  )
}
