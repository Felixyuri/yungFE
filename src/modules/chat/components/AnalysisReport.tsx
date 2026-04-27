import { ChevronDown, LoaderCircle, Sparkles } from 'lucide-react'

import { Panel } from '@/components/ui/Panel'
import { buildAnalysisReport } from '@/modules/chat/utils/build-analysis-report'
import type { SessionRecord } from '@/types/sessions'

interface AnalysisReportProps {
  session: SessionRecord
  isResponding: boolean
}

const toneStyles = {
  primary: 'border-signal-violet/20 bg-[linear-gradient(135deg,rgba(139,125,255,0.18),rgba(83,194,255,0.08))]',
  violet: 'border-signal-violet/14 bg-signal-violet/8',
  cyan: 'border-signal-cyan/14 bg-signal-cyan/8',
  aqua: 'border-signal-aqua/14 bg-signal-aqua/8',
} as const

export function AnalysisReport({ isResponding, session }: AnalysisReportProps) {
  const report = buildAnalysisReport(session)

  const sourceThoughtPreview = report?.sourceThought
    ? report.sourceThought.length > 120
      ? `${report.sourceThought.slice(0, 120).trim()}...`
      : report.sourceThought
    : null

  return (
    <Panel className="border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]" padding="flush">
      <div className="border-b border-white/8 px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            {/* <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Relatorio da IA</p> */}
            <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
              Relatório de analise:
            </h3>
            <p className="max-w-3xl text-sm leading-7 text-slate-350">
              A resposta aparece como um relatorio organizado para facilitar compreensao, leitura e continuidade.
            </p>
          </div>

          {/* {report?.generatedAt && !isResponding ? (
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              Ultima geracao {formatTime(report.generatedAt)}
            </div>
          ) : null} */}
        </div>
      </div>

      <div className="space-y-5 px-6 py-6">
        {report?.sourceThought ? (
          <details className="group rounded-[24px] border border-white/10 bg-night-950/72 p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Prompt enviado</p>
                {sourceThoughtPreview ? (
                  <p className="mt-2 text-sm leading-7 text-slate-400">{sourceThoughtPreview}</p>
                ) : null}
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
            </summary>

            <div className="hidden group-open:block">
              <p className="mt-4 border-t border-white/8 pt-4 text-[15px] leading-8 text-slate-200">{report.sourceThought}</p>
            </div>
          </details>
        ) : null}

        {isResponding ? (
          <div className="space-y-4">
            <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <LoaderCircle className="h-4 w-4 animate-spin text-signal-cyan" />
                A IA esta organizando padrao, conflito, forca disponivel e direcao de observacao.
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-40 animate-pulse rounded-[22px] border border-white/8 bg-white/[0.04]" />
              ))}
            </div>
          </div>
        ) : report ? (
          <div className="space-y-4">
            <div className="rounded-[26px] border border-signal-violet/18 bg-[linear-gradient(135deg,rgba(139,125,255,0.18),rgba(83,194,255,0.08))] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-200">
                <Sparkles className="h-3.5 w-3.5 text-signal-aqua" />
                Sintese da leitura
              </div>
              <p className="mt-4 text-[15px] leading-8 text-slate-100">{report.overview}</p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {report.blocks.map((block, index) => (
                <article
                  key={block.id}
                  className={`rounded-[24px] border p-5 ${
                    index === 0 ? 'lg:col-span-2' : ''
                  } ${toneStyles[block.tone]}`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{block.title}</p>
                  <p className="mt-3 text-sm leading-8 text-slate-100">{block.body}</p>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] border border-dashed border-white/14 bg-white/[0.03] p-8 text-center">
            <p className="text-sm font-semibold text-white">Ainda nao ha uma leitura gerada.</p>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              Escreva ou grave um pensamento acima. Quando voce enviar, a IA devolvera um relatorio estruturado.
            </p>
          </div>
        )}
      </div>
    </Panel>
  )
}
