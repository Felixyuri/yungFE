import { apiClient } from '@/services/api/client'
import { tokenStorage } from '@/services/api/token-storage'
import type { ApiUser, AuthResponse, LoginRequest, RegisterRequest } from '@/types/api'

function persistSession(response: AuthResponse) {
  tokenStorage.setAccessToken(response.accessToken)
  return response
}

export const authApi = {
  async login(payload: LoginRequest) {
    const response = await apiClient.post<AuthResponse, LoginRequest>('/auth/login', payload, { auth: false })
    return persistSession(response)
  },
  async register(payload: RegisterRequest) {
    const response = await apiClient.post<AuthResponse, RegisterRequest>('/auth/register', payload, { auth: false })
    return persistSession(response)
  },
  me() {
    return apiClient.get<ApiUser>('/auth/me')
  },
  logout() {
    tokenStorage.clearAccessToken()
  },
}
