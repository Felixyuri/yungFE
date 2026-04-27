import { create } from 'zustand'

interface UIStoreState {
  isSidebarCollapsed: boolean
  isMobileNavOpen: boolean
  toggleSidebar: () => void
  openMobileNav: () => void
  closeMobileNav: () => void
}

export const useUIStore = create<UIStoreState>((set) => ({
  isSidebarCollapsed: false,
  isMobileNavOpen: false,
  toggleSidebar: () =>
    set((state) => ({
      isSidebarCollapsed: !state.isSidebarCollapsed,
    })),
  openMobileNav: () =>
    set((state) => (state.isMobileNavOpen ? state : { isMobileNavOpen: true })),
  closeMobileNav: () =>
    set((state) => (state.isMobileNavOpen ? { isMobileNavOpen: false } : state)),
}))
