import { SendHorizontal } from 'lucide-react'
import type { FormEvent } from 'react'

import { Button } from '@/components/ui/Button'

interface ChatComposerProps {
  value: string
  promptHints: string[]
  isResponding: boolean
  onChange: (value: string) => void
  onPromptSelect: (value: string) => void
  onSubmit: (value: string) => void | Promise<void>
}

export function ChatComposer({
  isResponding,
  onChange,
  onPromptSelect,
  onSubmit,
  promptHints,
  value,
}: ChatComposerProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void onSubmit(value)
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="rounded-[26px] border border-white/10 bg-night-950/72 p-4">
        <textarea
          className="min-h-[148px] w-full bg-transparent text-[15px] leading-8 text-slate-100 outline-none placeholder:text-slate-500"
          disabled={isResponding}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Escreva seus pensamentos, conflitos, tensões ou qualquer material que mereça leitura mais profunda..."
          value={value}
        />
        <div className="mt-4 flex flex-wrap gap-2">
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
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">
          A resposta é mockada, mas organizada para simular uma leitura valiosa, profunda e pronta para backend real.
        </p>
        <Button disabled={!value.trim() || isResponding} size="lg" type="submit" variant="primary">
          <SendHorizontal className="h-4 w-4" />
          {isResponding ? 'Analisando...' : 'Enviar para análise'}
        </Button>
      </div>
    </form>
  )
}
