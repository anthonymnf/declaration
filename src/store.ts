import { create } from 'zustand'

export type Screen = 'intro' | 'timeline' | 'chat' | 'final'

interface AppStore {
  screen: Screen
  musicPlaying: boolean
  progressMap: Record<Screen, number>
  goTo: (s: Screen) => void
  toggleMusic: () => void
}

export const useAppStore = create<AppStore>((set) => ({
  screen: 'intro',
  musicPlaying: false,
  progressMap: { intro: 0, timeline: 33, chat: 66, final: 100 },
  goTo: (screen) => set({ screen }),
  toggleMusic: () => set((s) => ({ musicPlaying: !s.musicPlaying })),
}))
