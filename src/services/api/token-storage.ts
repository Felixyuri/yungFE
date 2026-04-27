const ACCESS_TOKEN_KEY = 'novojung.accessToken'

function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage)
}

export const tokenStorage = {
  getAccessToken() {
    if (!canUseStorage()) {
      return null
    }

    return window.localStorage.getItem(ACCESS_TOKEN_KEY)
  },
  setAccessToken(token: string) {
    if (!canUseStorage()) {
      return
    }

    window.localStorage.setItem(ACCESS_TOKEN_KEY, token)
  },
  clearAccessToken() {
    if (!canUseStorage()) {
      return
    }

    window.localStorage.removeItem(ACCESS_TOKEN_KEY)
  },
}
