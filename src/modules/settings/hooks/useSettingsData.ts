import { useQuery } from '@tanstack/react-query'

import { userToSettingsData } from '@/services/api/adapters'
import { authApi } from '@/services/api/auth'

export function useSettingsData() {
  return useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const user = await authApi.me()
      return userToSettingsData(user)
    },
  })
}
