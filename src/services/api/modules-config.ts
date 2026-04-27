import { apiClient } from '@/services/api/client'
import type { ApiListResponse, ModuleConfig } from '@/types/api'

export const modulesConfigApi = {
  list() {
    return apiClient.get<ApiListResponse<ModuleConfig>>('/modules-config')
  },
}
