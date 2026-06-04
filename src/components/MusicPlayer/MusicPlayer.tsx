import { motion } from 'framer-motion'
import { useAppStore } from '../../store'
import { useAmbientMusic } from '../../hooks/useAmbientMusic'

export function MusicPlayer() {
  const { musicPlaying, toggleMusic } = useAppStore()
  useAmbientMusic(musicPlaying)

  return (
    <motion.button
      onClick={toggleMusic}
      title={musicPlaying ? 'Pausar música' : 'Tocar música'}
      className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full text-lg transition-colors"
      style={{
        border: '1.5px solid rgba(232,180,184,0.4)',
        background: 'rgba(26,15,18,0.85)',
        backdropFilter: 'blur(8px)',
        color: '#e8b4b8',
      }}
      whileHover={{ scale: 1.08, borderColor: 'rgba(232,180,184,0.9)' }}
      whileTap={{ scale: 0.95 }}
      animate={musicPlaying ? { rotate: [0, 8, -8, 0] } : {}}
      transition={musicPlaying ? { repeat: Infinity, duration: 2 } : {}}
    >
      {musicPlaying ? '♬' : '♪'}
    </motion.button>
  )
}
