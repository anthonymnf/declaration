import { AnimatePresence, motion } from 'framer-motion'

export function EasterEggToast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-20 right-6 z-[200] max-w-[220px] rounded-xl px-4 py-3 text-sm leading-snug shadow-xl"
          style={{ background: '#7a3040', color: '#fdf8f4' }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
