import { AnimatePresence, motion } from 'framer-motion'
import { useAppStore } from './store'
import { IntroScreen }    from './components/Intro/IntroScreen'
import { TimelineScreen } from './components/Timeline/TimelineScreen'
import { ChatScreen }     from './components/Chat/ChatScreen'
import { FinalScreen }    from './components/Final/FinalScreen'
import { MusicPlayer }    from './components/MusicPlayer/MusicPlayer'
import { ProgressBar }    from './components/UI/ProgressBar'
import { EasterEggToast } from './components/UI/EasterEggToast'
import { FloatingParticles, BurstParticles } from './components/UI/Particles'
import { useEasterEggs }  from './hooks/useEasterEggs'
import { useState } from 'react'

const SCREENS = ['intro', 'timeline', 'chat', 'final'] as const

const variants = {
  enter: { opacity: 0, y: 16 },
  center: { opacity: 1, y: 0 },
  exit:  { opacity: 0, y: -16 },
}

export default function App() {
  const { screen, progressMap } = useAppStore()
  const { easterMessage, easterVisible, onTitleClick } = useEasterEggs()
  const [burstTrigger, setBurstTrigger] = useState(0)

  function handleTitleClick() {
    onTitleClick()
    setBurstTrigger((n) => n + 1)
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden font-sans" style={{ background: '#1a0f12' }}>
      {/* Global overlays */}
      <ProgressBar value={progressMap[screen]} />
      <FloatingParticles active={screen === 'intro'} />
      <BurstParticles trigger={burstTrigger} />
      <MusicPlayer />
      <EasterEggToast message={easterMessage} visible={easterVisible} />

      {/* Screen transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          className="absolute inset-0"
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: 'easeInOut' }}
        >
          {screen === 'intro'    && <IntroScreen onTitleClick={handleTitleClick} />}
          {screen === 'timeline' && <TimelineScreen />}
          {screen === 'chat'     && <ChatScreen />}
          {screen === 'final'    && <FinalScreen />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
