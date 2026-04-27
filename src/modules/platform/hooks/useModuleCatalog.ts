import { useQuery } from '@tanstack/react-query'

import { moduleConfigToPlatformModule, unwrapApiList } from '@/services/api/adapters'
import { modulesConfigApi } from '@/services/api/modules-config'

export function useModuleCatalog() {
  return useQuery({
    queryKey: ['platform-modules'],
    queryFn: async () => {
      const response = await modulesConfigApi.list()
      return unwrapApiList(response).map(moduleConfigToPlatformModule)
    },
  })
}
