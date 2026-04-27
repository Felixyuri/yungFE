import { useQuery } from '@tanstack/react-query'

import { apiSessionToSessionRecord, buildDashboardOverview, moduleConfigToPlatformModule, unwrapApiList } from '@/services/api/adapters'
import { modulesConfigApi } from '@/services/api/modules-config'
import { sessionsApi } from '@/services/api/sessions'

export function useDashboardOverview() {
  return useQuery({
    queryKey: ['dashboard-overview'],
    queryFn: async () => {
      const [sessionsResponse, modulesResponse] = await Promise.all([
        sessionsApi.list({ page: 1, limit: 20 }),
        modulesConfigApi.list(),
      ])
      const sessions = unwrapApiList(sessionsResponse).map((session) => apiSessionToSessionRecord(session))
      const modules = unwrapApiList(modulesResponse).map(moduleConfigToPlatformModule)

      return buildDashboardOverview(sessions, modules)
    },
  })
}
