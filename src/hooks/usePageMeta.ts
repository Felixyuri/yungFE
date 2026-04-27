import { useLocation } from 'react-router-dom'

import { getPageMeta } from '@/modules/navigation/utils/page-meta'

export function usePageMeta() {
  const { pathname } = useLocation()

  return getPageMeta(pathname)
}
