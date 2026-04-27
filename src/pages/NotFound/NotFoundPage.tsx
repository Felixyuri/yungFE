import { EmptyState } from '@/components/shared/EmptyState'

export function NotFoundPage() {
  return (
    <EmptyState
      actionLabel="Voltar ao dashboard"
      actionTo="/"
      description="A rota solicitada não existe neste preview. O núcleo principal está no dashboard e na conversação Jung."
      title="Página não encontrada"
    />
  )
}
