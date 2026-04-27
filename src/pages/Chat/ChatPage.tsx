import { AnalysisReport } from '@/modules/chat/components/AnalysisReport'
import { ThoughtInputCard } from '@/modules/chat/components/ThoughtInputCard'
import { useChatExperience } from '@/modules/chat/hooks/useChatExperience'

export function ChatPage() {
  const { activeSession, clearError, composerDraft, errorMessage, isResponding, sendMessage, setComposerDraft } =
    useChatExperience()

  return (
    <div className="w-full">
      <div className="w-full space-y-6">
        <header className="w-full space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            {/* <p className="kicker">Modulo Jung</p>
            <StatusBadge tone="active" /> */}
          </div>
          {/* <h2 className="display-title">Descreva o que esta vivendo.</h2> */}
          {/* <p className="max-w-3xl text-sm leading-7 text-slate-350">
            A IA organiza o conteudo em uma leitura simbolica, emocional e pratica. Voce pode escrever, gravar,
            revisar o texto e so depois gerar a analise.
          </p> */}
        </header>

        <ThoughtInputCard
          isResponding={isResponding}
          onChange={setComposerDraft}
          onSubmit={sendMessage}
          value={composerDraft}
        />

        {errorMessage ? (
          <div className="rounded-[22px] border border-red-400/20 bg-red-400/10 px-5 py-4 text-sm leading-7 text-red-100">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span>{errorMessage}</span>
              <button className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-red-100" onClick={clearError} type="button">
                Dispensar
              </button>
            </div>
          </div>
        ) : null}

        <AnalysisReport isResponding={isResponding} session={activeSession} />
      </div>
    </div>
  )
}
