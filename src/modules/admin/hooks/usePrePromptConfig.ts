import { useQuery } from '@tanstack/react-query'

import { moduleConfigsToPrePromptConfig, unwrapApiList } from '@/services/api/adapters'
import { modulesConfigApi } from '@/services/api/modules-config'

export function usePrePromptConfig() {
  return useQuery({
    queryKey: ['admin', 'pre-prompt'],
    queryFn: async () => {
      const response = await modulesConfigApi.list()
      return moduleConfigsToPrePromptConfig(unwrapApiList(response))
    },
  })
}
