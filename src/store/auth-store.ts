import { create } from 'zustand'

import { ApiError } from '@/services/api/client'
import { authApi } from '@/services/api/auth'
import { tokenStorage } from '@/services/api/token-storage'
import type { ApiUser, LoginRequest, RegisterRequest } from '@/types/api'

type AuthStatus = 'checking' | 'authenticated' | 'unauthenticated'

interface AuthStoreState {
  user: ApiUser | null
  token: string | null
  status: AuthStatus
  authError: string | null
  bootstrap: () => Promise<void>
  clearAuthError: () => void
  login: (payload: LoginRequest) => Promise<void>
  logout: () => void
  register: (payload: RegisterRequest) => Promise<void>
}

function getFriendlyAuthError(error: unknown) {
  if (error instanceof ApiError) {
    if (error.isUnauthorized) {
      return 'Email ou senha invalidos.'
    }

    return error.message
  }

  return 'Nao foi possivel concluir o acesso agora.'
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  user: null,
  token: tokenStorage.getAccessToken(),
  status: tokenStorage.getAccessToken() ? 'checking' : 'unauthenticated',
  authError: null,
  clearAuthError: () => set({ authError: null }),
  async bootstrap() {
    const token = tokenStorage.getAccessToken()

    if (!token) {
      set({ status: 'unauthenticated', token: null, user: null })
      return
    }

    set({ status: 'checking', token })

    try {
      const user = await authApi.me()
      set({ authError: null, status: 'authenticated', token, user })
    } catch {
      authApi.logout()
      set({ status: 'unauthenticated', token: null, user: null })
    }
  },
  async login(payload) {
    set({ authError: null, status: 'checking' })

    try {
      const response = await authApi.login(payload)
      set({ status: 'authenticated', token: response.accessToken, user: response.user })
    } catch (error) {
      set({ authError: getFriendlyAuthError(error), status: 'unauthenticated', token: null, user: null })
      throw error
    }
  },
  logout() {
    authApi.logout()
    set({ authError: null, status: 'unauthenticated', token: null, user: null })
  },
  async register(payload) {
    set({ authError: null, status: 'checking' })

    try {
      const response = await authApi.register(payload)
      set({ status: 'authenticated', token: response.accessToken, user: response.user })
    } catch (error) {
      set({ authError: getFriendlyAuthError(error), status: 'unauthenticated', token: null, user: null })
      throw error
    }
  },
}))
