import { motion } from 'framer-motion'

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/5">
      <motion.div
        className="h-full"
        style={{ background: 'linear-gradient(90deg, #e8b4b8, #c9a96e)' }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: 'easeInOut' }}
      />
    </div>
  )
}
