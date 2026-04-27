export function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

export function formatTime(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

export function formatLongDate(value: string | Date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value))
}

export function formatStatusLabel(status: string) {
  const labels: Record<string, string> = {
    active: 'Ativo',
    preview: 'Preview',
    coming_soon: 'Em breve',
    completed: 'Concluída',
    in_progress: 'Em andamento',
    needs_review: 'Em revisão',
  }

  return labels[status] ?? status
}
